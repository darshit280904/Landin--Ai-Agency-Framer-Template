// components/FeatureGrid.tsx
import React from 'react';
// FIX: Renamed the import to avoid the conflict with any local declaration of FeatureCard
import BentoItemCard from './BentoItem'; 
import { ChevronRight } from 'lucide-react'; 


// --- Visual Components (unchanged from the last response) ---
const NextButtonVisual: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center p-4">
    <div className="absolute inset-0 bg-linear-to-br from-blue-900 to-blue-600 opacity-30 blur-3xl z-0"></div>
    <div className="relative z-10 w-full max-w-[80%] aspect-4/1 bg-blue-700/80 backdrop-blur-sm rounded-full flex items-center justify-end pr-4 shadow-2xl border border-blue-500/50 overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-r from-blue-800 to-blue-600 opacity-90 rounded-full"></div>
      <span className="text-white text-5xl font-bold mr-6 relative z-10 drop-shadow-lg">Next</span>
      <div className="absolute left-4 w-1/4 h-[80%] bg-blue-500 rounded-full flex items-center justify-center shadow-inner border border-white/20">
        <ChevronRight className="w-12 h-12 text-white" />
      </div>
    </div>
  </div>
);

const AppStoreVisual: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="absolute inset-0 bg-linear-to-br from-blue-900 to-black opacity-40 blur-3xl"></div>
    <div className="relative z-10 flex space-x-6">
      <div className="w-20 h-20 bg-gray-800 rounded-2xl border-2 border-gray-600 flex items-center justify-center shadow-lg">
        <div className="w-10 h-10 bg-white rounded-full"></div>
      </div>
      <div className="w-20 h-20 bg-gray-800 rounded-2xl border-2 border-gray-600 flex items-center justify-center shadow-lg">
        <div className="w-10 h-10 bg-linear-to-br from-blue-500 to-purple-500 rounded-lg"></div>
      </div>
    </div>
    <div className="text-4xl font-light absolute bottom-4 right-6 text-white/50 drop-shadow-md">App Store</div>
  </div>
);

const HundredKVisual: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-repeat opacity-5"></div>
    <div className="text-8xl font-extrabold text-white opacity-90 drop-shadow-lg z-10">100.000</div>
  </div>
);

const PublishVisual: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="relative z-10 w-[80%] h-24 bg-gray-900/70 backdrop-blur-md rounded-2xl flex items-center justify-between px-6 shadow-2xl border border-gray-700/50">
      <div className="flex space-x-3">
        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
          <div className="w-3 h-3 bg-white rounded-full"></div>
        </div>
        <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center">
          <div className="w-3 h-3 bg-white"></div>
        </div>
      </div>
      <div className="px-6 py-3 bg-blue-600 rounded-xl text-white font-semibold text-lg shadow-xl hover:bg-blue-700 transition-colors">
        Invite
      </div>
    </div>
  </div>
);

const ReferencesVisual: React.FC = () => (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-purple-600/40 blur-[150px] rounded-full z-0"></div>
      <div className="absolute bottom-0 right-0 w-2/3 h-2/3 bg-blue-500/30 blur-[100px] rounded-full z-0"></div>
      <div className="text-8xl font-black text-white opacity-90 drop-shadow-xl relative z-10">References</div>
      <div className="absolute top-1/4 left-1/4 w-20 h-20 bg-purple-700/50 rounded-full animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-blue-700/50 rounded-full animate-pulse-slow delay-200"></div>
  </div>
);


const FeatureGrid: React.FC = () => {
  return (
    <section className="bg-black py-16 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center">
      <div className="container mx-auto max-w-7xl">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr"
        >
          {/* Box 1: Top-Left Large Main Box (spans 2 columns, 2 rows) */}
          <BentoItemCard // <<< Renamed component here
            title="Submit Unlimited Requests"
            description="Enjoy the freedom to submit unlimited requests without any restrictions. Whether you need design tweaks, we're here to assist you at every step."
            imageAlt="Next button visual"
            ctaButton={true}
            linkText="What is Landin?"
            linkHref="#"
            className="lg:col-span-2 lg:row-span-2"
          >
            <NextButtonVisual />
          </BentoItemCard>

          {/* Box 2: Top-Right Small Box (spans 1 column) */}
          <BentoItemCard // <<< Renamed component here
            title="Requests & Revisions"
            description="Our process includes multiple rounds of requests and revisions, ensuring that your feedback is incorporated and that the final product meets your expectations."
            imageAlt="App Store icons"
            isNew={true}
            className="lg:col-span-1"
          >
            <AppStoreVisual />
          </BentoItemCard>

          {/* Box 3: Bottom-Left Small Box (under the main box, takes 1 of its 'slots') */}
          <BentoItemCard // <<< Renamed component here
            title="Quick Turnaround"
            description="We prioritize efficiency without compromising quality."
            imageAlt="100.000 number visual"
            isNew={true}
            className="lg:col-span-1"
          >
            <HundredKVisual />
          </BentoItemCard>

          {/* Box 4: Bottom-Right Small Box (next to Quick Turnaround) */}
          <BentoItemCard // <<< Renamed component here
            title="Publish in Seconds"
            description="Publish your site in seconds with our streamlined process."
            imageAlt="Invite button visual"
            className="lg:col-span-1"
          >
            <PublishVisual />
          </BentoItemCard>

          {/* Box 5: Bottom-Right Large Box (spans 2 columns) */}
          <BentoItemCard // <<< Renamed component here
            title="Worry-Free Pricing"
            description="Whether you're just starting or scaling up, our flexible pricing plans are designed to fit your needs and budget, so you can get started without any financial stress."
            imageAlt="References text visual"
            isNew={true}
            className="lg:col-span-2"
          >
            <ReferencesVisual />
          </BentoItemCard>
        </div>
      </div>
    </section>
  );
};

export default FeatureGrid;