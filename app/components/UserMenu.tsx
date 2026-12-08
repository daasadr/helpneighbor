import { Suspense } from "react";
import { getCurrentSession }from "../lib/session";
import { SignInButton, SignOutButton } from "./AuthButtons";
import styles from "./UserMenu.module.css";

async function UserMenuContent() {
    const session = await getCurrentSession();
    //we want to see what session object looks like in the console
    console.log("session:", session);

    if (!session) {
        return <SignInButton className={styles.button} />;
    }
    return (
        <>
            <span>
                Signed in as {session.user.name || sessionStorage.user.email}
            </span>
            <SignOutButton className={styles.button} />
        </>
    );
}
export default function UserMenu() {
    return (
        <div className={styles.bar}>
            <Suspense fallback={null}>
                <UserMenuContent />
            </Suspense>
        </div>
    )
}


 