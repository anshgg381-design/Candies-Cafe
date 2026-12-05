'use client';

import React, { useState } from 'react';
import AboutSection from '@/components/AboutSection';
import BouncingFoodLoader from '@/components/BouncingFoodLoader';
import CustomCursor from '@/components/CustomCursor';
import FindUsOnModal from '@/components/FindUsOnModal';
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
  const [findUsOpen, setFindUsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F2F2F2] text-[#67242B]">
      <CustomCursor />
      <BouncingFoodLoader />
      <TopMarqueeAndNav onOpenFindUs={() => setFindUsOpen(true)} />
      <main>
        <HeroSection onOpenFindUs={() => setFindUsOpen(true)} />
        <AboutSection />
        <ShowcaseStrip onOpenGiftModal={() => setGiftModalOpen(true)} />
        <GallerySection />
        <MenuSection />
        <ReviewsSection />
        <InstagramSection />
        <RedCtaBanner />
      </main>
      <FooterSection
        onOpenGiftModal={() => setGiftModalOpen(true)}
        onOpenFindUs={() => setFindUsOpen(true)}
      />
      <GiftVoucherModal open={giftModalOpen} onClose={() => setGiftModalOpen(false)} />
      <FindUsOnModal open={findUsOpen} onClose={() => setFindUsOpen(false)} />
    </div>
  );
}
