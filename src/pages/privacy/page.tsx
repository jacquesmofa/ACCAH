import { useTranslation } from 'react-i18next';
import PageShell from '@/components/feature/PageShell';
import PageHero from '@/components/base/PageHero';
import { FORM_EMAIL } from '@/hooks/useFormSubmit';

export default function PrivacyPage() {
  const { t } = useTranslation();
  return (
    <PageShell title={t('seo.privacy')} description={t('meta.privacy')} metaKey="privacy">
      <PageHero
        stamp={t('pp.stamp')}
        title={t('pp.h1')}
        sub={t('pp.sub')}
        image="https://images.pexels.com/photos/149465/pexels-photo-149465.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt={t('pp.alt')}
      />

      <section className="band band-cream">
        <div className="band-inner grid-two">
          <div className="prose">
            <h2 className="sec" data-reveal>{t('pp.summary.h')}</h2>
            <p className="text-lg mt-5" data-reveal>{t('pp.pending')}</p>
          </div>
          <aside className="tile self-start" data-reveal>
            <p className="eyebrow m-0">{t('cn.details.email')}</p>
            <a className="mail-link !text-base mt-2 break-all" href={`mailto:${FORM_EMAIL}`}>{FORM_EMAIL}</a>
            <p className="text-sm mt-3 mb-0 opacity-75">{t('form.notice')}</p>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}