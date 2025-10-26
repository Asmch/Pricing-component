'use client';

import { useState, useEffect } from 'react';
import Slider from './Slider';
import Toggle from './Toggle';
import Image from 'next/image';

interface PricingTier {
  pageviews: string;
  monthlyCost: number;
}

const pricingTiers: PricingTier[] = [
  { pageviews: '10K', monthlyCost: 8 },
  { pageviews: '50K', monthlyCost: 12 },
  { pageviews: '100K', monthlyCost: 16 },
  { pageviews: '500K', monthlyCost: 24 },
  { pageviews: '1M', monthlyCost: 36 }
];

export default function PricingComponent() {
  const [sliderValue, setSliderValue] = useState<number>(2); // Default to middle option (100K)
  const [isYearly, setIsYearly] = useState<boolean>(false);
  const [currentTier, setCurrentTier] = useState<PricingTier>(pricingTiers[2]);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  useEffect(() => {
    setCurrentTier(pricingTiers[sliderValue]);
  }, [sliderValue]);

  const handleSliderChange = (value: number) => {
    setSliderValue(value);
  };

  const handleBillingToggle = () => {
    setIsYearly(!isYearly);
  };

  const handleDarkModeToggle = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const calculatePrice = () => {
    const basePrice = currentTier.monthlyCost;
    return isYearly ? basePrice * 0.75 : basePrice;
  };

  return (
    <div 
      className={`min-h-screen flex flex-col items-center justify-center p-4 transition-colors ${
        isDarkMode ? 'bg-black text-white' : 'bg-[#F6F8FA] text-[#293356]'
      }`}
    >
      <div className="absolute top-4 right-4">
        <Toggle 
          isToggled={isDarkMode}
          onToggle={handleDarkModeToggle}
          label="Dark Mode"
        />
      </div>
      
      <header className="text-center mb-12 relative pt-8">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10">
          <Image 
            src="/pattern-circles.svg" 
            alt="Pattern Circles" 
            width={146} 
            height={145}
            priority
          />
        </div>
        <h1 className={`text-2xl md:text-3xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-[#293356]'}`}>
          Simple, traffic-based pricing
        </h1>
        <p className={`${isDarkMode ? 'text-gray-300' : 'text-gray-500'} text-sm md:text-base px-4`}>
          Sign-up for our 30-day trial. No credit card required.
        </p>
      </header>

      <main className={`w-full max-w-xl rounded-lg shadow-xl overflow-hidden ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="p-6 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div className={`text-center md:text-left mb-6 md:mb-0 ${isDarkMode ? 'text-gray-300' : 'text-gray-500'} uppercase font-bold tracking-wider text-sm`}>
              {currentTier.pageviews} Pageviews
            </div>
            <div className="text-center md:text-right">
              <span className={`text-4xl font-bold ${isDarkMode ? 'text-white' : 'text-[#293356]'}`}>
                ${calculatePrice().toFixed(2)}
              </span>
              <span className={`ml-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>
                / month
              </span>
            </div>
          </div>

          <div className="my-10">
            <Slider 
              min={0} 
              max={4} 
              value={sliderValue} 
              onChange={handleSliderChange}
              isDarkMode={isDarkMode}
            />
          </div>

          <div className="flex items-center justify-center my-8">
            <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>Monthly Billing</span>
            <div className="mx-4">
              <Toggle 
                isToggled={isYearly}
                onToggle={handleBillingToggle}
              />
            </div>
            <div className="flex items-center">
              <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>Yearly Billing</span>
              <span className="ml-2 text-xs bg-[#feece7] text-[#ff8c66] px-2 py-0.5 rounded-full">
                -25%
              </span>
            </div>
          </div>

          <hr className={`my-8 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}`} />

          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <ul className="mb-8 md:mb-0">
              <li className={`flex items-center mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-500'} text-sm`}>
                <svg className="w-4 h-4 mr-3 text-[#10d5c2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Unlimited websites
              </li>
              <li className={`flex items-center mb-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-500'} text-sm`}>
                <svg className="w-4 h-4 mr-3 text-[#10d5c2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                100% data ownership
              </li>
              <li className={`flex items-center ${isDarkMode ? 'text-gray-300' : 'text-gray-500'} text-sm`}>
                <svg className="w-4 h-4 mr-3 text-[#10d5c2]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Email reports
              </li>
            </ul>
            <button 
              className="bg-[#293356] hover:bg-[#10d5c2] text-white font-bold py-3 px-6 rounded-full transition-colors"
            >
              Start my trial
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}