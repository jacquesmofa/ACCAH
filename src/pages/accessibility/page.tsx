import { useTranslation } from 'react-i18next';
import PageShell from '@/components/feature/PageShell';
import PageHero from '@/components/base/PageHero';
import { FORM_EMAIL } from '@/hooks/useFormSubmit';

export default function AccessibilityPage() {
  const { t } = useTranslation();
  return (
    <PageShell title={t('seo.access')} description={t('meta.access')} metaKey="accessibility">
      <PageHero
        stamp={t('ac.stamp')}
        title={t('ac.h1')}
        sub={t('ac.sub')}
        image="https://images.pexels.com/photos/149580/pexels-photo-149580.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt={t('ac.alt')}
      />

      <section className="band band-light">
        <div className="band-inner grid-two">
          <div className="prose">
            <h2 className="sec" data-reveal>{t('ac.statement.h')}</h2>
            <p className="text-lg mt-5" data-reveal>{t('ac.pending')}</p>
          </div>
          <aside className="tile self-start" data-reveal>
            <p className="eyebrow m-0">{t('cn.details.email')}</p>
            <a className="mail-link !text-base mt-2 break-all" href={`mailto:${FORM_EMAIL}`}>{FORM_EMAIL}</a>
            <p className="text-sm mt-3 mb-0 opacity-75">{t('ac.note')}</p>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}