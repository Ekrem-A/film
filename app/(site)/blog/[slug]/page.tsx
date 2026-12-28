import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CallToAction, PageHero } from "@/components/site/sections";
import { getPosts } from "@/lib/data";
import { formatDate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default function BlogPostPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ink" />}>
      <Article params={params} />
    </Suspense>
  );
}

// İçerikte yalnızca "## " başlık ve "- " liste işaretleri yorumlanır; HTML basılmaz.
function Content({ text }: { text: string }) {
  return text.split(/\r?\n\s*\r?\n/).map((block, i) => {
    const lines = block.trim().split(/\r?\n/);
    if (lines[0].startsWith("## ")) {
      return (
        <div key={i} className="space-y-3">
          <h2 className="pt-4 text-2xl font-bold text-slate-900">{lines[0].slice(3)}</h2>
          {lines.length > 1 && <Content text={lines.slice(1).join("\n")} />}
        </div>
      );
    }
    if (lines.every((line) => line.startsWith("- "))) {
      return (
        <ul key={i} className="list-disc space-y-2 pl-5 marker:text-sky-500">
          {lines.map((line, n) => <li key={n}>{line.slice(2)}</li>)}
        </ul>
      );
    }
    return <p key={i} className="whitespace-pre-line">{block.trim()}</p>;
  });
}

async function Article({ params }: Props) {
  const { slug } = await params;
  const post = (await getPosts()).find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <PageHero eyebrow={formatDate(post.created_at) || "Blog"} title={post.title} text={post.excerpt} />
      <article className="container-page max-w-3xl py-12">
        {post.featured_image_url && (
          <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-3xl">
            <Image src={post.featured_image_url} alt={post.title} fill loading="eager" sizes="(max-width: 768px) 100vw, 768px" className="object-cover" />
          </div>
        )}
        <div className="space-y-5 text-[17px] leading-8 text-slate-700">
          <Content text={post.content ?? ""} />
        </div>
        <Link href="/blog" className="btn btn-outline mt-10">Tüm yazılar</Link>
      </article>
      <CallToAction />
    </>
  );
}
