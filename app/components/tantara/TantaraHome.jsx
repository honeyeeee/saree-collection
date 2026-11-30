"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";
import AnnouncementBar from "./AnnouncementBar";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import ShopByCollection from "./ShopByCollection";
import FeaturedProducts from "./FeaturedProducts";
import CraftsmanshipStory from "./CraftsmanshipStory";
import EditorialCampaign from "./EditorialCampaign";
import ShopByOccasion from "./ShopByOccasion";
import JournalGallery from "./JournalGallery";
import FooterSection from "./FooterSection";
import {
  QuickViewModal,
  ShoppingBagDrawer,
  SearchModal,
  AccountModal,
} from "./InteractiveDrawers";

export default function TantaraHome() {
  const [wishlistIds, setWishlistIds] = useState([]);
  const [bagItems, setBagItems] = useState([]);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const toggleWishlist = (productId) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addToBag = (product) => {
    setBagItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setBagOpen(true);
  };

  const updateBagQty = (productId, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.id === productId ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleSelectCollection = () => {
    const el = document.getElementById("featured");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#EAE2D7] text-[#4A3029]">
        <AnnouncementBar />
        <Navbar
          bagCount={totalBagCount}
          onOpenBag={() => setBagOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          onOpenAccount={() => setAccountOpen(true)}
        />

        <main>
          <HeroSection />
          <ShopByCollection onSelectCollection={handleSelectCollection} />
          <FeaturedProducts
            wishlistIds={wishlistIds}
            onToggleWishlist={toggleWishlist}
            onQuickView={(product) => setQuickViewProduct(product)}
          />
          <CraftsmanshipStory />
          <EditorialCampaign />
          <ShopByOccasion />
          <JournalGallery />
        </main>

        <FooterSection />

        {/* Frontend-only Editorial Modals & Drawers */}
        <QuickViewModal
          product={quickViewProduct}
          isWishlisted={
            quickViewProduct
              ? wishlistIds.includes(quickViewProduct.id)
              : false
          }
          onToggleWishlist={toggleWishlist}
          onAddToBag={addToBag}
          onClose={() => setQuickViewProduct(null)}
        />

        <ShoppingBagDrawer
          isOpen={bagOpen}
          items={bagItems}
          onUpdateQty={updateBagQty}
          onClose={() => setBagOpen(false)}
        />

        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={(product) => setQuickViewProduct(product)}
        />

        <AccountModal
          isOpen={accountOpen}
          onClose={() => setAccountOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
