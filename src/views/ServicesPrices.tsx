'use client';

import { useState } from 'react';
import { cn } from '../utils/cn';
import PageHero from '../components/PageHero';
import PageFinalCta from '../components/PageFinalCta';
import Container from '../components/UI/Container';
import SectionHeader from '../components/UI/SectionHeader';
import Modal from '../components/UI/Modal';
import Booking from '../components/Booking';
import BrandMark from '../components/BrandMark';
import RevealImage from '../components/RevealImage';
import { toCta } from '../api/cta';
import type { ServicesPageData } from '../api/types';

const ServicesPrices = ({ data }: { data: ServicesPageData }) => {
  const [showModal, setShowModal] = useState(false);

  const primaryCta = toCta(
    data.sectionOutro?.primaryCtaLabel,
    data.sectionOutro?.primaryCtaHref
  );
  const secondaryCta = toCta(
    data.sectionOutro?.secondaryCtaLabel,
    data.sectionOutro?.secondaryCtaHref
  );

  return (
    <div className='flex flex-col'>
      <PageHero hero={data.hero} />

      <section className='bg-theme-ink px-5 py-11 text-white md:px-10'>
        <Container>
          <p className='mb-5 text-center text-[11px] font-medium uppercase tracking-[0.22em] text-brand'>
            Four signature categories
          </p>
          <div className='flex flex-wrap items-center justify-center gap-4 md:gap-6'>
            {data.categories.map((cat, idx) => (
              <div key={cat.id} className='flex items-center gap-4 md:gap-6'>
                {idx > 0 && (
                  <BrandMark variant='divider' className='hidden text-[16px] sm:inline-block' />
                )}
                <a
                  href={`#category-${cat.slug}`}
                  className='border-b border-brand pb-1 text-[17px] italic tracking-[0.05em] text-white transition-colors hover:text-brand'
                >
                  {String(idx + 1).padStart(2, '0')} · {cat.name}
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {data.categories.map((cat, idx) => {
        const altBg = idx % 2 === 1;
        const symbol = cat.currency.symbol;

        return (
          <section
            key={cat.id}
            id={`category-${cat.slug}`}
            className={cn(
              'px-5 section-py md:px-10',
              altBg ? 'bg-theme-sage' : 'bg-white'
            )}
          >
            <Container>
              <SectionHeader
                eyebrow={cat.eyebrow}
                title={cat.name}
                subtitle={cat.subtitle}
                subtitleClassName='mb-12'
              />

              <div
                className={cn(
                  'grid gap-[18px]',
                  cat.services.length === 1 && 'mx-auto max-w-md',
                  cat.services.length === 2 &&
                    'mx-auto max-w-3xl sm:grid-cols-2',
                  cat.services.length >= 3 && 'sm:grid-cols-2 lg:grid-cols-3'
                )}
              >
                {cat.services.map((item, sIdx) => (
                  <article
                    key={item.id}
                    className='group relative overflow-hidden rounded shadow-[0_10px_30px_-15px_rgba(16,16,16,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-15px_rgba(16,16,16,0.55)]'
                  >
                    <RevealImage
                      src={item.imageUrl ?? ''}
                      alt={item.name}
                      className='h-[320px] lg:h-[480px] bg-theme-ink'
                      imgClassName='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105'
                    >
                      <div className='absolute inset-0 bg-black/20' aria-hidden />
                      <div
                        className='absolute inset-0 bg-gradient-to-b from-transparent via-[#101010]/40 to-[#101010]/90'
                        aria-hidden
                      />
                      <div
                        className='absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100'
                        aria-hidden
                      />
                      <div className='absolute inset-0 flex flex-col justify-end p-7 text-white'>
                        <div className='mb-3 flex items-center gap-3'>
                          
                          <span className='text-[11px] font-medium tracking-[0.22em] text-brand'>
                            {String(sIdx + 1).padStart(2, '0')}
                          </span>
                 
                        </div>
                        <span
                          className='mb-3 block h-px w-10 bg-brand transition-all duration-500 group-hover:w-20'
                          aria-hidden
                        />
                                            {item.badge && (
                            <span className='w-fit bg-brand/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.08em] text-white mb-3'>
                              {item.badge}
                            </span>
                          )}
                        <h3 className='mb-2 text-[22px] font-medium leading-[1.1] text-white md:text-[24px]'>
                          {item.name}
                        </h3>
                        <p className='text-[13px] leading-snug text-white/85'>
                          {item.description}
                        </p>
                      </div>
                    </RevealImage>
                  </article>
                ))}
              </div>

              <div className='mx-auto mt-10 max-w-[800px] rounded border border-brand/15 bg-white p-7'>
                <h3 className='mb-2 text-[22px] font-medium text-theme-primary'>
                  Pricing &amp; packages
                </h3>
                {cat.prices.map((row) => (
                  <div
                    key={row.id}
                    className='flex items-center justify-between gap-4 border-b border-black/[0.06] py-3.5'
                  >
                    <span className='text-[14px] text-theme-secondary'>
                      {row.label}
                      {row.description ? ` · ${row.description}` : ''}
                    </span>
                    <span className='shrink-0 text-[22px] font-medium text-theme-primary'>
                      {row.priceTo != null
                        ? `${symbol}${row.price} / ${symbol}${row.priceTo}`
                        : `${symbol}${row.price}`}
                    </span>
                  </div>
                ))}
                {cat.note && (
                  <p className='mt-4 text-[12px] leading-relaxed text-theme-secondary'>
                    {cat.note}
                  </p>
                )}
                {cat.addons.map((addon) => (
                  <p
                    key={addon.id}
                    className='mt-3 text-[13px] leading-relaxed text-theme-primary'
                  >
                    <strong>{addon.name}</strong>
                    {addon.description ? ` — ${addon.description}` : ''}{' '}
                    <span className='text-brand'>
                      +{symbol}
                      {addon.price}
                    </span>
                  </p>
                ))}
                <button
                  type='button'
                  onClick={() => setShowModal(true)}
                  className='mt-6 w-full bg-brand py-3 text-center text-xs font-medium uppercase tracking-[0.08em] text-white transition-colors hover:bg-brand-hover'
                >
                  Book This Category →
                </button>
              </div>
            </Container>
          </section>
        );
      })}

      {data.receiveCare.intro && (
        <section className='bg-white px-5 section-py md:px-10'>
          <Container>
            <SectionHeader
              eyebrow={data.receiveCare.intro.eyebrow ?? undefined}
              title={data.receiveCare.intro.title}
              titleClassName='mb-10'
            />
            <div className='grid gap-[22px] md:grid-cols-3'>
              {data.receiveCare.items.map((item) => (
                <div
                  key={item.id}
                  className='rounded bg-theme-sage px-7 py-8'
                >
                  <h3 className='mb-2.5 text-[22px] font-medium text-theme-primary'>
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className='text-sm leading-relaxed text-theme-secondary'>
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
            {data.receiveCare.note?.content && (
              <div
                className='mt-8 text-center text-[13px] italic text-theme-secondary'
                dangerouslySetInnerHTML={{
                  __html: data.receiveCare.note.content,
                }}
              />
            )}
          </Container>
        </section>
      )}

      {data.kureStandard.intro && (
        <section className='bg-theme-ink px-5 section-py text-white md:px-10'>
          <Container>
            <div className='mx-auto max-w-[720px] text-center'>
              <SectionHeader
                eyebrow={data.kureStandard.intro.eyebrow ?? undefined}
                title={
                  <>
                    {data.kureStandard.intro.title}{' '}
                    {data.kureStandard.intro.titleAccent && (
                      <em className='italic text-brand'>
                        {data.kureStandard.intro.titleAccent}
                      </em>
                    )}
                  </>
                }
                theme='dark'
                titleClassName='mb-10'
              />
              {data.kureStandard.content?.content && (
                <div
                  className='space-y-6 text-left text-[19px] italic leading-relaxed text-white/90 [&_p]:mb-6 [&_p:last-child]:mb-0'
                  dangerouslySetInnerHTML={{
                    __html: data.kureStandard.content.content,
                  }}
                />
              )}
              {data.kureStandard.stats.length > 0 && (
                <div className='mt-10 grid grid-cols-3 gap-6 border-t border-brand/35 pt-8'>
                  {data.kureStandard.stats.map((stat) => (
                    <div key={stat.id} className='text-center'>
                      <div className='mb-2 text-[32px] font-semibold leading-none text-brand'>
                        {stat.value}
                      </div>
                      <div className='text-[11px] uppercase tracking-[0.15em] text-white/60'>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Container>
        </section>
      )}

      {data.sectionOutro && primaryCta && (
        <PageFinalCta
          title={data.sectionOutro.title}
          titleEmphasis={data.sectionOutro.titleAccent ?? undefined}
          subtitle={data.sectionOutro.description ?? undefined}
          primaryCta={primaryCta}
          secondaryCta={secondaryCta ?? undefined}
        />
      )}

      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <Booking setShowModal={setShowModal} />
        </Modal>
      )}
    </div>
  );
};

export default ServicesPrices;
