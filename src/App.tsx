import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PromiseSection } from './components/PromiseSection';
import { WeeklyMenuSection } from './components/WeeklyMenuSection';
import { OfficialMenuGallery } from './components/OfficialMenuGallery';
import { PricingSection } from './components/PricingSection';
import { AreasAndReviewsSection } from './components/AreasAndReviewsSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { BookingDrawer } from './components/BookingDrawer';
import { OwnerExportBar } from './components/OwnerExportBar';
import type { MealSlot, PlanId } from './config/kitchen';

export default function App() {
  const [selectedMealSlot, setSelectedMealSlot] = useState<MealSlot>('lunch');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerPlanId, setDrawerPlanId] = useState<PlanId>('trial');

  const openBookingDrawer = (planId: PlanId) => {
    setDrawerPlanId(planId);
    setDrawerOpen(true);
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#262936]">
      <Navbar onBookTrial={() => openBookingDrawer('trial')} />

      <main>
        <HeroSection
          onExplorePlans={() => scrollToSection('plans')}
          onSeeMenu={() => scrollToSection('weekly-menu')}
        />

        <PromiseSection />

        <WeeklyMenuSection onOrderNow={() => openBookingDrawer('trial')} />

        <OfficialMenuGallery />

        <PricingSection
          selectedMealSlot={selectedMealSlot}
          onMealSlotChange={setSelectedMealSlot}
          onSelectPlan={(planId) => openBookingDrawer(planId)}
        />

        <AreasAndReviewsSection onBookInArea={() => openBookingDrawer('trial')} />

        <FaqAndFooter onBookTrial={() => openBookingDrawer('trial')} />
      </main>

      <BookingDrawer
        isOpen={drawerOpen}
        initialPlanId={drawerPlanId}
        initialMealSlot={selectedMealSlot}
        onClose={() => setDrawerOpen(false)}
      />

      {/* Hidden from normal visitors — open with ?download=1 or Ctrl+Shift+E */}
      <OwnerExportBar />
    </div>
  );
}
