import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { trackContactClick } from '@/utils/analytics';

export default function Footer() {
  return (
    <footer className="bg-slate-900 pt-8 md:pt-0 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-10 mb-12">
          <div className="-mt-2 md:mt-4">
            <div className="mb-5 md:mb-4">
              <img src="/logo.webp" alt="J&N StructureWorks, LLC." loading="lazy" className="h-14 md:h-28 w-auto brightness-0 invert" width="400" height="196" />
            </div>
            <p className="text-slate-400 mb-0">
              Residential and commercial general contractor serving Orlando and Central Florida.
            </p>
            <p className="text-amber-500 font-medium text-sm mt-1">License #CBC1269175</p>
            <Link to="/OrangeCountySBE/" className="inline-block text-amber-400 text-sm font-medium mt-2 hover:underline">Orange County SBE Certified</Link>
          </div>

          <div className="mt-0 md:mt-6">
            <p className="text-white font-semibold mb-4">Construction Services</p>
            <ul className="space-y-2 text-slate-400">
              <li><Link to="/CustomHomes/" className="hover:text-amber-400 transition-colors">Custom Homes</Link></li>
              <li><Link to="/WholeHomeRenovations/" className="hover:text-amber-400 transition-colors">Home Renovations</Link></li>
              <li><Link to="/KitchenRemodeling/" className="hover:text-amber-400 transition-colors">Kitchen Remodeling</Link></li>
              <li><Link to="/BathroomRemodeling/" className="hover:text-amber-400 transition-colors">Bathroom Remodeling</Link></li>
              <li><Link to="/FlooringInstallation/" className="hover:text-amber-400 transition-colors">Flooring Installation</Link></li>
              <li><Link to="/RoomAdditions/" className="hover:text-amber-400 transition-colors">Room Additions</Link></li>
              <li><Link to="/ADUConstruction/" className="hover:text-amber-400 transition-colors">ADUs & Guest Houses</Link></li>
              <li><Link to="/WaterDamageRehabilitation/" className="hover:text-amber-400 transition-colors">Water Damage Rehabilitation</Link></li>
              <li><Link to="/Commercial/" className="hover:text-amber-400 transition-colors">Commercial Contracting</Link></li>
              <li><Link to="/CommercialBuildouts/" className="hover:text-amber-400 transition-colors">Commercial Buildouts</Link></li>
              <li><Link to="/RetailRestaurantBuildouts/" className="hover:text-amber-400 transition-colors">Restaurant & Retail Buildouts</Link></li>
              <li><Link to="/OfficeProfessionalBuildouts/" className="hover:text-amber-400 transition-colors">Office Buildouts</Link></li>
              <li><Link to="/CommercialRenovations/" className="hover:text-amber-400 transition-colors">Commercial Renovations</Link></li>
              <li><Link to="/MetalBuildings/" className="hover:text-amber-400 transition-colors">Metal Buildings</Link></li>
              <li><Link to="/CustomSteelBrackets/" className="hover:text-amber-400 transition-colors">Custom Steel Brackets</Link></li>
              <li><Link to="/CustomSteelGates/" className="hover:text-amber-400 transition-colors">Custom Steel Gates</Link></li>
              <li><Link to="/CompleteDemolition/" className="hover:text-amber-400 transition-colors">Complete Demolition</Link></li>
              <li><Link to="/SelectiveDemolition/" className="hover:text-amber-400 transition-colors">Selective Demolition</Link></li>
            </ul>
          </div>

          <div className="mt-0 md:mt-6">
            <p className="text-white font-semibold mb-4">Service Areas</p>
            <ul className="space-y-2 text-slate-400">
              <li><Link to="/ServiceAreaOrlando/" className="hover:text-amber-400 transition-colors">Orlando</Link></li>
              <li><Link to="/ServiceAreaWinterPark/" className="hover:text-amber-400 transition-colors">Winter Park</Link></li>
              <li><Link to="/ServiceAreaLakeMary/" className="hover:text-amber-400 transition-colors">Lake Mary</Link></li>
              <li><Link to="/ServiceAreaKissimmee/" className="hover:text-amber-400 transition-colors">Kissimmee</Link></li>
              <li><Link to="/ServiceAreaSaintCloud/" className="hover:text-amber-400 transition-colors">Saint Cloud</Link></li>
              <li><Link to="/ServiceAreaWindermere/" className="hover:text-amber-400 transition-colors">Windermere</Link></li>
              <li><Link to="/ServiceAreaLakeNona/" className="hover:text-amber-400 transition-colors">Lake Nona</Link></li>
            </ul>
          </div>


          <div className="mt-0 md:mt-6">
            <p className="text-white font-semibold mb-4">Contact</p>
            <ul className="space-y-3">
              <li>
                <a href="tel:+13216954964" onClick={() => trackContactClick('phone', 'footer')} className="flex items-center gap-3 text-slate-400 hover:text-amber-400 transition-colors">
                  <Phone className="w-4 h-4 text-amber-500" />
                  (321) 695-4964
                </a>
              </li>
              <li>
                <a href="mailto:jnstructureworks@gmail.com" onClick={() => trackContactClick('email', 'footer')} className="flex items-center gap-3 text-slate-400 hover:text-amber-400 transition-colors">
                  <Mail className="w-4 h-4 text-amber-500" />
                  jnstructureworks@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <MapPin className="w-4 h-4 text-amber-500" />
                Orlando, FL
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-500 text-sm">
              © {new Date().getFullYear()} J&N StructureWorks, LLC. All rights reserved.
            </p>
            <div className="flex gap-6 text-slate-500 text-sm">
              <Link to="/Blog/" className="hover:text-amber-400 transition-colors">Blog</Link>
              <Link to="/PrivacyPolicy/" className="hover:text-amber-400 transition-colors">Privacy Policy</Link>
              <Link to="/TermsOfService/" className="hover:text-amber-400 transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
