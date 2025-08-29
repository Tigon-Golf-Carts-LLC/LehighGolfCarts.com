import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Star, Calendar, Users, Award, Shield } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import AllSchemas from "@/components/schema/AllSchemas";
import { LEHIGH_COUNTY_MUNICIPALITIES, type Municipality } from "@/data/lehighCountyMunicipalities";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

interface LehighCountyMunicipalityPageProps {
  municipalitySlug: string;
}

export function LehighCountyMunicipalityPage({ municipalitySlug }: LehighCountyMunicipalityPageProps) {
  const municipality = LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.slug === municipalitySlug);
  
  if (!municipality) {
    return <div>Municipality not found</div>;
  }

  const pageTitle = `${municipality.name} ${municipality.type} Golf Carts | Lehigh County Golf Carts`;
  const metaDescription = `Golf cart sales, rentals & service in ${municipality.name} ${municipality.type}, Lehigh County, PA. EVOLUTION & DENAGO electric golf carts. Professional installation & maintenance.`;

  // Google Maps embed URL
  const mapsUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${municipality.name}, PA`;

  return (
    <div className="min-h-screen bg-gray-50">
      <SEOHead 
        title={pageTitle}
        description={metaDescription}
        keywords={`${municipality.name} golf carts, ${municipality.name} ${municipality.type} PA, Lehigh County golf cart sales, electric golf carts ${municipality.name}`}
        canonicalUrl={`https://lehighgolfcarts.com${municipality.url}`}
        ogImage="https://lehighgolfcarts.com/assets/lehigh-county-golf-carts-logo.png"
      />

      <AllSchemas 
        pageType="location"
        pageData={{
          title: pageTitle,
          description: metaDescription,
          url: `https://lehighgolfcarts.com${municipality.url}`,
          serviceName: "Golf Cart Sales & Service",
          serviceDescription: `Professional golf cart sales, rentals, and service in ${municipality.name} ${municipality.type}, Lehigh County, Pennsylvania`,
          serviceOffers: [
            { name: "Golf Cart Sales", price: "Starting at $4,995", description: "New and used golf cart sales" },
            { name: "Golf Cart Rentals", price: "Starting at $245/day", description: "Daily, weekly, and monthly rentals" },
            { name: "Service & Repair", price: "Varies", description: "Professional maintenance and repair services" }
          ]
        }}
      />

      {/* Hero Section */}
      <section 
        className="relative py-20 px-4 text-center text-white bg-cover bg-center bg-no-repeat"
        style={getHeroBackgroundStyle(municipality.url)}
      >
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="h-6 w-6 text-orange-500" />
            <span className="text-lg">Serving {municipality.name} {municipality.type}, Pennsylvania</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            {municipality.name} Golf Cart
            <span className="text-orange-500"> Sales & Service</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Premium EVOLUTION & DENAGO electric golf cart sales, rentals, and professional service 
            for {municipality.name} residents and businesses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/inventory">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg font-semibold">
                <Calendar className="mr-2 h-5 w-5" />
                View Inventory
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="border-white bg-white text-blue-900 hover:bg-gray-100 hover:text-blue-800 px-8 py-3 text-lg font-semibold">
                <Phone className="mr-2 h-5 w-5" />
                Get Quote
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
              Complete Golf Cart Services in {municipality.name}
            </h2>
            <p className="text-xl text-gray-600">
              Professional sales, rentals, and service for {municipality.name} {municipality.type}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Star className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <CardTitle className="text-xl text-blue-900">Golf Cart Sales</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  New and certified pre-owned EVOLUTION and DENAGO golf carts with full warranty coverage.
                </p>
                <Badge variant="secondary">37+ Models Available</Badge>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Calendar className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <CardTitle className="text-xl text-blue-900">Golf Cart Rentals</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Daily, weekly, and monthly rental options with free delivery to {municipality.name}.
                </p>
                <Badge variant="secondary">Free Delivery</Badge>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="w-12 h-12 text-orange-500 mx-auto mb-4" />
                <CardTitle className="text-xl text-blue-900">Service & Repair</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Professional maintenance, repairs, and parts service by certified technicians.
                </p>
                <Badge variant="secondary">Certified Technicians</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-6">
                Why Choose Lehigh County Golf Carts for {municipality.name}?
              </h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Local {municipality.name} Service</h3>
                    <p className="text-gray-600">Dedicated service team familiar with {municipality.name} {municipality.type} requirements</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Premium Brand Selection</h3>
                    <p className="text-gray-600">Authorized dealer for EVOLUTION and DENAGO electric golf carts</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Professional Installation</h3>
                    <p className="text-gray-600">Expert setup and delivery service throughout Lehigh County</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">Ongoing Support</h3>
                    <p className="text-gray-600">24/7 customer support and comprehensive warranty coverage</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <Phone className="h-8 w-8 text-orange-500" />
                    <div>
                      <CardTitle className="text-lg">Contact Information</CardTitle>
                      <p className="text-sm text-gray-600">Get in touch with our team</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span>484-944-6663</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-gray-500" />
                    <span>info@tigongolfcarts.com</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span>Mon-Fri: 9AM-6PM, Sat: 9AM-4PM</span>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center">
                <Link to={`/rentals/${municipality.name.toLowerCase().replace(/ /g, '-')}`}>
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white mr-4">
                    Rental Services
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline" className="text-blue-900 border-blue-900 hover:bg-blue-900 hover:text-white">
                    Contact Us Today
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-blue-900 mb-8">
            Find Us Near {municipality.name} {municipality.type}
          </h2>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <iframe
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d195601.87149496413!2d-75.6403!3d40.5701!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z${municipality.name}%2C%20PA!5e0!3m2!1sen!2sus!4v1234567890`}
              className="w-full h-64 sm:h-80 md:h-96"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${municipality.name} ${municipality.type} Golf Cart Service Area Map`}
            />
          </div>
          <p className="text-gray-600 mt-4">
            Proudly serving {municipality.name} {municipality.type} and surrounding areas in Lehigh County, Pennsylvania.
          </p>
        </div>
      </section>
    </div>
  );
}

// Generate individual pages for each municipality
export function BethlehemCityPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="bethlehem-city" />;
}

export function LowerMacungieTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="lower-macungie-township" />;
}

export function SouthWhitehallTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="south-whitehall-township" />;
}

export function UpperMacungieTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="upper-macungie-township" />;
}

export function SalisburyTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="salisbury-township" />;
}

export function NorthWhitehallTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="north-whitehall-township" />;
}

export function UpperSauconTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="upper-saucon-township" />;
}

export function LowerMilfordTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="lower-milford-township" />;
}

export function LynnTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="lynn-township" />;
}

export function HeidelbergTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="heidelberg-township" />;
}

export function WashingtonTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="washington-township" />;
}

export function WeisenbergTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="weisenberg-township" />;
}

export function LowhillTownshipPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="lowhill-township" />;
}

export function FountainHillBoroughPage() {
  return <LehighCountyMunicipalityPage municipalitySlug="fountain-hill-borough" />;
}