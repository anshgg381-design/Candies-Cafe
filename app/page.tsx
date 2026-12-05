'use client';

import React, { useState } from 'react';
import AboutSection from '@/components/AboutSection';
import BouncingFoodLoader from '@/components/BouncingFoodLoader';
import FooterSection from '@/components/FooterSection';
import GallerySection from '@/components/GallerySection';
import GiftVoucherModal from '@/components/GiftVoucherModal';
import HeroSection from '@/components/HeroSection';
import InstagramSection from '@/components/InstagramSection';
import MenuSection from '@/components/MenuSection';
import RedCtaBanner from '@/components/RedCtaBanner';
import ReviewsSection from '@/components/ReviewsSection';
import ShowcaseStrip from '@/components/ShowcaseStrip';
import TopMarqueeAndNav from '@/components/TopMarqueeAndNav';

export default function HomePage() {
  const [giftModalOpen, setGiftModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#67242B]">
      <BouncingFoodLoader />
      <TopMarqueeAndNav />
      <main>
        <HeroSection />
        <AboutSection />
        <ShowcaseStrip onOpenGiftModal={() => setGiftModalOpen(true)} />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <InstagramSection />
        <RedCtaBanner />
      </main>
      <FooterSection onOpenGiftModal={() => setGiftModalOpen(true)} />
      <GiftVoucherModal open={giftModalOpen} onClose={() => setGiftModalOpen(false)} />
    </div>
  );
}
