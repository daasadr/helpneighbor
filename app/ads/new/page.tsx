import { Suspense} from "react";
import Link from "next/link";
import AdForm from "../../components/AdForm";
import { SignInButton } from "../../components/AuthButtons";
import {getCurrentSession } from "../../lib/session";
import { handwriting }from "../../fonts";
import paper from "../[id]/AdDetail.module.css";
import formStyles from "../../components/AdForm.module.css";

//form only for signed in users, otherwise show sign in button
async function NewAdContent() {
    const session = await getCurrentSession();
    if (!session) {
        return (
            <div className={formStyles.form}>
                <p className={paper.description}>To pin an ad to the board, sign in first.</p>
                <SignInButton className={formStyles.submit}  callbackURL="/ads/new"/>
            </div>
        );
    }
    return <AdForm />;
}

export default function NewAdPage() {
    return (
        <main className={`${paper.main} ${handwriting.variable}`}>
            <Link href="/" className={paper.back}>
                Back to all ads
            </Link>
            <div className={paper.shadow}>
                <div className={paper.sheet}>
                    <h1 className={paper.title}>Post an ad</h1>
                <Suspense fallback={<div className={formStyles.form} aria-busy="true" />}>
                    <NewAdContent />
                </Suspense>
                </div>
            </div>
        </main>
    )
}