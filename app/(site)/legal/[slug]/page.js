import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/Sections';
import { getContent } from '@/lib/store';
import { LEGAL_LINKS, LEGAL_UPDATED, legalPage } from '@/lib/legal';

export function generateStaticParams() {
  return LEGAL_LINKS.map(([slug]) => ({ slug }));
}

async function load(params) {
  const { slug } = await params;
  const { business } = await getContent();
  return { slug, page: legalPage(slug, business) };
}

export async function generateMetadata({ params }) {
  const { slug, page } = await load(params);
  return page ? { title: page.title, alternates: { canonical: `/legal/${slug}` } } : {};
}

export default async function Legal({ params }) {
  const { slug, page } = await load(params);
  if (!page) notFound();
  return (
    <>
      <PageHero title={page.title} text={`Last updated: ${LEGAL_UPDATED}`} crumbs={[[page.title]]} />
      <section className="section">
        <div className="container legal">
          <nav aria-label="Legal pages">{LEGAL_LINKS.map(([s, label]) => <Link key={s} href={`/legal/${s}`} className={s === slug ? 'is-active' : ''}>{label}</Link>)}</nav>
          <article>
            {page.sections.map(([h, paras]) => (
              <section key={h}><h2>{h}</h2>{paras.map((p) => <p key={p}>{p}</p>)}</section>
            ))}
          </article>
        </div>
      </section>
    </>
  );
}
