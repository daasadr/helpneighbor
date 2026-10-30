import {Suspense } from "react";  
import Link from "next/link";
import AdGrid from "./components/AdGrid";
import { getAds } from "./lib/ad-queries";
import styles from "./page.module.css";

async function AdList() {
  const ads = await getAds();

  if(ads.length === 0) {
    return <p className={styles.empty}>No ads yet. Be the first!</p>;
  }
  return <AdGrid ads={ads} />;
}

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.top}>
      <h1 className={styles.heading}>New ads</h1>
      <Link href="/ads/new" className={styles.postLink}> + Post an ad
      </Link>
      </div>
      <Suspense fallback={<p className={styles.empty}>Loading ads...</p>}>
        <AdList />
      </Suspense>
    </main>
  );
}
