import React from "react";
import { CheckCircle2, Clock, MapPin, Star } from "lucide-react";

import { Button } from "../components/Button";
import { BeforeAfterSlider } from "../components/BeforeAfterSlider";
import { SectionHeading } from "../components/SectionHeading";

export function BeforeAfterSection() {
  // Cache-bust static images (browser/CDN) so updates to /public/*.png show immediately.
  const IMAGE_VERSION = "2026-01-14";

  return (
    <section className="py-20 lg:py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading subtitle="Transformation">
              Moss & Algae → Clean Finish
            </SectionHeading>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              This property had heavy algae staining and organic growth across the exterior boards.
              We carried out a careful clean to remove moss/algae build-up and restore a crisp,
              uniform finish—without harsh abrasion.
            </p>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-slate-700 font-medium">
                  Moss & algae removal from exterior cladding
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-slate-700 font-medium">
                  Low‑pressure rinse for a consistent finish
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span className="text-slate-700 font-medium">
                  Tidy edges and a clean, refreshed look
                </span>
              </li>
            </ul>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Location</p>
                  <p className="text-sm font-bold text-slate-900">Medstead, Hampshire</p>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-slate-200 px-4 py-3 shadow-sm flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-50 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">Turnaround</p>
                  <p className="text-sm font-bold text-slate-900">Same day</p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button as="a" href="#contact">
                Get a Free Quote
              </Button>
              <Button variant="outline" as="a" href="tel:08001234567">
                Call 0800 123 4567
              </Button>
            </div>
          </div>

          <div className="relative">
            <BeforeAfterSlider
              beforeImage={`/before.png?v=${IMAGE_VERSION}`}
              afterImage={`/after.png?v=${IMAGE_VERSION}`}
              beforeAlt="Before moss and algae removal on exterior cladding"
              afterAlt="After moss and algae removal on exterior cladding"
            />
            <p className="text-center text-sm text-slate-500 mt-4 italic">
              Drag the slider to see the moss & algae removal
            </p>

            <div className="mt-6 bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-2 text-yellow-500">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-slate-500">Completed last week</span>
              </div>
              <p className="text-slate-700 leading-relaxed italic">
                “The difference is unreal. The algae staining was making the place look tired, and
                now it looks fresh again. Great communication, tidy work, and no mess left behind.”
              </p>
              <div className="flex items-center gap-3 mt-5">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold">
                  H
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm">Helen P.</p>
                  <p className="text-slate-500 text-xs">Medstead • Moss & algae removal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
