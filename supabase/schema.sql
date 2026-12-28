-- Cam filmi sitesi veritabanı kurulumu.
-- Supabase > SQL Editor ekranında dosyanın tamamını çalıştırın. Tekrar çalıştırmak güvenlidir.

begin;

-- 1) Tablolar -----------------------------------------------------------------

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text,
  description text,
  image_url text,
  features text[],
  price_base numeric,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.services add column if not exists short_description text;
alter table public.services add column if not exists film_style text;
alter table public.services add column if not exists sort_order integer not null default 0;
create unique index if not exists services_slug_key on public.services (slug);

create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text,
  title text not null,
  content text,
  excerpt text,
  featured_image_url text,
  author text,
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists blog_posts_slug_key on public.blog_posts (slug);

create table if not exists public.portfolio_items (
  id uuid primary key default gen_random_uuid(),
  title text,
  description text,
  before_image_url text,
  after_image_url text,
  service_type text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text,
  email text,
  phone text,
  message text,
  service_interested text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value text,
  updated_at timestamptz not null default now()
);

-- 2) Yönetici kontrolü ---------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admin_users where user_id = (select auth.uid()));
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 3) Satır güvenliği (RLS) -----------------------------------------------------

alter table public.admin_users enable row level security;
alter table public.services enable row level security;
alter table public.blog_posts enable row level security;
alter table public.portfolio_items enable row level security;
alter table public.contact_messages enable row level security;
alter table public.site_settings enable row level security;

-- Bu tablolardaki eski kurallar (varsa) silinip aşağıdakiler kurulur.
do $$
declare p record;
begin
  for p in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('admin_users', 'services', 'blog_posts', 'portfolio_items', 'contact_messages', 'site_settings')
  loop
    execute format('drop policy %I on public.%I', p.policyname, p.tablename);
  end loop;
end $$;

create policy "herkes okur" on public.services for select to anon, authenticated using (true);
create policy "herkes okur" on public.portfolio_items for select to anon, authenticated using (true);
create policy "herkes okur" on public.site_settings for select to anon, authenticated using (true);
create policy "yayindakiler okunur" on public.blog_posts for select to anon, authenticated using (status = 'published');

create policy "admin yonetir" on public.services for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin yonetir" on public.blog_posts for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin yonetir" on public.portfolio_items for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin yonetir" on public.site_settings for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- Ziyaretçiler yalnızca mesaj bırakabilir; okuyamaz.
create policy "ziyaretci mesaj birakir" on public.contact_messages for insert to anon
  with check (
    status = 'new'
    and char_length(coalesce(name, '')) between 2 and 100
    and char_length(coalesce(phone, '')) between 10 and 30
    and char_length(coalesce(message, '')) between 5 and 2000
    and char_length(coalesce(email, '')) <= 150
    and char_length(coalesce(service_interested, '')) <= 100
  );
create policy "admin yonetir" on public.contact_messages for all to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- admin_users için kural yoktur: yalnızca SQL Editor'den yönetilir.

revoke all on public.admin_users, public.services, public.blog_posts, public.portfolio_items,
  public.contact_messages, public.site_settings from anon, authenticated;
grant select on public.services, public.blog_posts, public.portfolio_items, public.site_settings to anon;
grant insert on public.contact_messages to anon;
grant select, insert, update, delete on public.services, public.blog_posts, public.portfolio_items,
  public.contact_messages, public.site_settings to authenticated;

-- 4) Görsel deposu -------------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media admin yonetir" on storage.objects;
create policy "media admin yonetir" on storage.objects for all to authenticated
  using (bucket_id = 'media' and (select public.is_admin()))
  with check (bucket_id = 'media' and (select public.is_admin()));

-- 5) Başlangıç içeriği (yalnızca tablo boşsa eklenir) ---------------------------

