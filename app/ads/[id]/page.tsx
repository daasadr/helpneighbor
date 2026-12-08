import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import {  getAdById } from "../../lib/ad-queries";
import styles from "./AdDetail.module.css";
import { handwriting } from "../../../app/fonts";
import { getCurrentSession } from "../../lib/session";


function formatDate(date: Date) {
  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Europe/Prague",
  });
}

async function AdSheet({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [ad, session] = await Promise.all([getAdById(id), getCurrentSession()]);
  if (!ad) {
    notFound();
  }
  const isOwner = session !== null && session.user.id === ad.userId;
  return (
    <article className={styles.sheet}>
      <p className={styles.meta}>
        {ad.category} · {ad.area} ·{" "}
        <time dateTime={ad.createdAt.toISOString()}>
          {formatDate(ad.createdAt)}
        </time>
      </p>
      <h1 className={styles.title}>{ad.title}</h1>
      <p className={styles.description}>{ad.description}</p>
      {ad.authorName && (
        <p className={styles.signature}>- {ad.authorName}</p>
      )}
      {isOwner && (
        <Link href={`/ads/${id}/edit`} className={styles.edit}>
          ✎ Edit this ad
        </Link>
      )}
    </article>
  );
}

export default async function AdDetailPage({ params }: PageProps<"/ads/[id]">) {
  return (
    <main className={`${styles.main} ${handwriting.variable}`}>
      <Link href="/" className={styles.back}>
        Back to all ads
      </Link>
      <div className={styles.shadow}>
        <Suspense fallback={<div className={styles.sheet} aria-busy="true" />}>
          <AdSheet params={params} />
        </Suspense>
      </div>
    </main>
  );
}