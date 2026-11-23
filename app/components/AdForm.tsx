"use client";
// ↑ Formulář reaguje na klikání a psaní (useState, onSubmit) → musí běžet
//   v prohlížeči. Databázi odsud volat nejde – posíláme data na /api/ads.

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { AD_CATEGORIES } from "../types/ad";
import styles from "./AdForm.module.css";

// Tvar chyb, které vrací POST /api/ads při stavu 400
type FieldErrors = Partial<
  Record<"title" | "description" | "area" | "category", string[]>
>;

// Malý pomocník: vypíše první chybu u pole, nebo nic
function FieldError({ id, messages }: { id: string; messages?: string[] }) {
  if (!messages) return null;
  return (
    <p id={id} className={styles.error}>
      {messages[0]}
    </p>
  );
}

export default function AdForm() {
  const router = useRouter();
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Bez tohohle by prohlížeč odeslal formulář „po staru“ a obnovil stránku
    event.preventDefault();
    setSending(true);
    setErrors({});
    setMessage(null);

    // FormData posbírá všechna pole podle atributu name:
    // { title: "...", description: "...", area: "...", category: "..." }
    const data = Object.fromEntries(new FormData(event.currentTarget));

    try {
      const response = await fetch("/api/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();

      if (response.status === 201) {
        // Uloženo → rovnou na detail nového inzerátu
        router.push(`/ads/${result.id}`);
        return;
      }

      if (response.status === 400 && result.errors) {
        setErrors(result.errors); // chyby z validace (zod) u jednotlivých polí
      } else {
        setMessage(result.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setMessage("Could not reach the server. Check your connection.");
    }

    setSending(false);
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="title" className={styles.label}>
          Title
        </label>
        <input
          id="title"
          name="title"
          className={styles.input}
          aria-invalid={Boolean(errors.title)}
          aria-describedby="title-error"
        />
        <FieldError id="title-error" messages={errors.title} />
      </div>

      <div className={styles.field}>
        <label htmlFor="description" className={styles.label}>
          What do you need or offer?
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          className={`${styles.input} ${styles.textarea}`}
          aria-invalid={Boolean(errors.description)}
          aria-describedby="description-error"
        />
        <FieldError id="description-error" messages={errors.description} />
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="area" className={styles.label}>
            Area
          </label>
          <input
            id="area"
            name="area"
            className={styles.input}
            aria-invalid={Boolean(errors.area)}
            aria-describedby="area-error"
          />
          <FieldError id="area-error" messages={errors.area} />
        </div>

        <div className={styles.field}>
          <label htmlFor="category" className={styles.label}>
            Category
          </label>
          {/* Možnosti se berou ze stejného seznamu, jaký hlídá validace */}
          <select
            id="category"
            name="category"
            defaultValue=""
            className={styles.input}
            aria-invalid={Boolean(errors.category)}
            aria-describedby="category-error"
          >
            <option value="" disabled>
              Choose…
            </option>
            {AD_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <FieldError id="category-error" messages={errors.category} />
        </div>
      </div>

      {message && (
        <p role="alert" className={styles.error}>
          {message}
        </p>
      )}

      <button type="submit" className={styles.submit} disabled={sending}>
        {sending ? "Pinning…" : "Pin it to the board"}
      </button>
    </form>
  );
}