insert into public.services (name, slug, short_description, description, features, film_style, sort_order)
select * from (values
  ('Güneş Kontrol Cam Filmi', 'gunes-kontrol-cam-filmi', 'Yazın içeri giren ısıyı ve göz alan parlamayı azaltır, mekânı daha konforlu yapar.', 'Güneş kontrol filmleri, güneş enerjisinin bir bölümünü camdan içeri girmeden yansıtır veya soğurur. Güney ve batı cepheli odalarda sıcaklık artışını, ekranlardaki parlamayı ve eşyaların solmasını azaltır.

Koyuluk ve yansıtma oranı farklı seçenekler vardır. Doğru film; camın tipine, cepheye ve istediğiniz ışık miktarına göre seçilir.', array['Isı kazancını azaltır', 'Parlamayı önler', 'UV ışınlarını büyük oranda engeller', 'Eşyaların solmasını geciktirir'], 'tint', 1),
  ('Aynalı Cam Filmi', 'aynali-cam-filmi', 'Gündüz dışarıdan ayna gibi görünür, içeriden manzaranızı korursunuz.', 'Aynalı (reflekte) filmler, ışığın fazla olduğu taraftan bakıldığında ayna etkisi oluşturur. Gündüz dışarısı daha aydınlık olduğu için içerisi görünmez.

Önemli: Gece iç mekânda ışık açıkken etki tersine döner ve dışarıdan içerisi görülebilir. Gece mahremiyeti için perde kullanmanız veya buzlu film tercih etmeniz gerekir.', array['Gündüz yüksek mahremiyet', 'Güçlü ısı yansıtma', 'Modern cephe görünümü', 'Parlamayı azaltır'], 'mirror', 2),
  ('Buzlu ve Kumlama Cam Filmi', 'buzlu-cam-filmi', 'Işığı kesmeden görüşü kapatır. Banyo, ofis bölmesi ve kapılar için idealdir.', 'Buzlu filmler, kumlama cam görünümünü camı değiştirmeden verir. Gece ve gündüz aynı mahremiyeti sağlar.

Logo, yazı veya desen kesimiyle vitrin ve toplantı odalarında kurumsal bir görünüm elde edebilirsiniz.', array['Gece gündüz mahremiyet', 'Doğal ışığı korur', 'Logo ve desen kesimine uygun', 'Sökülüp yenilenebilir'], 'frosted', 3),
  ('Dekoratif Cam Filmi', 'dekoratif-cam-filmi', 'Şeritli ve desenli uygulamalarla camlarınıza karakter katar.', 'Dekoratif filmler; şeritli, kademeli, desenli veya renkli seçeneklerle camı tasarımın parçasına dönüştürür.

Ofis bölmelerinde göz hizasını kapatırken mekânın ferahlığını korur, büyük cam yüzeylerin fark edilmesini de kolaylaştırır.', array['Özel ölçü ve desen', 'Kısmi mahremiyet', 'Kurumsal kimliğe uyum', 'Cam yüzeyleri görünür kılar'], 'striped', 4),
  ('Güvenlik Cam Filmi', 'guvenlik-cam-filmi', 'Cam kırıldığında parçaları bir arada tutarak yaralanma riskini azaltır.', 'Güvenlik filmleri, camın yüzeyinde kalın ve dayanıklı bir katman oluşturur. Darbe, deprem veya patlama durumunda cam parçalarının etrafa saçılmasını büyük ölçüde engeller.

Camdan zorla girişi geciktirir. Şeffaf seçeneklerde görünüm neredeyse hiç değişmez.', array['Parçaların saçılmasını önler', 'Zorla girişi geciktirir', 'Şeffaf görünüm', 'Farklı kalınlık seçenekleri'], 'clear', 5),
  ('Isı Yalıtımlı Cam Filmi', 'isi-yalitimli-cam-filmi', 'Kışın ısı kaybını, yazın ısı kazancını azaltmaya yardımcı olur.', 'Low-E özellikli ısı yalıtım filmleri, camdan olan ısı geçişini azaltır. Klima ve kombi kullanımını düşürmeye yardımcı olur.

Kazanç; cam tipine, cephe yönüne ve binanın genel yalıtımına bağlı olarak değişir.', array['Dört mevsim konfor', 'Enerji tüketimini azaltmaya yardımcı', 'Yüksek ışık geçirgenliği', 'UV koruması'], 'thermal', 6)
) as seed (name, slug, short_description, description, features, film_style, sort_order)
where not exists (select 1 from public.services);

insert into public.blog_posts (title, slug, excerpt, content, status)
select * from (values
  ('Cam filmi ne işe yarar? Seçmeden önce bilmeniz gerekenler', 'cam-filmi-ne-ise-yarar', 'Isı, mahremiyet, güvenlik ve dekorasyon: hangi ihtiyaca hangi film uygundur?', 'Cam filmi, mevcut camın yüzeyine uygulanan ince ve çok katmanlı bir malzemedir. Camı değiştirmeden ona yeni özellikler kazandırır.

## Önce ihtiyacınızı belirleyin
- Oda yazın çok ısınıyorsa: güneş kontrol filmi
- İçerisi görünmesin istiyorsanız: aynalı veya buzlu film
- Cam kırılma riski sizi endişelendiriyorsa: güvenlik filmi
- Görünümü değiştirmek istiyorsanız: dekoratif film

## Cam tipi neden önemli?
Tek cam, çift cam ve lamine camlar güneş altında farklı davranır. Yanlış film seçimi camda ısıl gerilime yol açabilir. Bu yüzden uygulamadan önce cam tipinin kontrol edilmesi gerekir.', 'published'),
  ('Aynalı cam filmi gece içeriyi gösterir mi?', 'aynali-cam-filmi-gece-gosterir-mi', 'Ayna etkisi ışık farkına bağlıdır. Gece neler değiştiğini anlatıyoruz.', 'Evet, gösterebilir. Aynalı film, hangi taraf daha aydınlıksa o taraftan ayna gibi görünür.

## Gündüz
Dışarısı içeriden çok daha aydınlıktır. Dışarıdan bakan kişi yansımayı görür, siz ise manzarayı izlemeye devam edersiniz.

## Gece
İç mekânda ışık açıkken aydınlık taraf içerisidir. Dışarıdan içerisi seçilebilir.

## Çözüm
- Akşamları perde veya stor kullanın
- 24 saat mahremiyet gereken camlarda buzlu film tercih edin

Bu farkı sitemizdeki simülatörde gece modunu açarak deneyebilirsiniz.', 'published'),
  ('Cam filmi temizliği ve bakımı', 'cam-filmi-bakimi', 'Uygulama sonrası ilk günlerde ve sonrasında filminizi nasıl korursunuz?', 'Doğru bakım, filmin ömrünü uzatır.

## İlk günler
Uygulamadan sonra camda hafif bulanıklık veya küçük su kabarcıkları görülebilir. Bunlar film kururken kaybolur. Kuruma süresi hava durumuna ve film kalınlığına göre değişir; bu sürede camı silmeyin.

## Sonrasında
- Yumuşak mikrofiber bez veya temiz bir çekçek kullanın
- Hafif sabunlu su yeterlidir
- Aşındırıcı sünger, bıçak ve sert kimyasallardan kaçının
- Film üzerine bant veya etiket yapıştırmayın', 'published')
) as seed (title, slug, excerpt, content, status)
where not exists (select 1 from public.blog_posts);

commit;

-- 6) Yönetici tanımlama -------------------------------------------------------
-- Önce Authentication > Users > Add user ile kullanıcıyı oluşturun,
-- sonra e-postayı yazıp aşağıdaki komutu (başındaki -- işaretlerini silerek) çalıştırın.
--
-- insert into public.admin_users (user_id)
-- select id from auth.users where email = 'eposta@adresiniz.com'
-- on conflict do nothing;
