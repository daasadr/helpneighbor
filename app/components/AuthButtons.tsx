"use client";

import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";

type SignInButtonProps = {
    className?: string;
    //where to come back after sign in - default is current page
    callbackURL?: string;
    children?: React.ReactNode;
};
export function SignInButton({ className, callbackURL, children = "Sign in with GitHub", }: SignInButtonProps) {
    async function handleClick() {
        await authClient.signIn.social({
            provider: "github",
            callbackURL: callbackURL ?? window.location.pathname,
        });
    }
        
    return (
        <button type="button" className={className} onClick={handleClick}>
            {children}
        </button>
    );
}

export function SignOutButton({ className }: { className?: string }) {
    const router = useRouter();

    async function handleClick() {
        await authClient.signOut();
        router.refresh();
    }

    return (
        <button type="button" className={className} onClick={handleClick}>
            Sign out
        </button>
    );
}