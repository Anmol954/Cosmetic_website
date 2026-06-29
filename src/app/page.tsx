"use client";

import { AnnouncementBar } from "@/components/site/announcement-bar";
import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Categories } from "@/components/site/categories";
import { TrendingProducts } from "@/components/site/trending-products";
import { NewArrivals } from "@/components/site/new-arrivals";
import { BestSellers } from "@/components/site/best-sellers";
import { WhyChooseUs } from "@/components/site/why-choose-us";
import { Collections } from "@/components/site/collections";
import { BeautyLooks } from "@/components/site/beauty-looks";
import { Reviews } from "@/components/site/reviews";
import { Blog } from "@/components/site/blog";
import { Newsletter } from "@/components/site/newsletter";
import { InstagramFeed } from "@/components/site/instagram-feed";
import { Footer } from "@/components/site/footer";
import { CartDrawer } from "@/components/site/cart-drawer";
import { QuickViewModal } from "@/components/site/quick-view-modal";
import { SearchModal } from "@/components/site/search-modal";
import { ScrollProgress, MobileNav } from "@/components/site/mobile-nav";
import { ImageErrorHandler } from "@/components/site/image-error-handler";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <ImageErrorHandler />
      <ScrollProgress />
      <AnnouncementBar />
      <Header />

      <main className="flex-1">
        <Hero />
        <Categories />
        <TrendingProducts />
        <NewArrivals />
        <BestSellers />
        <WhyChooseUs />
        <Collections />
        <BeautyLooks />
        <Reviews />
        <Blog />
        <Newsletter />
        <InstagramFeed />
      </main>

      <Footer />

      {/* Overlays */}
      <CartDrawer />
      <QuickViewModal />
      <SearchModal />
      <MobileNav />

      {/* Spacer for mobile nav */}
      <div className="h-14 lg:hidden" aria-hidden />
    </div>
  );
}
