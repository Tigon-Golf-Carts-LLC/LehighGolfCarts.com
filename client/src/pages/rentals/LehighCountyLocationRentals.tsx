import { Helmet } from "react-helmet-async";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Clock, Star, Calendar, DollarSign, Truck } from "lucide-react";
import AllSchemas from "@/components/schema/AllSchemas";
import { LEHIGH_COUNTY_MUNICIPALITIES, type Municipality } from "@/data/lehighCountyMunicipalities";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

// Location-specific data for Lehigh County municipalities
const MUNICIPALITY_DATA: Record<string, {
  zipCodes: string[];
  description: string;
  popularUses: string[];
  localFeatures: string[];
  coordinates: string;
}> = {
  'Allentown': {
    zipCodes: ["18101", "18102", "18103", "18104", "18105", "18106", "18109"],
    description: "As Lehigh County's largest city, Allentown offers numerous opportunities for golf cart rentals. From navigating large residential complexes to accessing multiple golf courses and recreational facilities throughout the city.",
    popularUses: ["Golf Course Transportation", "Large Property Navigation", "Event Transportation", "Campus Mobility", "Facility Management", "Tourist Transportation"],
    localFeatures: ["PPL Center Events", "Allentown Fair", "Cedar Creek Park", "Rose Garden", "Dorney Park Area", "Downtown District"],
    coordinates: "40.6084,-75.4902"
  },
  'Bethlehem': {
    zipCodes: ["18015", "18017", "18018", "18020"],
    description: "Historic Bethlehem combines old-world charm with modern amenities, making golf cart rentals perfect for exploring the historic district, accessing Lehigh University campus, and navigating the Steel Stacks area.",
    popularUses: ["Historic District Tours", "University Campus", "Steel Stacks Events", "Musikfest Transportation", "Hotel Transportation", "Wedding Venues"],
    localFeatures: ["Historic Bethlehem", "Lehigh University", "Steel Stacks", "Christmas City", "Moravian College", "Sand Island Park"],
    coordinates: "40.6259,-75.3704"
  },
  'Emmaus': {
    zipCodes: ["18049"],
    description: "Charming Emmaus Borough is perfect for golf cart transportation with its walkable downtown, community events, and beautiful residential neighborhoods throughout this historic community.",
    popularUses: ["Downtown Shopping", "Community Events", "Neighborhood Transportation", "Park Access", "Senior Transportation", "Local Business Visits"],
    localFeatures: ["Downtown Emmaus", "Emmaus Community Park", "Historic Downtown", "Local Shopping", "Community Events", "East Penn Trail"],
    coordinates: "40.5376,-75.4996"
  },
  'Macungie': {
    zipCodes: ["18062"],
    description: "Historic Macungie Borough offers golf cart rental opportunities for exploring the quaint downtown area, accessing community parks, and navigating residential neighborhoods in this charming community.",
    popularUses: ["Historic Downtown", "Community Parks", "Residential Transportation", "Local Events", "Shopping Trips", "Senior Mobility"],
    localFeatures: ["Historic Macungie", "Macungie Memorial Park", "Das Awkscht Fescht", "Downtown Shopping", "Antique Shops", "Community Center"],
    coordinates: "40.5148,-75.5527"
  },
  'Catasauqua': {
    zipCodes: ["18032"],
    description: "Historic Catasauqua's compact layout makes it ideal for golf cart transportation. Perfect for exploring the historic downtown area, accessing the Lehigh River Trail, and navigating residential neighborhoods.",
    popularUses: ["Historic District Tours", "River Trail Access", "Downtown Shopping", "Residential Transportation", "Senior Mobility", "Event Access"],
    localFeatures: ["Historic District", "Lehigh River Trail", "Catasauqua Park", "Bridge Street", "Canal Museum Area", "Historic Architecture"],
    coordinates: "40.6551,-75.4657"
  },
  'Coopersburg': {
    zipCodes: ["18036"],
    description: "Coopersburg's small-town charm and community-focused events create perfect opportunities for golf cart rentals. Great for local transportation and community event participation.",
    popularUses: ["Community Events", "Local Transportation", "Park Access", "Small Town Tours", "Senior Transportation", "Local Business Access"],
    localFeatures: ["Memorial Park", "Community Events", "Historic Center", "Local Parks", "Residential Areas", "Main Street"],
    coordinates: "40.5126,-75.3896"
  },
  'Fountain Hill': {
    zipCodes: ["18015"],
    description: "Fountain Hill Borough's residential community benefits from golf cart rentals for neighborhood transportation, community events, and easy access to nearby Bethlehem attractions.",
    popularUses: ["Neighborhood Transportation", "Community Events", "Park Access", "Senior Transportation", "Local Errands", "Bethlehem Access"],
    localFeatures: ["Stanley Avenue", "Fountain Hill Park", "Residential Neighborhoods", "Community Center", "Local Shopping", "Historic Area"],
    coordinates: "40.6148,-75.3793"
  },
  'Alburtis': {
    zipCodes: ["18011"],
    description: "Golf cart rentals in Alburtis are perfect for navigating this charming borough's residential neighborhoods, local parks, and community events. Our reliable electric golf carts provide convenient transportation for residents and visitors alike.",
    popularUses: ["Neighborhood Transportation", "Park Access", "Community Events", "Senior Transportation", "Local Errands", "Property Maintenance"],
    localFeatures: ["Lock Ridge Park", "Alburtis Lockhouse", "Community Park", "Residential Areas", "Historic Sites", "Local Trails"],
    coordinates: "40.5115,-75.6013"
  },
  'Slatington': {
    zipCodes: ["18080"],
    description: "Slatington Borough offers golf cart rental opportunities for exploring the historic slate quarry area, navigating residential neighborhoods, and accessing local parks and recreational facilities.",
    popularUses: ["Historic Area Tours", "Residential Transportation", "Park Access", "Community Events", "Senior Mobility", "Local Business Visits"],
    localFeatures: ["Historic Slate Industry", "Slatington Area Park", "Main Street", "Community Center", "Local History", "Residential Areas"],
    coordinates: "40.7501,-75.6096"
  },
  'Coplay': {
    zipCodes: ["18037"],
    description: "Coplay Borough's compact community layout makes golf cart rentals ideal for residential transportation, community events, and easy access to local amenities and nearby Lehigh River activities.",
    popularUses: ["Residential Transportation", "Community Events", "Park Access", "Senior Transportation", "Local Shopping", "River Access"],
    localFeatures: ["Coplay Community Park", "Lehigh River Access", "Historic Borough", "Residential Neighborhoods", "Local Events", "Community Center"],
    coordinates: "40.6718,-75.4963"
  }
};

