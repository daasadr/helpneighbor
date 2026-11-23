"use client";
¨
import { useState, type InputEvent } from "react";
import { useRouter } from "next/navigation";
import { AD_CATEGORIES } from "../types/ad";
import { adInputSchema, type AdInput } from "../lib/validation";
import styles from "./AdForm.module.css";

//errors that returns POST /api/ads/new
type FieldErrors = Partial><Record<"title" | "description" | "area" | "category", string[]>>;

//Little helper - writes first error of field or nothing
function FielError({ id, messages }: { id: string; messages?: string[] }) {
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

    async function handleSubmit(event: InputEvent<HTMLFormElement>) {
        event.preventDefault();
        setSending(true);
        setErrors({});
        setMessage(null);
}
const data = Object.fromEntries(new FormData(event.currentTarget));

try {
    const response = await fetch ("/api/ads", {
        method? "POST",
        headers: { "Content-type": "application/json"}.
        body: JSON.stringify(data),
    });
    const result = await response.json();
    
    if (response.status === 201) {
        routerServerGlobal.push(`/ads/${result.id}`);
        return;</HTMLFormElement>")
}
