"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { useCart } from "./CartProvider";
import {
  ShoppingBagDrawer,
  SearchModal,
  AccountModal,
} from "./InteractiveDrawers";

export default function TantaraHome() {
  const router = useRouter();
  const { items, count, setQty } = useCart();
  const [wishlistIds, setWishlistIds] = useState([]);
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

  const updateBagQty = (key, delta) => {
    const item = items.find((entry) => entry.key === key);
    if (item) setQty(key, item.qty + delta);
  };

  const openProduct = (product) => {
    if (product?.id) router.push(`/product/${product.id}`);
  };

  const handleSelectCollection = () => {
    const el = document.getElementById("featured");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen w-full bg-[#EAE2D7] text-[#4A3029]">
        <AnnouncementBar />
        <Navbar
          bagCount={count}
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
            onOpenProduct={openProduct}
          />
          <CraftsmanshipStory />
          <EditorialCampaign />
          <ShopByOccasion />
          <JournalGallery />
        </main>

        <FooterSection />

        {/* Frontend-only Editorial Modals & Drawers */}
        <ShoppingBagDrawer
          isOpen={bagOpen}
          items={items}
          onUpdateQty={updateBagQty}
          onClose={() => setBagOpen(false)}
        />

        <SearchModal
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
          onSelectProduct={openProduct}
        />

        <AccountModal
          isOpen={accountOpen}
          onClose={() => setAccountOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
