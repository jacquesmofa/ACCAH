import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageShell from '@/components/feature/PageShell';
import PageHero from '@/components/base/PageHero';

const MANDATE = [1, 2, 3, 4, 5, 6];
const VALUES = [1, 2, 3, 4, 5, 6, 7];

export default function AboutPage() {
  const { t } = useTranslation();
  return (
    <PageShell title={t('seo.about')} description={t('meta.about')} metaKey="about">
      <PageHero
        stamp={t('ab.stamp')}
        title={t('ab.h1')}
        sub={t('ab.sub')}
        image="https://images.pexels.com/photos/1181621/pexels-photo-1181621.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt={t('ab.alt')}
      >
        <Link className="cta" to="/work">{t('nav.work')} <i className="ri-arrow-right-line"></i></Link>
        <Link className="cta cta-ghost" to="/contact">{t('nav.contact')}</Link>
      </PageHero>

      <section className="band band-cream">
        <div className="band-inner grid-two">
          <div>
            <p className="eyebrow" data-reveal>{t('ab.who.eyebrow')}</p>
            <h2 className="sec mt-3" data-reveal>{t('ab.who.h')}</h2>
            <div className="prose mt-5">
              <p data-reveal>{t('ab.who.p1')}</p>
              <p data-reveal>{t('ab.who.p2')}</p>
              <p data-reveal>{t('ab.who.p3')}</p>
              <p data-reveal>{t('ab.who.p4')}</p>
            </div>
          </div>
          <figure className="media-frame m-0" data-reveal>
            <img width={1200} height={900} alt={t('ab.alt')} title="Ark of Hope community" loading="lazy" decoding="async"
              src="https://images.pexels.com/photos/1181708/pexels-photo-1181708.jpeg?auto=compress&cs=tinysrgb&w=1600" />
            <figcaption className="media-quote">{t('brand.full')}</figcaption>
          </figure>
        </div>
      </section>

      <section className="band band-light">
        <div className="band-inner">
          <div className="grid-auto">
            <article className="tile" data-reveal>
              <span className="tile-num">01</span>
              <h2 className="text-2xl font-semibold m-0">{t('ab.mission.h')}</h2>
              <p>{t('ab.mission.p')}</p>
            </article>
            <article className="tile" data-reveal>
              <span className="tile-num">02</span>
              <h2 className="text-2xl font-semibold m-0">{t('ab.vision.h')}</h2>
              <p>{t('ab.vision.p')}</p>
            </article>
          </div>

          <div className="sec-head mt-16">
            <p className="eyebrow" data-reveal>{t('ab.mandate.eyebrow')}</p>
            <h2 className="sec" data-reveal>{t('ab.mandate.h')}</h2>
          </div>
          <ul className="list-rows">
            {MANDATE.map((n) => (
              <li key={n} data-reveal>
                <span className="idx">{String(n).padStart(2, '0')}</span>
                <div>
                  <h3>{t(`ab.m${n}t`)}</h3>
                  <p>{t(`ab.m${n}p`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-cream">
        <div className="band-inner">
          <div className="sec-head">
            <p className="eyebrow" data-reveal>{t('ab.values.eyebrow')}</p>
            <h2 className="sec" data-reveal>{t('ab.values.h')}</h2>
          </div>
          <div className="grid-auto">
            {VALUES.map((n) => (
              <article key={n} className="tile" data-reveal>
                <span className="tile-num">{String(n).padStart(2, '0')}</span>
                <h3>{t(`ab.v${n}t`)}</h3>
                <p>{t(`ab.v${n}p`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-ink">
        <div className="band-inner grid-two items-center">
          <div>
            <p className="eyebrow" data-reveal>{t('ab.bi.eyebrow')}</p>
            <h2 className="sec mt-3" data-reveal>{t('ab.bi.h')}</h2>
            <p className="lede mt-4" data-reveal>{t('ab.bi.p')}</p>
            <div className="link-row mt-6" data-reveal>
              <Link className="cta" to="/contact">{t('pg.email')} <i className="ri-arrow-right-line"></i></Link>
              <Link className="cta cta-ghost" to="/accessibility">{t('ft.access')}</Link>
            </div>
          </div>
          <div className="tile !border-foreground-50/20" data-reveal>
            <p className="eyebrow m-0">{t('ab.lead.eyebrow')}</p>
            <h3>{t('ab.lead.h')}</h3>
            <p className="italic">{t('ab.lead.p')}</p>
          </div>
        </div>
      </section>
    </PageShell>
  );
}