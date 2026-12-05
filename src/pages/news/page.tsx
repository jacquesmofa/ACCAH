import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageShell from '@/components/feature/PageShell';
import PageHero from '@/components/base/PageHero';

const FILTERS = [1, 2, 3, 4, 5, 6, 7];

export default function NewsPage() {
  const { t } = useTranslation();

  return (
    <PageShell title={t('seo.news')} description={t('meta.news')} metaKey="news">
      <PageHero
        stamp={t('nw.stamp')}
        title={t('nw.h1')}
        sub={t('nw.sub')}
        image="https://images.pexels.com/photos/8439676/pexels-photo-8439676.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt={t('nw.alt')}
      />

      <section className="band band-light">
        <div className="band-inner">
          <ul className="tag-list" role="list" aria-label={t('nw.stamp')} data-reveal>
            {FILTERS.map((n) => (
              <li key={n} className="filter-btn" data-active="false">{t(`nw.filter.${n}`)}</li>
            ))}
          </ul>

          <div className="empty-block mt-9 min-h-[180px] items-center justify-center text-center" data-reveal>
            <div>
              <i className="ri-mail-send-line text-3xl block mb-3 mx-auto opacity-70" aria-hidden="true"></i>
              <p className="m-0 text-base font-semibold">{t('nw.empty')}</p>
              <p className="m-0 mt-2 text-sm opacity-80">{t('nw.note')}</p>
              <Link className="cta mt-5 inline-flex" to="/contact">{t('nw.cta')} <i className="ri-arrow-right-line"></i></Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}