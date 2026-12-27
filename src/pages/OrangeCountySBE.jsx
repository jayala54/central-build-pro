import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/landing/Footer';
import SEOHead from '@/components/SEOHead';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedServices from '@/components/RelatedServices';
import { certificationProgram, certificationSeal } from '@/components/SBECertification';

const breadcrumbs = [{ label: 'Home', href: '/' }, { label: 'About', href: '/About/' }, { label: 'Orange County SBE' }];

export default function OrangeCountySBE() {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead title="Orange County SBE Certified Contractor | J&N StructureWorks" path="/OrangeCountySBE" description="Orange County, Florida SBE certified construction contractor. J&N StructureWorks welcomes commercial bids, subcontracting and teaming opportunities across Central Florida." breadcrumbs={breadcrumbs} image={`https://j-nsw.com${certificationSeal}`} imageAlt="Orange County Florida SBE certification seal" geoPlace="Orange County" />
      <Navbar alwaysSolid onContactClick={() => { window.location.href = '/Contact/'; }} />
      <main>
        <section className="bg-white pt-28 lg:pt-40 pb-12 border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <Breadcrumbs items={breadcrumbs} />
            <div className="grid md:grid-cols-[1fr_280px] gap-8 items-center mt-8">
              <div>
                <p className="font-semibold text-orange-700 mb-3">Business certifications</p>
                <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-5">Orange County SBE Certified Construction Contractor</h1>
                <p className="text-lg text-slate-600 mb-6">J&amp;N StructureWorks, LLC is a certified Small Business Enterprise (SBE) through the Orange County, Florida Business Development Division and a Florida Certified Building Contractor (CBC1269175).</p>
                <Link to="/Contact/" className="inline-flex bg-orange-600 hover:bg-orange-700 text-white rounded-md px-6 py-3 font-semibold">Send a Bid Invitation</Link>
              </div>
              <a href={certificationSeal} aria-label="View full-size Orange County SBE certification seal" className="block mx-auto max-w-[280px]">
                <img src={certificationSeal} width="3334" height="3410" alt="Orange County Florida Small Business Enterprise certified seal with verification QR code" className="w-full h-auto" />
              </a>
            </div>
          </div>
        </section>
        <section className="max-w-5xl mx-auto px-6 py-12 space-y-5 text-slate-700 leading-relaxed">
          <h2 className="text-3xl font-bold text-slate-900">SBE construction and teaming opportunities</h2>
          <p>We welcome inquiries from general contractors seeking an Orange County SBE construction partner, public procurement teams, developers and commercial property managers. Our capabilities include commercial renovations, tenant improvements, demolition, metal buildings and custom steel fabrication.</p>
          <p>For a bid review, send the solicitation number, project location, scope, drawings, specifications, bid deadline, schedule and any required certification, insurance or bonding documentation. We evaluate the opportunity against our capabilities, licensing and availability.</p>
          <RelatedServices services={[
            { label: 'Commercial Construction', href: '/Commercial/', description: 'Commercial construction and project coordination.' },
            { label: 'Commercial Renovations', href: '/CommercialRenovations/', description: 'Renovation and reconstruction of existing facilities.' },
            { label: 'Tenant Buildouts', href: '/CommercialBuildouts/', description: 'Interior improvements for business spaces.' },
            { label: 'Selective Demolition', href: '/SelectiveDemolition/', description: 'Controlled removal for renovation projects.' },
            { label: 'Metal Buildings', href: '/MetalBuildings/', description: 'Metal building construction and slab options.' },
            { label: 'Custom Steel Brackets', href: '/CustomSteelBrackets/', description: 'Fabrication from approved project documents.' },
          ]} />
          <h2 className="text-2xl font-bold text-slate-900">Verify our Orange County SBE certification</h2>
          <p>Visit the county's official Small Business Vendors page and open its certified SBE directory. Search for J&amp;N StructureWorks, LLC to confirm current status and certified classifications. Certification does not guarantee award eligibility or contract awards; individual solicitation requirements apply.</p>
          <a href={certificationProgram} className="inline-block font-semibold text-orange-700 underline">Orange County SBE program and certification directory</a>
          <h2 className="text-2xl font-bold text-slate-900">Request a construction quote</h2>
          <p>Contact us at <a className="font-semibold underline" href="tel:+13216954964">(321) 695-4964</a> or <Link className="font-semibold text-orange-700 underline" to="/Contact/">submit project documents and bid details</Link>.</p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