// Generic rental page component for Lehigh County municipalities
const LehighCountyLocationRentalPage = ({ 
  municipality
}: {
  municipality: Municipality;
}) => {
  const locationData = MUNICIPALITY_DATA[municipality.name] || {
    zipCodes: ["18000"],
    description: `Golf cart rentals in ${municipality.name} ${municipality.type} provide convenient transportation for residents and visitors exploring this wonderful Lehigh County community.`,
    popularUses: ["Neighborhood Transportation", "Community Events", "Park Access", "Senior Transportation", "Local Errands", "Property Maintenance"],
    localFeatures: ["Community Parks", "Residential Areas", "Local Events", "Shopping Areas", "Historic Sites", "Recreational Facilities"],
    coordinates: "40.6023,-75.4714"
  };

  const pageTitle = `${municipality.name} Golf Cart Rentals | Lehigh County Golf Carts`;
  const metaDescription = `Golf cart rentals in ${municipality.name} ${municipality.type}, PA. Daily, weekly, monthly rates. Free delivery in Lehigh County. EVOLUTION & DENAGO electric golf carts available.`;

  // 4-Seater Golf Cart Rental Plans
  const fourSeaterPlans = [
    {
      duration: "Daily Rental",
      price: "$245",
      description: "When you just need one day.",
      renewsAt: "Renews at $245/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: null
    },
    {
      duration: "3 Day Rental",
      price: "$685",
      description: "When you need a few days",
      renewsAt: "Renews at $228.34/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 6.8%"
    },
    {
      duration: "Weekly Rental",
      price: "$1,050",
      description: "When you need a week of fun.",
      renewsAt: "Renews at $150/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 38.7%"
    },
    {
      duration: "Monthly Rental",
      price: "$2,800",
      description: "When you need a month to explore.",
      renewsAt: "Renews at $94/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 61.9%"
    }
  ];

  // 6-Seater Golf Cart Rental Plans
  const sixSeaterPlans = [
    {
      duration: "Daily Rental",
      price: "$295",
      description: "When you just need one day.",
      renewsAt: "Renews at $295/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: null
    },
    {
      duration: "3 Day Rental",
      price: "$735",
      description: "When you need a few days",
      renewsAt: "Renews at $245/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 16.9%"
    },
    {
      duration: "Weekly Rental",
      price: "$1,400",
      description: "When you need a week of fun.",
      renewsAt: "Renews at $200/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 32.2%"
    },
    {
      duration: "Monthly Rental",
      price: "$3,500",
      description: "When you need a month to explore.",
      renewsAt: "Renews at $116.67/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 60.4%"
    }
  ];

  // Utility Golf Cart Rental Plans
  const utilityPlans = [
    {
      duration: "Daily Rental",
      price: "$245",
      description: "When you just need one day.",
      renewsAt: "Renews at $245/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: null
    },
    {
      duration: "3 Day Rental",
      price: "$685",
      description: "When you need a few days",
      renewsAt: "Renews at $228.34/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 6.8%"
    },
    {
      duration: "Weekly Rental",
      price: "$1,050",
      description: "When you need a week of fun.",
      renewsAt: "Renews at $150/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 38.7%"
    },
    {
      duration: "Monthly Rental",
      price: "$2,800",
      description: "When you need a month to explore.",
      renewsAt: "Renews at $94/daily term",
      deliveryFee: "Delivery Fee $6/mile term",
      badge: "RECOMMENDED",
      savings: "SAVE 61.9%"
    }
  ];

  const rentalFeatures = [
    "Street legal with seat belts",
    "Fully charged and ready to go",
    "24/7 customer support",
    "Flexible pickup and return",
    "Insurance coverage included",
    "No hidden fees"
  ];

  return (
    <>
      <SEOHead 
        title={pageTitle}
        description={metaDescription}
        keywords={`${municipality.name} golf cart rental, Lehigh County golf cart rental, ${municipality.name} PA golf cart, daily golf cart rental, weekly golf cart rental, monthly golf cart rental, ${municipality.type} golf cart rental`}
        canonicalUrl={`https://lehighgolfcarts.com/rentals/${municipality.name.toLowerCase()}`}
        townName={municipality.name}
        ogImage="https://lehighgolfcarts.com/attached_assets/Lehigh County Golf Carts_1753721745051.png"
        ogType="website"
      />

      <AllSchemas 
        pageType="services"
        pageData={{
          title: pageTitle,
          description: metaDescription,
          url: `https://lehighgolfcarts.com/rentals/${municipality.name.toLowerCase()}`,
          serviceName: "Golf Cart Rentals",
          serviceDescription: `Professional golf cart rental services in ${municipality.name} ${municipality.type}, Lehigh County, Pennsylvania`,
          serviceOffers: fourSeaterPlans.map(plan => ({
            name: plan.duration,
            price: plan.price,
            description: plan.description
          }))
        }}
      />

      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Hero Section */}
        <section 
        className="relative py-20 px-4 text-center text-white bg-cover bg-center bg-no-repeat"
        style={getHeroBackgroundStyle(municipality.url)}
      >
          <div className="container mx-auto max-w-6xl">
            <div className="inline-flex items-center gap-2 mb-4 text-blue-200">
              <MapPin className="h-5 w-5" />
              <span className="text-sm font-medium">Serving {municipality.name} {municipality.type}, Pennsylvania</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {municipality.name} Golf Cart
              <span className="block text-orange-400">Rentals</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Premium EVOLUTION & DENAGO electric golf cart rentals for {municipality.name} residents and visitors. 
              Daily, weekly, and monthly rental options with free delivery.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/contact">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg font-semibold">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Rental
                </Button>
              </Link>
              <Link to="/inventory">
                <Button variant="outline" size="lg" className="border-white bg-white text-blue-900 hover:bg-gray-100 hover:text-blue-800 px-8 py-3 text-lg font-semibold">
                  <Star className="mr-2 h-5 w-5" />
                  View Fleet
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* 4-Seater Golf Cart Rental Plans */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                4 Seater Golf Cart Rental Plans
              </h2>
              <p className="text-xl text-gray-600">
                Choose the perfect rental duration for your needs
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {fourSeaterPlans.map((plan, index) => (
                <Card key={index} className="relative overflow-hidden transition-all duration-300 hover:shadow-xl">
                  {plan.badge && (
                    <div className="absolute top-0 right-0 bg-orange-500 text-white px-3 py-1 text-sm font-bold">
                      {plan.badge}
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-xl font-bold text-blue-900">{plan.duration}</CardTitle>
                    <CardDescription className="text-gray-600 text-sm">{plan.description}</CardDescription>
                    <div className="mt-4">
                      <div className="text-3xl font-bold text-orange-500 mb-2">{plan.price}</div>
                      {plan.savings && (
                        <Badge variant="secondary" className="mb-2 bg-green-100 text-green-800">
                          {plan.savings}
                        </Badge>
                      )}
                      <div className="text-xs text-gray-500 space-y-1">
                        <div>{plan.renewsAt}</div>
                        <div>{plan.deliveryFee}</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Link to="/contact">
                      <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white text-sm">
                        RESERVE TODAY
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 6-Seater Golf Cart Rental Plans */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                6 Seater Golf Cart Rental Plans
              </h2>
              <p className="text-xl text-gray-600">
                Choose the perfect rental duration for your needs
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {sixSeaterPlans.map((plan, index) => (
                <Card key={index} className="relative overflow-hidden transition-all duration-300 hover:shadow-xl">
                  {plan.badge && (
                    <div className="absolute top-0 right-0 bg-orange-500 text-white px-3 py-1 text-sm font-bold">
                      {plan.badge}
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-xl font-bold text-blue-900">{plan.duration}</CardTitle>
                    <CardDescription className="text-gray-600 text-sm">{plan.description}</CardDescription>
                    <div className="mt-4">
                      <div className="text-3xl font-bold text-orange-500 mb-2">{plan.price}</div>
                      {plan.savings && (
                        <Badge variant="secondary" className="mb-2 bg-green-100 text-green-800">
                          {plan.savings}
                        </Badge>
                      )}
                      <div className="text-xs text-gray-500 space-y-1">
                        <div>{plan.renewsAt}</div>
                        <div>{plan.deliveryFee}</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Link to="/contact">
                      <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white text-sm">
                        RESERVE TODAY
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Utility Golf Cart Rental Plans */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">
                Utility Golf Cart Rental Plans
              </h2>
              <p className="text-xl text-gray-600">
                Choose the perfect rental duration for your needs
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {utilityPlans.map((plan, index) => (
                <Card key={index} className="relative overflow-hidden transition-all duration-300 hover:shadow-xl">
                  {plan.badge && (
                    <div className="absolute top-0 right-0 bg-orange-500 text-white px-3 py-1 text-sm font-bold">
                      {plan.badge}
                    </div>
                  )}
                  <CardHeader className="text-center pb-4">
                    <CardTitle className="text-xl font-bold text-blue-900">{plan.duration}</CardTitle>
                    <CardDescription className="text-gray-600 text-sm">{plan.description}</CardDescription>
                    <div className="mt-4">
                      <div className="text-3xl font-bold text-orange-500 mb-2">{plan.price}</div>
                      {plan.savings && (
                        <Badge variant="secondary" className="mb-2 bg-green-100 text-green-800">
                          {plan.savings}
                        </Badge>
                      )}
                      <div className="text-xs text-gray-500 space-y-1">
                        <div>{plan.renewsAt}</div>
                        <div>{plan.deliveryFee}</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Link to="/contact">
                      <Button className="w-full bg-blue-900 hover:bg-blue-800 text-white text-sm">
                        RESERVE TODAY
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Local Features */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-blue-900 mb-6">
                  Perfect for {municipality.name} Adventures
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  {locationData.description}
                </p>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  {locationData.popularUses.map((use, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                      <span className="text-sm font-medium">{use}</span>
                    </div>
                  ))}
                </div>
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-3">Local Attractions & Features</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {locationData.localFeatures.map((feature, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Star className="h-4 w-4 text-orange-500" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Truck className="h-8 w-8 text-orange-500" />
                      <div>
                        <h3 className="font-semibold text-blue-900">Free Delivery</h3>
                        <p className="text-sm text-gray-600">Within {municipality.name} and surrounding areas</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Shield className="h-8 w-8 text-orange-500" />
                      <div>
                        <h3 className="font-semibold text-blue-900">Fully Insured</h3>
                        <p className="text-sm text-gray-600">Comprehensive coverage included</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-center gap-4 mb-4">
                      <Battery className="h-8 w-8 text-orange-500" />
                      <div>
                        <h3 className="font-semibold text-blue-900">Ready to Go</h3>
                        <p className="text-sm text-gray-600">Fully charged and maintained</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Our Golf Cart Rentals */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-6xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-blue-900 mb-4">
                Why Choose Our Golf Cart Rentals?
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {rentalFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-3 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Need Help Choosing */}
        <section className="py-16 px-4 bg-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold text-blue-900 mb-6">
              Need Help Choosing?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Our friendly team is here to help you select the perfect golf cart rental for your needs. 
              Whether it's for a special event, vacation, or business use, we have the right cart at the right price.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 text-lg font-semibold">
                Book Your Rental Today!
              </Button>
            </Link>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4 bg-blue-900 text-white">
          <div className="container mx-auto max-w-4xl text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Rent in {municipality.name}?
            </h2>
            <p className="text-xl mb-8 text-blue-100">
              Contact us today to check availability and book your golf cart rental.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              <div className="flex items-center gap-3">
                <Phone className="h-6 w-6 text-orange-400" />
                <div className="text-left">
                  <div className="font-semibold">1-844-844-6638</div>
                  <div className="text-sm text-blue-200">Call now for instant quote</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-6 w-6 text-orange-400" />
                <div className="text-left">
                  <div className="font-semibold">info@lehighgolfcarts.com</div>
                  <div className="text-sm text-blue-200">Email us your requirements</div>
                </div>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-orange-500 hover:bg-orange-600 px-8 py-3">
                  Book Online
                </Button>
              </Link>
              <Link to={municipality.url}>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3">
                  Learn About {municipality.name}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

// Individual municipality rental pages - All 25 Lehigh County Municipalities
export const AllentownRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Allentown')!} />
);

export const BethlehemRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Bethlehem')!} />
);

export const LowerMacungieRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Lower Macungie')!} />
);

export const SouthWhitehallRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'South Whitehall')!} />
);

export const UpperMacungieRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Upper Macungie')!} />
);

export const WhitehallTownshipRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Whitehall')!} />
);

export const SalisburyRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Salisbury')!} />
);

export const NorthWhitehallRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'North Whitehall')!} />
);

export const UpperSauconRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Upper Saucon')!} />
);

export const LowerMilfordRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Lower Milford')!} />
);

export const LynnRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Lynn')!} />
);

export const HeidelbergRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Heidelberg')!} />
);

export const WashingtonRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Washington')!} />
);

export const WeisenbergRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Weisenberg')!} />
);

export const LowhillRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Lowhill')!} />
);

export const EmmausRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Emmaus')!} />
);

export const MacungieRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Macungie')!} />
);

export const CatasauquaRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Catasauqua')!} />
);

export const CoopersburgRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Coopersburg')!} />
);

export const FountainHillRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Fountain Hill')!} />
);

export const AlburtisRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Alburtis')!} />
);

export const SlatingtonRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Slatington')!} />
);

export const CoplayRentalPage = () => (
  <LehighCountyLocationRentalPage municipality={LEHIGH_COUNTY_MUNICIPALITIES.find(m => m.name === 'Coplay')!} />
);

export default LehighCountyLocationRentalPage;