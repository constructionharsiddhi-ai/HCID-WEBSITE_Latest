export interface CorePackage {
  id: string;
  title: string;
  category: string;
  description: string;
  keyServices: string[];
  priceEstimate: string;
  popularKeywords: string[];
  icon: string;
}

export interface LocalTestimonial {
  clientName: string;
  location: string;
  projectType: string;
  quote: string;
  ownerReply: string;
  rating: number;
}

export interface LocationInfo {
  slug: string;
  cityName: string;
  title: string;
  metaDescription: string;
  heroSubtitle: string;
  primaryKeywords: string[];
  neighborhoods: string[];
  constructionCostRange: string;
  keyServices: string[];
  localTestimonials: LocalTestimonial[];
  localFaqs: { question: string; answer: string }[];
  geoCoordinates: { latitude: number; longitude: number };
}

export const corePackages: CorePackage[] = [
  {
    id: 'turnkey-residential',
    title: 'Turnkey Residential Construction',
    category: 'Custom Home Builder',
    description: 'Complete A-to-Z custom home building, luxury villas, duplex homes, and heavy structural execution with guaranteed quality materials and transparent timelines.',
    keyServices: ['Custom Villa & Duplex Construction', 'Structural Concrete & Civil Work', 'Turnkey House Contracts (A-to-Z)', 'Foundation & Brickwork Execution'],
    priceEstimate: '₹1,400 - ₹1,850 / sq. ft.',
    popularKeywords: ['Top builders in Raipur', 'House construction cost in Bhilai', 'Best custom home builder Chhattisgarh'],
    icon: 'home'
  },
  {
    id: 'luxury-interior',
    title: 'Luxury Interior Design & Remodeling',
    category: 'Interior Designer',
    description: 'Bespoke residential & commercial interiors, modular kitchens, living room transformations, false ceilings, lighting design, and full renovation packages.',
    keyServices: ['Modular Kitchens & Wardrobes', 'Living Room & Bedroom Interiors', 'Turnkey Interior Renovations', '3D Visualizations & Lighting Design'],
    priceEstimate: '₹300 - ₹850 / sq. ft.',
    popularKeywords: ['Modern interior designer in Raipur', 'Living room interior work Bhilai', 'Modular kitchen design Durg'],
    icon: 'layout'
  },
  {
    id: 'commercial-steel',
    title: 'Commercial & Steel Buildings',
    category: 'Commercial Real Estate Developer',
    description: 'Pre-Engineered Steel Buildings (PEB), office space interiors, retail showrooms, shopping complexes, and industrial warehouse construction.',
    keyServices: ['PEB Steel Structures & Sheds', 'Retail Showrooms & Tech Offices', 'Hospitality & Boutique Hotels', 'Structural Steel Fabrication'],
    priceEstimate: '₹1,200 - ₹2,200 / sq. ft.',
    popularKeywords: ['Commercial contractors Raipur', 'Steel building construction Bhilai', 'Office interior contractors Durg'],
    icon: 'building'
  },
  {
    id: 'architectural-civil',
    title: 'Architectural & Civil Engineering',
    category: 'Architectural Designer & Civil Engineer',
    description: 'Vastu-compliant 2D/3D floor maps, structural engineering calculations, 3D elevation renderings, Nagar Nigam permissions, and land diversion consultancy.',
    keyServices: ['2D Floor Plans & 3D Elevations', 'Vastu Shastra Layout Design', 'Nagar Nigam & Town Planning Approval', 'Certified Property Valuation'],
    priceEstimate: '₹15 - ₹45 / sq. ft. (Design)',
    popularKeywords: ['House map designer in Bhilai', 'Civil engineering contractors near me', 'Vastu architectural planner Raipur'],
    icon: 'compass'
  }
];

