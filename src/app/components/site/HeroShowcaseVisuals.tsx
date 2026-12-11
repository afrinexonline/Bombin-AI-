"use client";

/*
 * Hero slides 3 and 5 mock-ups (moved out of HeroSlider in Step 5E so they load on demand).
 * Same drawing as before: a laptop + phone website preview, and three marketing phone previews.
 */
import { LaptopFrame, PhoneFrame, Scaled } from "../services/showcase/Frames";
import { DESK, MOB, WEBSITE_DESIGNS } from "../services/showcase/WebsiteDesigns";
import { MARKETING_PREVIEWS, PREVIEW_H, PREVIEW_W } from "../services/showcase/MarketingShowcase";

export function WebsiteVisual() {
  const d = WEBSITE_DESIGNS[0];
  return (
    <div className="hero-float relative mx-auto w-full pb-[7%] pr-[13%]" aria-hidden="true">
      <div className="absolute inset-[10%] rounded-full bg-[#01C4FA]/25 blur-3xl" />
      <div className="relative">
        <LaptopFrame>
          <Scaled width={DESK.w} height={DESK.h}>{d.screens[0].render()}</Scaled>
        </LaptopFrame>
      </div>
      <div className="absolute bottom-0 right-0 w-[27%]">
        <PhoneFrame>
          <Scaled width={MOB.w} height={MOB.h}>{d.mobile()}</Scaled>
        </PhoneFrame>
      </div>
    </div>
  );
}

export function MarketingVisual() {
  const picks = [MARKETING_PREVIEWS[0], MARKETING_PREVIEWS[1], MARKETING_PREVIEWS[2]];
  return (
    <div className="relative h-full w-full" aria-hidden="true">
      <div className="absolute inset-[15%] rounded-full bg-[#01C4FA]/20 blur-3xl" />
      {picks.map((p, i) => (
        <div
          key={p.label}
          className={`hero-float absolute w-[34%] ${i === 0 ? "left-[4%] top-[14%] -rotate-6" : i === 1 ? "z-10 left-[33%] top-[2%]" : "right-[4%] top-[14%] rotate-6"}`}
          style={{ animationDelay: `${i * 0.7}s` }}
        >
          <PhoneFrame>
            <Scaled width={PREVIEW_W} height={PREVIEW_H}>{p.render()}</Scaled>
          </PhoneFrame>
        </div>
      ))}
    </div>
  );
}
