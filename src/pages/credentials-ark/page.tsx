import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageShell from '@/components/feature/PageShell';
import PageHero from '@/components/base/PageHero';

const ACTIVITIES = [1, 2, 3, 4, 5, 6, 7];

export default function ArkPage() {
  const { t } = useTranslation();
  return (
    <PageShell title={t('seo.ark')} description={t('meta.ark')} metaKey="ark">
      <PageHero
        stamp={t('ar.stamp')}
        tag={t('ar.badge')}
        title={t('ar.h1')}
        sub={t('ar.sub')}
        image="https://images.pexels.com/photos/6192013/pexels-photo-6192013.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt={t('ar.alt')}
      >
        <Link className="cta" to="/get-involved#experience-form">{t('ar.cta1')} <i className="ri-arrow-right-line"></i></Link>
        <Link className="cta cta-ghost" to="/partners#partner-form">{t('ar.cta2')}</Link>
      </PageHero>

      <section className="band band-cream">
        <div className="band-inner grid-two items-start">
          <div>
            <p className="eyebrow" data-reveal>{t('ar.ch.eyebrow')}</p>
            <h2 className="sec mt-3" data-reveal>{t('ar.ch.h')}</h2>
            <p className="lede mt-5" data-reveal>{t('ar.ch.p')}</p>
          </div>
          <figure className="media-frame m-0" data-reveal>
            <img width={1200} height={900} alt={t('ar.alt')} title={t('ar.h1')} loading="lazy" decoding="async"
              src="https://images.pexels.com/photos/1181738/pexels-photo-1181738.jpeg?auto=compress&cs=tinysrgb&w=1600" />
          </figure>
        </div>
      </section>

      <section className="band band-light">
        <div className="band-inner grid-two items-start">
          <div>
            <p className="eyebrow" data-reveal>{t('ar.res.eyebrow')}</p>
            <h2 className="sec mt-3" data-reveal>{t('ar.res.h')}</h2>
            <p className="lede mt-5" data-reveal>{t('ar.res.p')}</p>
            <p className="notice mt-6" data-reveal>{t('ar.note')}</p>
          </div>
          <figure className="media-frame m-0" data-reveal>
            <img width={1200} height={900} alt={t('ar.alt2')} title={t('ar.a2')} loading="lazy" decoding="async"
              src="https://images.pexels.com/photos/1181524/pexels-photo-1181524.jpeg?auto=compress&cs=tinysrgb&w=1600" />
            <figcaption className="media-quote">{t('ar.a2')}</figcaption>
          </figure>
        </div>
      </section>

      <section className="band band-cream">
        <div className="band-inner">
          <div className="sec-head">
            <p className="eyebrow" data-reveal>{t('ar.act.eyebrow')}</p>
            <h2 className="sec" data-reveal>{t('ar.act.h')}</h2>
          </div>
          <ul className="list-rows">
            {ACTIVITIES.map((n) => (
              <li key={n} data-reveal>
                <span className="idx">{String(n).padStart(2, '0')}</span>
                <div><p className="!mt-0 !text-[15.5px]">{t(`ar.a${n}`)}</p></div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band band-ink">
        <div className="band-inner grid-two items-start">
          <div>
            <p className="eyebrow" data-reveal>{t('ar.out.eyebrow')}</p>
            <h2 className="sec mt-3" data-reveal>{t('ar.out.h')}</h2>
          </div>
          <div>
            <p className="lede" data-reveal>{t('ar.out.p')}</p>
            <div className="link-row mt-7" data-reveal>
              <Link className="cta" to="/get-involved#experience-form">{t('ar.cta1')} <i className="ri-arrow-right-line"></i></Link>
              <Link className="cta cta-ghost" to="/partners#partner-form">{t('ar.cta2')}</Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}