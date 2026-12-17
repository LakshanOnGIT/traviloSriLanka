'use client';
import { useEffect, useState } from 'react';
import Script from 'next/script';
import { MessageCircle } from 'lucide-react';
import SiteHeader from '@/components/site/SiteHeader';
import SiteFooter from '@/components/site/SiteFooter';
import Hero from '@/components/home/Hero';
import WhyTravilo from '@/components/home/WhyTravilo';
import PartiesBand from '@/components/home/PartiesBand';
import ToursSection from '@/components/home/ToursSection';
import FleetSection from '@/components/home/FleetSection';
import GemsSpicesBand from '@/components/home/GemsSpicesBand';
import DestinationsSection from '@/components/home/DestinationsSection';
import TravelInfoSection from '@/components/home/TravelInfoSection';
import FaqSection from '@/components/home/FaqSection';
import ReviewsSection from '@/components/home/ReviewsSection';
import ContactSection from '@/components/home/ContactSection';
import { trackEvent } from '@/lib/analytics';
import { TRAVILO_WHATSAPP } from '@/lib/enquiry';
import { useI18n } from '@/lib/i18n/client';

const SECTIONS = ['parties', 'about', 'tours', 'taxi', 'destinations', 'contact'];

export default function HomePage() {
  const activeSection = useActiveSection();
  const { t } = useI18n();

  // Tours, vehicles, destinations and packages the visitor picked; they appear in the enquiry form.
  // They are sent to our team, so they stay in English whatever the page language.
  const [interests, setInterests] = useState<string[]>([]);
  const addInterest = (item: string, scroll = false) => {
    setInterests((prev) => (prev.includes(item) ? prev : [...prev, item]));
    if (scroll) document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  const removeInterest = (item: string) => setInterests((prev) => prev.filter((i) => i !== item));
  const toggleInterest = (item: string) => (interests.includes(item) ? removeInterest(item) : addInterest(item));
  const addAndScroll = (item: string) => addInterest(item, true);

  return (
    <div className="min-h-screen bg-sand-100">
      {/* Section views and scroll depth for Google Analytics (GA itself loads in the layout). */}
      <Script
        id="home-section-tracking"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            const observer = new IntersectionObserver((entries) => {
              entries.forEach(entry => {
                if (entry.isIntersecting) {
                  gtag('event', 'page_view', {
                    page_title: 'Section: ' + entry.target.id,
                    page_location: window.location.href.split('#')[0] + '#' + entry.target.id,
                    page_path: '/' + entry.target.id
                  });
                }
              });
            }, { threshold: 0.5 });
            ${JSON.stringify(SECTIONS)}.forEach(id => {
              const el = document.getElementById(id);
              if (el) observer.observe(el);
            });
            let scrollTracked = { 25: false, 50: false, 75: false, 90: false };
            window.addEventListener('scroll', () => {
              const max = document.documentElement.scrollHeight - window.innerHeight;
              if (max <= 0) return;
              const percent = Math.round((window.scrollY / max) * 100);
              [25, 50, 75, 90].forEach(threshold => {
                if (percent >= threshold && !scrollTracked[threshold]) {
                  scrollTracked[threshold] = true;
                  gtag('event', 'scroll', { event_category: 'engagement', event_label: 'scroll_' + threshold + '_percent' });
                }
              });
            }, { passive: true });
          `,
        }}
      />

      <SiteHeader active={activeSection} />
      <main>
        <Hero />
        <PartiesBand />
        <WhyTravilo />
        <ToursSection onAsk={addAndScroll} />
        <FleetSection onBook={addAndScroll} />
        <GemsSpicesBand />
        <DestinationsSection onPlan={addAndScroll} />
        <ReviewsSection />
        <TravelInfoSection />
        <FaqSection />
        <ContactSection interests={interests} onToggle={toggleInterest} onRemove={removeInterest} onSent={() => setInterests([])} />
      </main>
      <SiteFooter />

      <a
        href={`https://wa.me/${TRAVILO_WHATSAPP}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('Chat with Travilo on WhatsApp')}
        className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform hover:scale-105"
        onClick={() => trackEvent('click', { event_category: 'floating', event_label: 'whatsapp_floating' })}
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

// Highlights the nav item for the section in view.
function useActiveSection() {
  const [active, setActive] = useState<string | undefined>(undefined);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  return active;
}
