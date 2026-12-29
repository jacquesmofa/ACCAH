import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageShell from '@/components/feature/PageShell';
import PageHero from '@/components/base/PageHero';

const AREAS = [
  {
    n: 1,
    src: '/media/photos/stock-7446598.webp',
  },
  {
    n: 2,
    src: '/media/photos/stock-36729614.webp',
  },
  {
    n: 3,
    src: '/media/photos/stock-4262410.webp',
  },
  {
    n: 4,
    src: '/media/photos/stock-36812790.webp',
  },
  {
    n: 5,
    src: '/media/photos/stock-17010855.webp',
  },
  {
    n: 6,
    src: '/media/photos/stock-7446593.webp',
  },
];

export default function WorkPage() {
  const { t } = useTranslation();
  return (
    <PageShell title={t('seo.work')} description={t('meta.work')} metaKey="work">
      <PageHero
        stamp={t('wk.stamp')}
        title={t('wk.h1')}
        sub={t('wk.sub')}
        image="/media/photos/stock-6190148.webp"
        alt={t('wk.alt')}
      >
        <Link className="cta" to="/credentials-ark">{t('nav.ark')} <i className="ri-arrow-right-line"></i></Link>
        <Link className="cta cta-ghost" to="/impact">{t('nav.impact')}</Link>
      </PageHero>

      <section className="band band-cream">
        <div className="band-inner">
          <div className="sec-head">
            <p className="eyebrow" data-reveal>{t('wk.areas.eyebrow')}</p>
            <h2 className="sec" data-reveal>{t('wk.areas.h')}</h2>
          </div>

          {AREAS.map((a) => (
            <article key={a.n} id={`area-${a.n}`} className="area-row scroll-mt-24">
              <div className="area-copy">
                <p className="eyebrow" data-reveal>{`0${a.n} — ${t('wk.areas.eyebrow')}`}</p>
                <h2 data-reveal>{t(`wk.a${a.n}t`)}</h2>
                <p className="m-0 leading-relaxed" data-reveal>{t(`wk.a${a.n}p`)}</p>
                <p className="mt-4 mb-0 font-semibold" data-reveal><span className="eyebrow mr-2">{t('wk.progs')}</span>{t(`wk.a${a.n}n`)}</p>
              </div>
              <figure className="media-frame m-0" data-reveal>
                <img width={1200} height={900} alt={t(`wk.a${a.n}t`)} title={t(`wk.a${a.n}t`)} src={a.src} loading="lazy" decoding="async" />
              </figure>
            </article>
          ))}
        </div>
      </section>

      <section className="band band-ink">
        <div className="band-inner grid-two items-center">
          <div>
            <h2 className="sec" data-reveal>{t('wk.cta.h')}</h2>
            <p className="lede mt-4" data-reveal>{t('wk.cta.p')}</p>
          </div>
          <div className="link-row" data-reveal>
            <Link className="cta" to="/impact">{t('nav.impact')} <i className="ri-arrow-right-line"></i></Link>
            <Link className="cta cta-ghost" to="/get-involved">{t('nav.involved')}</Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}