import { MapPin, Star, Quote } from 'lucide-react';
import { DELIVERY_AREAS, TESTIMONIALS } from '../config/kitchen';
import { RevealSection } from './RevealSection';

interface AreasAndReviewsSectionProps {
  onBookInArea: () => void;
}

export function AreasAndReviewsSection({ onBookInArea }: AreasAndReviewsSectionProps) {
  return (
    <>
      {/* Bhopal Service Areas Strip */}
      <section id="delivery-areas" className="py-16 sm:py-20 bg-white border-t border-[#EAE4DC]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-md shrink-0">
              <p className="text-[13px] font-semibold tracking-wide text-[#4F776B] mb-2">
                Bhopal Delivery Network
              </p>
              <h2 className="font-serif text-[28px] sm:text-[34px] font-semibold text-[#262936] leading-tight">
                Delivering hot tiffins across Bhopal neighborhoods
              </h2>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#5B6170]">
                Dispatched daily from our kitchen at Ayodhya Bypass (Village Damkheda, Bhopal City East).
              </p>
            </div>

            <div className="flex-1 flex flex-wrap gap-2.5 lg:justify-end">
              {DELIVERY_AREAS.map((area) => (
                <button
                  key={area}
                  type="button"
                  onClick={onBookInArea}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FAF8F5] hover:bg-[#EDF3F1] border border-[#EAE4DC] hover:border-[#4F776B]/40 text-[13.5px] font-medium text-[#262936] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#D96B52]" />
                  {area}
                </button>
              ))}
            </div>
          </RevealSection>
        </div>
      </section>

      {/* Customer Testimonials Grid */}
      <section id="reviews" className="py-16 sm:py-24 border-t border-[#EAE4DC]/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <RevealSection className="max-w-2xl">
            <p className="text-[13px] font-semibold tracking-wide text-[#D96B52] mb-2">
              Loved Across Bhopal
            </p>
            <h2
              className="font-serif text-[30px] sm:text-[40px] font-semibold text-[#262936] leading-[1.16]"
              style={{ textWrap: 'balance' }}
            >
              Stories from students, professionals &amp; families
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-[#5B6170]">
              Consistent taste, soft rotis, and punctual dabbas — here is what our regular Bhopal
              subscribers say.
            </p>
          </RevealSection>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {TESTIMONIALS.map((review, idx) => (
              <RevealSection key={review.name} delayMs={idx * 90} className="h-full">
                <article className="h-full bg-white border border-[#EAE4DC] rounded-[22px] p-7 shadow-warm-sm hover:shadow-warm-md hover:-translate-y-1 transition-all duration-300 flex flex-col">
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 text-[#D6A146] fill-[#E3A93A]"
                        />
                      ))}
                    </div>
                    <Quote className="w-5 h-5 text-[#EAE4DC]" aria-hidden="true" />
                  </div>

                  <p className="text-[14.5px] leading-[1.7] text-[#262936] flex-1">
                    &ldquo;{review.quote}&rdquo;
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#EAE4DC]/80">
                    <p className="font-serif text-[18px] font-semibold text-[#262936]">
                      {review.name}
                    </p>
                    <p className="text-[12.5px] text-[#5B6170] mt-0.5">
                      {review.role} · {review.area}
                    </p>
                    <p className="text-[12px] font-medium text-[#4F776B] mt-1">
                      {review.planUsed}
                    </p>
                  </div>
                </article>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
