import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PromiseSection } from './components/PromiseSection';
import { WeeklyMenuSection, type BookMenuIntent } from './components/WeeklyMenuSection';
import { OfficialMenuGallery } from './components/OfficialMenuGallery';
import { PricingSection } from './components/PricingSection';
import { AreasAndReviewsSection } from './components/AreasAndReviewsSection';
import { FaqAndFooter } from './components/FaqAndFooter';
import { BookingDrawer } from './components/BookingDrawer';
import { MobileActionBar } from './components/MobileActionBar';
import { OwnerExportBar } from './components/OwnerExportBar';
import type { MealSlot, PlanId } from './config/kitchen';
import type { DietaryPref } from './utils/orderUtils';

interface DrawerIntent {
  planId: PlanId;
  area?: string;
  dietaryPref?: DietaryPref;
  note?: string;
}

export default function App() {
  const [selectedMealSlot, setSelectedMealSlot] = useState<MealSlot>('lunch');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerIntent, setDrawerIntent] = useState<DrawerIntent>({ planId: 'trial' });

  const openBookingDrawer = (intent: DrawerIntent) => {
    setDrawerIntent(intent);
    setDrawerOpen(true);
  };

  const handleOrderFromMenu = (menuIntent?: BookMenuIntent) => {
    openBookingDrawer({
      planId: 'trial',
      dietaryPref: menuIntent?.dietaryPref,
      note: menuIntent ? `Interested in starting with ${menuIntent.day}'s menu` : undefined,
    });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#222530]">
      <Navbar onBookTrial={() => openBookingDrawer({ planId: 'trial' })} />

      <main id="main-content">
        <HeroSection
          onExplorePlans={() => scrollToSection('plans')}
          onSeeMenu={() => scrollToSection('weekly-menu')}
        />

        <PromiseSection />

        <WeeklyMenuSection onOrderNow={handleOrderFromMenu} />

        <OfficialMenuGallery />

        <PricingSection
          selectedMealSlot={selectedMealSlot}
          onMealSlotChange={setSelectedMealSlot}
          onSelectPlan={(planId) => openBookingDrawer({ planId })}
        />

        <AreasAndReviewsSection
          onBookInArea={(area) => openBookingDrawer({ planId: 'trial', area })}
        />

        <FaqAndFooter onBookTrial={() => openBookingDrawer({ planId: 'trial' })} />
      </main>

      <MobileActionBar onBookTrial={() => openBookingDrawer({ planId: 'trial' })} />

      <BookingDrawer
        isOpen={drawerOpen}
        initialPlanId={drawerIntent.planId}
        initialMealSlot={selectedMealSlot}
        initialArea={drawerIntent.area}
        initialDietaryPref={drawerIntent.dietaryPref}
        initialNote={drawerIntent.note}
        onClose={() => setDrawerOpen(false)}
      />

      {/* Hidden from normal visitors — open with ?download=1, Ctrl+Shift+E, or 5 taps on copyright */}
      <OwnerExportBar />
    </div>
  );
}
