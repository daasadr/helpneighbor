import type { CSSProperties } from "react";
import Link from "next/link"
import styles from "./AdCard.module.css";
import type { Ad } from "../types/ad";

type AdCardProps = {
  ad: Ad;
};

//Generates from id stable number (hash) - same id = same number, so card looks the same every time. This is used to generate a stable color for the card.
function seedFrom(id: string): number {
    let h = 2166136261;
    for (let i = 0; i < id.length; i++) {
      h ^= id.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}
    
export default function AdCard({ ad }: AdCardProps) {
    const seed = seedFrom(ad.id);

    //placement of tear and tilt of card is generated from the seed, so it looks the same every time for the same ad.
    const paperVars = {
        "--tear": `${15 + (seed % 65)}%`,
        "--tilt": `${(((seed >>> 8) % 25) - 12) / 10}deg`,
    } as CSSProperties;

    return (
      <Link href={`/ads/${ad.id}`} className={styles.link}> 
        <article className={styles.card} style = {paperVars}>
          <p className={styles.meta}>{ad.category} · {ad.area}</p>
          <h2 className={styles.title}>{ad.title}</h2>
          <p className={styles.description}>{ad.description}</p>
        </article>
      </Link>
    );
}
