import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { CallToAction, PageHero } from "@/components/site/sections";
import { getPosts } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <>
      <PageHero eyebrow="Blog" title="Cam filmi rehberi" text="Doğru filmi seçmenize yardımcı olacak yazılar." />
      <section className="container-page py-14">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.id} className="reveal">
              <Link href={`/blog/${post.slug}`} className="card sheen flex h-full flex-col transition hover:-translate-y-1.5 hover:shadow-xl">
                <div className="relative aspect-[16/9] bg-gradient-to-br from-sky-500 via-sky-800 to-ink">
                  {post.featured_image_url && (
                    <Image src={post.featured_image_url} alt="" fill sizes="(max-width: 640px) 100vw, 400px" className="object-cover" />
                  )}
                </div>
                <div className="flex grow flex-col p-5">
                  {post.created_at && <p className="text-xs font-semibold text-slate-500">{formatDate(post.created_at)}</p>}
                  <h2 className="mt-1 text-lg font-bold">{post.title}</h2>
                  <p className="mt-2 grow text-[15px] leading-relaxed text-slate-600">{post.excerpt}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600">
                    Devamını oku <Icon name="arrow" className="size-4" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CallToAction />
    </>
  );
}
