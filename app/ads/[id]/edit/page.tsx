import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdForm from "../../../components/AdForm";
import { SignInButton } from "../../../components/AuthButtons";
import { getAdById } from "../../../lib/ad-queries";
import { getCurrentSession } from "../../../lib/session";
// Same paper as in the detail and a new ad
import paper from "../AdDetail.module.css" ;
import formstyles from "../../../components/AdForm.module.css"; 
import { handwriting } from "../../../../app/fonts";

// Read database and cookie - must be inside of <Suspense> to avoid hydration errors
async function EditContent({ params }: { params: Promise <{ id: string }> }) {
    const { id } = await params;
    const [session, ad] = await Promise.all([getCurrentSession(), getAdById(id)]);

    if (!ad) {
        notFound();
    }

    let content;
    if (!session) {
        content = (
            <div className={formstyles.form}>
                <p className={paper.description}>To edit your ad, sign in first</p>
                <SignInButton
                    className={formstyles.submit}
                    callbackURL={`/ads/${id}/edit` }
                />
            </div>
        );
    } else if (session.user.id !== ad.userId) {
        content = (
            <p className={paper.description}>Only the author can edit this ad</p>
            
        );
    } else {
        content = <AdForm 
           adId={ad.id}
           initialValues={{
            title: ad.title,
            description: ad.description,
            area: ad.area,
            category: ad.category,
           }} 
        />;
        
    }

    return (
        <>
        <Link href={`/ads/${id}`} className={paper.back}>
           ← Back to the ad
        </Link>
        <div className={paper.shadow}>
            <div className={paper.sheet}>
                <h1 className={paper.title}>Edit your ad</h1>
                {content}
            </div>
        </div>
        
        </>
    );

}

export default function EditAdPage({ params } : PageProps<"/ads/[id]/edit">) {
    return (
        <main className={`${paper.main} ${handwriting.variable}`}>
            <Suspense
               fallback={
                <div className={paper.shadow}>
                    <div className={paper.sheet} aria-busy="true"/>
                </div>
               }
            >
                <EditContent params={params} />
            </Suspense>
        </main>
    );

}
