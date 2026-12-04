import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageShell from '@/components/feature/PageShell';
import PageHero from '@/components/base/PageHero';
import ArkForm from '@/components/feature/ArkForm';
import FaqSection from '@/components/feature/FaqSection';
import { FORM_EMAIL } from '@/hooks/useFormSubmit';
import { ADDRESS_LINES, CONTACT, MAP_URL } from '@/lib/contact';

const ROUTES = [1, 2, 3, 4, 5, 6];

export default function ContactPage() {
  const { t } = useTranslation();
  const [params] = useSearchParams();
  const raw = Number(params.get('reason'));
  const start = ROUTES.includes(raw) ? raw : 1;
  const [reason, setReason] = useState(start);

  const choose = (n: number) => {
    setReason(n);
    const target = document.getElementById('contact-form');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PageShell title={t('seo.contact')} description={t('meta.contact')} metaKey="contact">
      <PageHero
        stamp={t('cn.stamp')}
        tag={t('cn.lead')}
        title={t('cn.h1')}
        sub={t('cn.sub')}
        image="https://images.pexels.com/photos/149549/pexels-photo-149549.jpeg?auto=compress&cs=tinysrgb&w=1600"
        alt={t('cn.alt')}
      >
        <a className="cta" href={`mailto:${FORM_EMAIL}`}>{t('form.email')} <i className="ri-mail-line"></i></a>
        <a className="cta cta-ghost" href={CONTACT.phoneHref}>{CONTACT.phone} <i className="ri-phone-line"></i></a>
      </PageHero>

      <section className="band band-cream">
        <div className="band-inner grid-two items-start">
          <div>
            <p className="eyebrow" data-reveal>{t('cn.route.eyebrow')}</p>
            <h2 className="sec mt-3" data-reveal>{t('cn.route.h')}</h2>
            <div className="route-grid mt-7" data-reveal>
              {ROUTES.map((n) => (
                <button key={n} type="button" className="route-card" data-active={reason === n}
                  aria-pressed={reason === n} onClick={() => choose(n)}>
                  <strong>{t(`cn.r${n}`)}</strong>
                  <span aria-hidden="true"><i className="ri-arrow-right-line"></i></span>
                </button>
              ))}
            </div>
            <p className="notice mt-7" data-reveal>{t('cn.sub')}</p>
          </div>

          <div id="contact-form" className="scroll-mt-24">
            <p className="eyebrow" data-reveal>{t('cn.form.eyebrow')}</p>
            <h2 className="sec mt-3 mb-6" data-reveal>{t('cn.form.h')}</h2>
            <div data-reveal>
              <ArkForm variant="contact" presetField="reason" presetValue={t(`cn.r${reason}`)} />
            </div>
          </div>
        </div>
      </section>

      <section className="band band-light !py-14">
        <div className="band-inner">
          <div className="grid-auto">
            <div data-reveal>
              <p className="eyebrow">{t('cn.details.email')}</p>
              <a className="mail-link !text-lg md:!text-xl mt-2 break-all" href={`mailto:${FORM_EMAIL}`}>{FORM_EMAIL}</a>
            </div>
            <div data-reveal>
              <p className="eyebrow">{t('cn.details.phone')}</p>
              <a className="mail-link !text-lg md:!text-xl mt-2" href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            </div>
            <div data-reveal>
              <p className="eyebrow">{t('cn.details.address')}</p>
              <a className="mt-2 block text-base hover:underline" href={MAP_URL} target="_blank" rel="noopener noreferrer">
                {ADDRESS_LINES[0]}<br />{ADDRESS_LINES[1]}
              </a>
            </div>
          </div>
        </div>
      </section>

      <FaqSection />
    </PageShell>
  );
}