import React from 'react';
import { Link } from 'react-router-dom';

export const certificationProgram = 'https://www.ocfl.net/VendorServices/SmallBusinessVendors.aspx';
export const certificationSeal = '/images/credentials/orange-county-sbe-seal.png';

export default function SBECertification() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-10" aria-labelledby="sbe-heading">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
        <Link to="/OrangeCountySBE/" className="shrink-0 bg-white p-3 rounded-lg">
          <img src={certificationSeal} alt="Orange County Florida Small Business Enterprise (SBE) certified seal" width="3334" height="3410" loading="lazy" className="w-40 sm:w-48 h-auto" />
        </Link>
        <div className="max-w-3xl">
          <h2 id="sbe-heading" className="text-2xl font-bold text-slate-900 mb-3">Orange County Certified Small Business Enterprise (SBE)</h2>
          <p className="text-slate-600 mb-4">J&amp;N StructureWorks, LLC is certified by the Orange County, Florida Business Development Division. We welcome construction bid invitations and teaming opportunities from prime contractors, procurement teams and property owners.</p>
          <Link to="/OrangeCountySBE/" className="font-semibold text-orange-700 hover:underline">SBE certification and construction capabilities</Link>
        </div>
      </div>
    </section>
  );
}