export const locationData: Record<string, LocationInfo> = {
  'raipur': {
    slug: 'raipur',
    cityName: 'Raipur',
    title: 'Best Construction Company & Luxury Interior Designers in Raipur',
    metaDescription: 'Harsiddhi Construction & Interiors: Premier builders in VIP Road, Shankar Nagar & Civil Lines, Raipur. Turnkey villa construction, house map design, and modern interiors.',
    heroSubtitle: 'Top-Rated House Builders & Turnkey Interior Studio in VIP Road, Shankar Nagar, Civil Lines & Greater Raipur',
    primaryKeywords: ['Top builders in Raipur', 'Modern interior designer in Raipur', 'Luxury Villa Builders VIP Road Raipur', 'House construction cost in Raipur'],
    neighborhoods: ['VIP Road', 'Shankar Nagar', 'Civil Lines', 'Devendra Nagar', 'Pandri', 'Tatibandh', 'Kamal Vihar'],
    constructionCostRange: '₹1,450 - ₹1,900 per sq. ft.',
    keyServices: [
      'Custom Villa & Luxury Home Construction',
      'Turnkey Interior Design & Remodeling',
      'Vastu-Compliant 2D Floor Maps & 3D Elevations',
      'Nagar Nigam Raipur Building Permissions & Layout Approval',
      'Certified Bank Property Valuation & Estimation'
    ],
    localTestimonials: [
      {
        clientName: 'Rajesh Sharma',
        location: 'VIP Road, Raipur',
        projectType: 'Turnkey Luxury Villa',
        rating: 5,
        quote: 'Harsiddhi handled our home construction in Raipur with top-notch interior design work. The 3D elevation and quality of civil construction exceeded our expectations.',
        ownerReply: 'Thank you Rajesh Ji for trusting Harsiddhi Construction & Interiors for your luxury villa project in VIP Road, Raipur! We are proud to bring modern architecture to Chhattisgarh.'
      },
      {
        clientName: 'Priya Verma',
        location: 'Shankar Nagar, Raipur',
        projectType: 'Full Modular Interior',
        rating: 5,
        quote: 'Best modern interior designer in Raipur! They completed our living room and modular kitchen fit-out smoothly on budget.',
        ownerReply: 'Thank you Priya Ji! It was a pleasure designing your interior in Shankar Nagar, Raipur.'
      }
    ],
    localFaqs: [
      {
        question: 'What is the average house construction cost in Raipur per sq ft?',
        answer: 'House construction costs in Raipur range from ₹1,450 to ₹1,900 per sq. ft. depending on material specifications, structural engineering, and finishing grades.'
      },
      {
        question: 'Do you assist with Nagar Nigam Raipur building permission and layout approvals?',
        answer: 'Yes! Harsiddhi Construction provides complete legal consultancy for Nagar Nigam Raipur building layout approvals, structural engineer sign-offs, and land diversion paperwork.'
      }
    ],
    geoCoordinates: { latitude: 21.2514, longitude: 81.6296 }
  },
  'bhilai': {
    slug: 'bhilai',
    cityName: 'Bhilai',
    title: 'Top House Builders & Interior Design Studio in Bhilai',
    metaDescription: 'Leading building contractors & civil engineers in Bhilai. Experts in home construction cost in Bhilai, Civic Center interiors, Smriti Nagar, and Nehru Nagar house maps.',
    heroSubtitle: 'Leading Building Contractors, Civil Engineers & Interior Designers in Smriti Nagar, Civic Center, Nehru Nagar & Bhilai Steel City',
    primaryKeywords: ['House construction cost in Bhilai', 'Living room interior work Bhilai', 'House map designer in Bhilai', 'Civil engineering contractors near me'],
    neighborhoods: ['Smriti Nagar', 'Civic Center', 'Nehru Nagar', 'Junwani', 'Chauhan Colony', 'Sector 6', 'Supela'],
    constructionCostRange: '₹1,400 - ₹1,800 per sq. ft.',
    keyServices: [
      'Quality Residential House Construction in Bhilai',
      'Turnkey Interior Work in Civic Center & Smriti Nagar',
      'Vastu Architectural Floor Plans & 3D Front Elevations',
      'Soil Testing & Hydrogeological Water Boring Survey',
      'Bhilai Municipal Corporation Building Permits'
    ],
    localTestimonials: [
      {
        clientName: 'Amitabh Mukherjee',
        location: 'Smriti Nagar, Bhilai',
        projectType: 'Residential Construction & Interior',
        rating: 5,
        quote: 'Harsiddhi Construction is hands-down the best house builder in Bhilai. Their headquarters at Smriti Nagar made coordination effortless.',
        ownerReply: 'Thank you Amitabh Ji! Smriti Nagar Bhilai is our home ground, and we are delighted to build your dream residence.'
      },
      {
        clientName: 'Dr. Sunita Patel',
        location: 'Civic Center, Bhilai',
        projectType: 'Turnkey Clinic & Interior Remodel',
        rating: 5,
        quote: 'Delivered turnkey interior work in Civic Center Bhilai right on time. Highly recommended civil engineering team.',
        ownerReply: 'Thank you Dr. Patel! We take immense pride in crafting premium commercial and healthcare interiors in Bhilai.'
      }
    ],
    localFaqs: [
      {
        question: 'Where is Harsiddhi Construction office located in Bhilai?',
        answer: 'Our main Head Office is located at Shakuntala Complex, Above PNB, Smriti Nagar, Bhilai, Chhattisgarh 490020.'
      },
      {
        question: 'What is the current material-wise building rate in Bhilai for 2026?',
        answer: 'Standard grade construction starts around ₹1,400/sq.ft, while premium turnkey villa construction with modular interiors ranges between ₹1,650 and ₹1,800/sq.ft.'
      }
    ],
    geoCoordinates: { latitude: 21.2185, longitude: 81.3031 }
  },
  'durg': {
    slug: 'durg',
    cityName: 'Durg',
    title: 'Leading Architects, Civil Engineers & Builders in Durg',
    metaDescription: 'Trusted house map designers, civil contractors, and turnkey builders in Durg, Chhattisgarh. Get accurate cost estimates and Vastu 3D elevations.',
    heroSubtitle: 'Top-Tier Civil Engineering Contractors & House Map Designers Serving Durg City & Station Road Region',
    primaryKeywords: ['Architects in Durg', 'Civil engineering contractors Durg', 'House builders in Durg', 'Turnkey contractors Durg'],
    neighborhoods: ['Station Road', 'Padmanabhpur', 'Ganj Para', 'Patel Nagar', 'Borsi', 'Durg Fort Area'],
    constructionCostRange: '₹1,380 - ₹1,750 per sq. ft.',
    keyServices: [
      'Custom Duplex & Single-Family Home Construction',
      'Vastu House Maps & Structural Drafting',
      'Commercial Building Construction & Shop Interiors',
      'Property Valuation Reports for Bank Loan Clearance',
      'Civil Contracting & Renovations in Durg'
    ],
    localTestimonials: [
      {
        clientName: 'Mahendra Sahu',
        location: 'Padmanabhpur, Durg',
        projectType: 'Duplex Home & Vastu Plan',
        rating: 5,
        quote: 'The team created an exceptional Vastu house map and completed our duplex construction in Durg with zero hassle.',
        ownerReply: 'Thank you Mahendra Ji for trusting Harsiddhi Construction & Interiors for your duplex home in Durg!'
      }
    ],
    localFaqs: [
      {
        question: 'Do you provide bank loan estimation and property valuation in Durg?',
        answer: 'Yes! We issue certified valuation reports and detailed construction cost estimates accepted by all major nationalized and private banks in Durg.'
      }
    ],
    geoCoordinates: { latitude: 21.1904, longitude: 81.2849 }
  },
  'rajnandgaon': {
    slug: 'rajnandgaon',
    cityName: 'Rajnandgaon',
    title: 'Top Building Contractors & Interior Designers in Rajnandgaon',
    metaDescription: 'Premier construction contractors, home builders, and interior designers in Rajnandgaon. Complete turnkey civil works and 3D architectural plans.',
    heroSubtitle: 'Reliable Turnkey Builders & Architectural Designers Serving Rajnandgaon & Surrounding Districts',
    primaryKeywords: ['Builders in Rajnandgaon', 'Construction company Rajnandgaon', 'Interior designer Rajnandgaon'],
    neighborhoods: ['Gaurav Path', 'Kaurin Bhatha', 'Basantpur', 'Nandgaon City Center'],
    constructionCostRange: '₹1,350 - ₹1,700 per sq. ft.',
    keyServices: [
      'Turnkey Residential & Commercial Construction',
      'Modular Interiors & False Ceiling Design',
      'Architectural 2D Maps & 3D Elevations',
      'Steel Structure Fabrication & Commercial Warehouses'
    ],
    localTestimonials: [
      {
        clientName: 'Vikas Soni',
        location: 'Gaurav Path, Rajnandgaon',
        projectType: 'Commercial Showroom Construction',
        rating: 5,
        quote: 'Outstanding steel building execution and commercial interior work in Rajnandgaon.',
        ownerReply: 'Thank you Vikas Ji! We are happy to contribute to Rajnandgaon commercial growth.'
      }
    ],
    localFaqs: [
      {
        question: 'Does Harsiddhi Construction undertake projects in Rajnandgaon?',
        answer: 'Yes! Rajnandgaon is one of our primary active service areas with full site management and civil team deployments.'
      }
    ],
    geoCoordinates: { latitude: 21.1011, longitude: 81.0315 }
  },
  'mahasamund': {
    slug: 'mahasamund',
    cityName: 'Mahasamund',
    title: 'Civil Engineers & House Builders in Mahasamund',
    metaDescription: 'Expert civil engineers and custom home builders serving Mahasamund district. Structural design, 3D floor maps, and quality construction.',
    heroSubtitle: 'Professional Civil Contractors & House Map Designers for Mahasamund District',
    primaryKeywords: ['Construction in Mahasamund', 'House builders Mahasamund', 'Civil engineer Mahasamund'],
    neighborhoods: ['Station Road Mahasamund', 'Naya Para', 'Belsoonda'],
    constructionCostRange: '₹1,350 - ₹1,680 per sq. ft.',
    keyServices: [
      'Residential Construction & Villa Building',
      'Hydrogeological Boring Survey',
      'Vastu Architectural Plans & 3D Elevations',
      'Bank Valuation & Structural Certificates'
    ],
    localTestimonials: [
      {
        clientName: 'Narendra Dewangan',
        location: 'Mahasamund',
        projectType: 'Custom Residence Construction',
        rating: 5,
        quote: 'Very professional team with transparent material testing and timely civil execution in Mahasamund.',
        ownerReply: 'Thank you Narendra Ji for your wonderful review! We look forward to serving more families in Mahasamund.'
      }
    ],
    localFaqs: [
      {
        question: 'Can I get a free construction cost estimate for Mahasamund online?',
        answer: 'Yes! Use our instant online Cost Estimator tool or contact our team on WhatsApp at +919109171402.'
      }
    ],
    geoCoordinates: { latitude: 21.1089, longitude: 82.0984 }
  }
};
