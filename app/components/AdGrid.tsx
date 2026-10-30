import AdCard from "./AdCard";
import styles from "./AdGrid.module.css";
import type { Ad } from "../types/ad";

type AdGridProps = {
  ads: Ad[];
};

export default function AdGrid({ ads }: AdGridProps) {
  return (
    <ul className={styles.grid}>
      {ads.map((ad) => (
        <li key={ad.id} className = {styles.item}>
          <AdCard ad={ad} />
        </li>
      ))}
    </ul>
  );
}
