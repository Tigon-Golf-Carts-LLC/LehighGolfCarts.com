import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { MapPin, Phone, Mail, Clock, Battery, Wrench, Calendar, Star, CheckCircle, Shield, Truck, DollarSign } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import LocationSchema from "@/components/LocationSchema";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

interface LehighCountyTownPageProps {
  townName: string;
  townType: 'City' | 'Borough' | 'Township';
  slug: string;
}

function LehighCountyTownPage({ townName, townType, slug }: LehighCountyTownPageProps) {
  const fullLocationName = `${townName} ${townType}`;

  // SEO optimized titles and descriptions with search intent
  const pageTitle = `Golf Carts ${townName} PA - Premium Electric Cart Dealer`;
  const pageDescription = `Professional golf cart sales, service & rentals in ${townName}, PA with premium Denago & Evolution electric carts and expert service. Call 1-844-844-6638.`;
  const keywords = `golf carts ${townName} PA, electric golf carts ${townName}, golf cart dealer ${townName}, golf cart service ${townName}, Lehigh County golf carts, ${townName} golf cart rental`;

  // Local business information
  const businessHours = "Mon-Fri: 8:00 AM - 6:00 PM, Sat: 9:00 AM - 4:00 PM";
  const businessPhone = "1-844-844-6638";
  const businessEmail = "info@lehighgolfcarts.com";

  // Service area description
  const serviceDescription = `We proudly serve ${townName} and all surrounding Lehigh County communities with professional golf cart sales, service, and rental solutions.`;

  return (
    <div className="min-h-screen">
      <SEOHead 
        title={pageTitle}
        description={pageDescription}
        keywords={keywords}
        canonicalUrl={`https://lehighgolfcarts.com${slug}`}
        townName={townName}
        ogImage="https://lehighgolfcarts.com/attached_assets/a-photograph-of-a-bright-and-modern-golf_ygMA1CzxR2i0uIyVxAfxjQ_ZqW2atbRQBmR7FYMnoTMSA_1753729066546.png"
      />

      <LocationSchema 
        municipalityName={townName}
        municipalityType={townType as 'Borough' | 'Township'}
        pageType="location"
        latitude="40.6023"
        longitude="-75.4911"
      />

      {/* Hero Section with Local Focus */}
      <section 
        className="relative py-20 px-4 text-white bg-cover bg-center bg-no-repeat" 
        style={getHeroBackgroundStyle(slug)}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="bg-theme-orange text-white mb-4">
                Serving {townName}, PA
              </Badge>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Golf Carts {townName} PA - Premium Electric Cart Dealer
              </h1>
              <p className="text-xl mb-8 text-gray-100">
                Professional golf cart sales, service, and rentals in {townName}, Pennsylvania. 
                Premium Denago and Evolution electric golf carts with expert local service and free delivery.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/inventory">
                  <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                    View Inventory
                  </Button>
                </Link>
                <a href="tel:1-844-844-6638">
                  <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-blue-600">
                    Call 1-844-844-6638
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://lehighgolfcarts.com/attached_assets/D6-XT6-4wd-color-PORTIMAO-BLUE_1753135231312.png" 
                alt={`Golf Cart in ${townName} PA`}
                className="w-full h-auto max-w-lg mx-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Lehigh County Golf Carts for Your Town */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Why {townName} Residents Choose Lehigh County Golf Carts
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {serviceDescription} We understand the unique needs of {townName} customers.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-theme-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Free Local Delivery</h3>
              <p className="text-gray-600">
                Complimentary delivery and setup throughout {townName} and surrounding Lehigh County areas.
              </p>
            </div>

            <div className="text-center bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-theme-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Expert Service</h3>
              <p className="text-gray-600">
                Professional maintenance and repair services with certified technicians serving {townName}.
              </p>
            </div>

            <div className="text-center bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-theme-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Best Pricing</h3>
              <p className="text-gray-600">
                Competitive pricing with 0% financing options available for {townName} customers.
              </p>
            </div>

            <div className="text-center bg-white p-6 rounded-lg shadow-sm">
              <div className="bg-theme-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900">Full Warranty</h3>
              <p className="text-gray-600">
                Comprehensive warranty coverage with local support for all {townName} customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Local Golf Cart Services */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-900">
                Complete Golf Cart Services in {townName}
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                From sales to service, we provide comprehensive golf cart solutions for {townName} residents and businesses.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">New Golf Cart Sales</h3>
                    <p className="text-gray-600">Premium Denago and Evolution electric golf carts with full warranties</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Professional Service & Repair</h3>
                    <p className="text-gray-600">Expert maintenance and repair services by certified technicians</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Golf Cart Rentals</h3>
                    <p className="text-gray-600">Daily, weekly, and monthly rental options for temporary needs</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Parts & Accessories</h3>
                    <p className="text-gray-600">Genuine parts and custom accessories for all golf cart brands</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <iframe 
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d97175.20062851234!2d-75.4911!3d40.6023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c43e8b1f6c1e5d%3A0x5b2e6f7b5b5e7b5b!2s${encodeURIComponent(townName)}%2C%20PA%2C%20USA!5e0!3m2!1sen!2sus!4v1753472406041!5m2!1sen!2sus`}
                  className="w-full h-64 sm:h-72 md:h-80"
                  style={{border: 0}} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`${townName}, PA Golf Cart Service Area Map`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information for Local Customers */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">
              Contact Lehigh County Golf Carts - Serving {townName}
            </h2>
            <p className="text-xl text-gray-600">
              Ready to find your perfect golf cart? Contact us today for personalized service.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Phone className="w-8 h-8 text-theme-orange mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
              <a href="tel:1-844-844-6638" className="text-2xl font-bold text-theme-orange hover:underline">
                1-844-844-6638
              </a>
              <p className="text-sm text-gray-600 mt-2">{businessHours}</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Mail className="w-8 h-8 text-theme-orange mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
              <a href={`mailto:${businessEmail}`} className="text-theme-orange hover:underline">
                {businessEmail}
              </a>
              <p className="text-sm text-gray-600 mt-2">Quick response guaranteed</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <MapPin className="w-8 h-8 text-theme-orange mx-auto mb-3" />
              <h3 className="font-semibold text-gray-900 mb-2">Service Area</h3>
              <p className="text-gray-600">{townName} & All Lehigh County</p>
              <p className="text-sm text-gray-600 mt-2">Free delivery available</p>
            </div>
          </div>

          <div className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/inventory">
                <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white">
                  View Our Inventory
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="text-gray-900 border-gray-900 hover:bg-gray-900 hover:text-white">
                  Get a Quote
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// Generate all Lehigh County town pages
export function AlburtisPage() {
  return <LehighCountyTownPage townName="Alburtis" townType="Borough" slug="/alburtis-borough-golf-carts" />;
}

export function AllentownPage() {
  return <LehighCountyTownPage townName="Allentown" townType="City" slug="/allentown-city-golf-carts" />;
}

export function BreinigsvillePage() {
  return <LehighCountyTownPage townName="Breinigsville" townType="Borough" slug="/breinigsville-area-golf-carts" />;
}

export function CatasauquaPage() {
  return <LehighCountyTownPage townName="Catasauqua" townType="Borough" slug="/catasauqua-borough-golf-carts" />;
}

export function CenterValleyPage() {
  return <LehighCountyTownPage townName="Center Valley" townType="Borough" slug="/center-valley-area-golf-carts" />;
}

export function CoopersburgPage() {
  return <LehighCountyTownPage townName="Coopersburg" townType="Borough" slug="/coopersburg-borough-golf-carts" />;
}

export function CoplayPage() {
  return <LehighCountyTownPage townName="Coplay" townType="Borough" slug="/coplay-borough-golf-carts" />;
}

export function EastTexasPage() {
  return <LehighCountyTownPage townName="East Texas" townType="Borough" slug="/east-texas-area-golf-carts" />;
}

export function EmmausPage() {
  return <LehighCountyTownPage townName="Emmaus" townType="Borough" slug="/emmaus-borough-golf-carts" />;
}

export function FogelsvillePage() {
  return <LehighCountyTownPage townName="Fogelsville" townType="Borough" slug="/fogelsville-area-golf-carts" />;
}

export function GermansvillePage() {
  return <LehighCountyTownPage townName="Germansville" townType="Borough" slug="/germansville-area-golf-carts" />;
}

export function LaurysStationPage() {
  return <LehighCountyTownPage townName="Laurys Station" townType="Borough" slug="/laurys-station-area-golf-carts" />;
}

export function LimeportPage() {
  return <LehighCountyTownPage townName="Limeport" townType="Borough" slug="/limeport-area-golf-carts" />;
}

export function MacungiePage() {
  return <LehighCountyTownPage townName="Macungie" townType="Borough" slug="/macungie-borough-golf-carts" />;
}

export function NeffsPage() {
  return <LehighCountyTownPage townName="Neffs" townType="Borough" slug="/neffs-area-golf-carts" />;
}

export function NewTripoliPage() {
  return <LehighCountyTownPage townName="New Tripoli" townType="Borough" slug="/new-tripoli-area-golf-carts" />;
}

export function OldZionsvillePage() {
  return <LehighCountyTownPage townName="Old Zionsville" townType="Borough" slug="/old-zionsville-area-golf-carts" />;
}

export function OrefieldPage() {
  return <LehighCountyTownPage townName="Orefield" townType="Borough" slug="/orefield-area-golf-carts" />;
}

export function SchnecksvillePage() {
  return <LehighCountyTownPage townName="Schnecksville" townType="Borough" slug="/schnecksville-area-golf-carts" />;
}

export function SlatedalePage() {
  return <LehighCountyTownPage townName="Slatedale" townType="Borough" slug="/slatedale-area-golf-carts" />;
}

export function SlatingtonPage() {
  return <LehighCountyTownPage townName="Slatington" townType="Borough" slug="/slatington-borough-golf-carts" />;
}

export function TrexlertownPage() {
  return <LehighCountyTownPage townName="Trexlertown" townType="Borough" slug="/trexlertown-area-golf-carts" />;
}

export function WhitehallPage() {
  return <LehighCountyTownPage townName="Whitehall" townType="Township" slug="/whitehall-township-golf-carts" />;
}

export function ZionsvillePage() {
  return <LehighCountyTownPage townName="Zionsville" townType="Borough" slug="/zionsville-borough-golf-carts" />;
}

