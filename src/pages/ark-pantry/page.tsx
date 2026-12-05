import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageShell from '@/components/feature/PageShell';
import PageHero from '@/components/base/PageHero';

const px = (id: number, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const HERO = 6995214;
const WHY = 6590931;
const GIVES = [
  { n: 1, icon: 'ri-shopping-basket-2-line' },
  { n: 2, icon: 'ri-restaurant-line' },
  { n: 3, icon: 'ri-truck-line' },
  { n: 4, icon: 'ri-compass-3-line' },
];
const PHOTOS = [
  { n: 1, id: 6995215 },
  { n: 2, id: 6646943 },
  { n: 3, id: 6995221 },
  { n: 4, id: 7156158 },
  { n: 5, id: 4262168 },
  { n: 6, id: 7925909 },
];
const HELP = [
  { n: 1, to: '/donate', icon: 'ri-hand-heart-line' },
  { n: 2, to: '/get-involved', icon: 'ri-team-line' },
  { n: 3, to: '/partners', icon: 'ri-shake-hands-line' },
];
const pad = (n: number) => String(n).padStart(2, '0');

/** Ark Pantry: the food bank and pantry. Photos are Pexels stock (illustrative), listed in PLACEHOLDERS.md. */
export default function PantryPage() {
  const { t } = useTranslation();
  const email = t('site.email');
  const html = (k: string) => ({ __html: t(k) });
  return (
    <PageShell title={t('seo.pantry')} description={t('meta.pantry')} metaKey="pantry">
      <PageHero stamp={t('pa.stamp')} tag={t('pa.badge')} title={t('pa.h1')} sub={t('pa.sub')} image={px(HERO)} alt={t('pa.alt')}>
        <a className="cta" href={`mailto:${email}?subject=${encodeURIComponent(t('pa.subject'))}`}>{t('pa.cta1')} <i className="ri-arrow-right-line"></i></a>
        <a className="cta cta-ghost" href="#stock-the-shelves">{t('pa.cta2')}</a>
      </PageHero>

      <section className="band band-cream">
        <div className="band-inner grid-two items-center">
          <div>
            <p className="eyebrow" data-reveal>{t('pa.why.eyebrow')}</p>
            <h2 className="sec mt-3" data-reveal dangerouslySetInnerHTML={html('pa.why.h')} />
            <p className="lede mt-5" data-reveal>{t('pa.why.p')}</p>
          </div>
          <figure className="media-frame m-0" data-reveal>
            <img width={1200} height={900} alt={t('pa.why.alt')} loading="lazy" decoding="async" src={px(WHY)} />
          </figure>
        </div>
      </section>

      <section className="band band-light" aria-labelledby="pantry-gives">
        <div className="band-inner">
          <div className="sec-head">
            <p className="eyebrow" data-reveal>{t('pa.get.eyebrow')}</p>
            <h2 id="pantry-gives" className="sec" data-reveal>{t('pa.get.h')}</h2>
          </div>
          <div className="grid-auto mt-8">
            {GIVES.map((g) => (
              <article key={g.n} className="tile" data-reveal>
                <span className="tile-icon"><i className={g.icon} aria-hidden="true"></i></span>
                <h3>{t(`pa.g${g.n}t`)}</h3>
                <p>{t(`pa.g${g.n}p`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-cream" aria-labelledby="pantry-how">
        <div className="band-inner grid-two items-start">
          <div>
            <p className="eyebrow" data-reveal>{t('pa.how.eyebrow')}</p>
            <h2 id="pantry-how" className="sec mt-3" data-reveal>{t('pa.how.h')}</h2>
            <p className="notice mt-6" data-reveal>{t('pa.note')}</p>
          </div>
          <ul className="list-rows">
            {[1, 2, 3, 4].map((n) => (
              <li key={n} data-reveal>
                <span className="idx">{pad(n)}</span>
                <div>
                  <h3 className="!mt-0 text-lg font-semibold">{t(`pa.s${n}t`)}</h3>
                  <p className="!mt-1 !text-[15.5px]">{t(`pa.s${n}p`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-light" aria-labelledby="pantry-photos">
        <div className="band-inner">
          <div className="sec-head">
            <p className="eyebrow" data-reveal>{t('pa.photos.eyebrow')}</p>
            <h2 id="pantry-photos" className="sec" data-reveal>{t('pa.photos.h')}</h2>
          </div>
          <ul className="pantry-grid" role="list">
            {PHOTOS.map((p, i) => (
              <li key={p.id} className={i === 0 ? 'pantry-wide' : ''} data-reveal>
                <figure className="m-0">
                  <img src={px(p.id, i === 0 ? 1600 : 900)} alt={t(`pa.p${p.n}`)} loading="lazy" decoding="async" />
                  <figcaption>{t(`pa.p${p.n}`)}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
          <p className="notice mt-6">{t('pa.photos.note')}</p>
        </div>
      </section>

      <section className="band band-ink" id="stock-the-shelves" aria-labelledby="pantry-help">
        <div className="band-inner">
          <div className="sec-head">
            <p className="eyebrow" data-reveal>{t('pa.help.eyebrow')}</p>
            <h2 id="pantry-help" className="sec" data-reveal dangerouslySetInnerHTML={html('pa.help.h')} />
            <p className="lede" data-reveal>{t('pa.help.p')}</p>
          </div>
          <div className="grid-auto mt-8">
            {HELP.map((h) => (
              <article key={h.n} className="tile" data-reveal>
                <span className="tile-num">{pad(h.n)}</span>
                <h3>{t(`pa.h${h.n}t`)}</h3>
                <p>{t(`pa.h${h.n}p`)}</p>
                <Link className="tile-link" to={h.to}>{t(`pa.h${h.n}l`)} <i className={h.icon} aria-hidden="true"></i></Link>
              </article>
            ))}
          </div>
          <div className="food-panel mt-10" data-reveal>
            <h3 className="food-h3">{t('pa.donate.h')}</h3>
            <ul className="food-ul">{[1, 2, 3, 4, 5].map((n) => <li key={n}><i className="ri-anchor-line" aria-hidden="true"></i>{t(`pa.d${n}`)}</li>)}</ul>
            <p className="lede mt-5">{t('pa.donate.p')}</p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
