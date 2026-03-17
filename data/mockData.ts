import { Service, Project, Article, TeamMember, JobOpening, Testimonial, Associate } from '../types';
import { 
    serviceGeneralUrl, serviceInteriorUrl, serviceDesignUrl, serviceManagementUrl, serviceSurveyUrl, servicePermitUrl, serviceVastuUrl,
    projectResidenceUrl, projectOfficeUrl, projectRetailUrl, projectHotelUrl,
    newsSustainableUrl, newsInteriorUrl, newsSpotlightUrl,
    teamNitinUrl, teamRohitUrl, teamAnkitUrl, teamDharmendraUrl, teamVasudevUrl, teamReenaUrl, teamNarottamUrl
} from '../assets/images';

const STANDARD_PRICE = '₹5,000 - ₹2,00,000 (Based on requirement)';

export const services: Service[] = [
  {
    id: 1,
    title: 'General Contracting',
    shortDescription: 'Comprehensive management of day-to-day oversight of a construction site.',
    longDescription: 'Our general contracting services provide a single point of responsibility for your project. We manage subcontractors, materials, and schedules to ensure your project is completed on time and within budget, meeting the highest quality standards.',
    imageUrl: serviceGeneralUrl,
    priceRange: STANDARD_PRICE,
    relatedProjectIds: [1, 3],
    gallery: [serviceGeneralUrl, projectResidenceUrl]
  },
  {
    id: 2,
    title: 'Interior Design',
    shortDescription: 'Creating aesthetic and functional interior spaces.',
    longDescription: 'We transform interiors into inspiring spaces that reflect your style and needs. From concept to execution, we handle layout, material selection, lighting, and furniture to create a cohesive look.',
    imageUrl: serviceInteriorUrl,
    priceRange: STANDARD_PRICE,
    relatedProjectIds: [2, 4],
    gallery: [serviceInteriorUrl, projectOfficeUrl]
  },
  {
    id: 3,
    title: 'Architectural Design',
    shortDescription: 'Innovative architectural solutions for residential and commercial projects.',
    longDescription: 'Our architectural design team blends creativity with practicality. We create blueprints that optimize space, ensure structural integrity, and adhere to local regulations while delivering stunning aesthetics.',
    imageUrl: serviceDesignUrl,
    priceRange: STANDARD_PRICE,
    relatedProjectIds: [1, 2],
    gallery: [serviceDesignUrl, projectResidenceUrl]
  },
  {
    id: 4,
    title: 'Project Management',
    shortDescription: 'Expert oversight to ensure seamless project execution.',
    longDescription: 'We offer professional project management services to coordinate every aspect of construction. We focus on quality control, risk management, and effective communication to deliver successful outcomes.',
    imageUrl: serviceManagementUrl,
    priceRange: STANDARD_PRICE,
    relatedProjectIds: [3, 4],
    gallery: [serviceManagementUrl, projectRetailUrl]
  },
  {
    id: 5,
    title: 'Hydrogeological Survey',
    shortDescription: 'Scientific identification of water sources and boring points.',
    longDescription: 'We conduct advanced hydrogeological surveys to locate optimal groundwater levels and boring points. Our scientific approach ensures high success rates for your water requirements.',
    imageUrl: serviceSurveyUrl,
    priceRange: STANDARD_PRICE,
    gallery: [serviceSurveyUrl]
  },
  {
    id: 6,
    title: 'Permits & Legal Consultancy',
    shortDescription: 'Expert assistance with building permissions and land diversion.',
    longDescription: 'Navigating local regulations can be complex. We handle your building permits, Nagar Nigam approvals, and land diversion papers, ensuring your construction is 100% compliant.',
    imageUrl: servicePermitUrl,
    priceRange: STANDARD_PRICE,
    gallery: [servicePermitUrl]
  },
  {
    id: 7,
    title: 'Vastu Consultancy',
    shortDescription: 'Professional Vastu analysis for prosperous architectural layouts.',
    longDescription: 'Ensure your building aligns with traditional Vastu Shastra principles for harmony and growth. We provide detailed plan reviews and corrective remedies for residential and commercial spaces.',
    imageUrl: serviceVastuUrl,
    priceRange: STANDARD_PRICE,
    gallery: [serviceVastuUrl]
  },
  {
    id: 8,
    title: 'Valuation & Estimation',
    shortDescription: 'Professional property valuation and detailed construction cost estimation.',
    longDescription: 'We provide certified property valuation services for banks, insurance, and market analysis. Our detailed construction cost estimation helps you plan your budget with precision, avoiding hidden costs and ensuring financial clarity.',
    imageUrl: serviceSurveyUrl, // Using survey URL as placeholder or I could add a new one if I had it
    priceRange: '₹2,000 - ₹50,000 (Based on property size)',
    gallery: [serviceSurveyUrl, servicePermitUrl]
  }
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'Luxury Villa',
    category: 'Residential',
    description: 'A sprawling luxury villa designed with modern aesthetics and sustainable features. Includes a landscaped garden, home automation, and premium finishes throughout.',
    imageUrl: projectResidenceUrl,
    details: ['4500 Sq. Ft.', 'Completed 2023', 'Turnkey Construction'],
    gallery: [projectResidenceUrl, serviceInteriorUrl, serviceDesignUrl]
  },
  {
    id: 2,
    title: 'Tech Park Office',
    category: 'Commercial',
    description: 'A modern office space designed to foster collaboration and productivity. Features open-plan work areas, ergonomic furniture, and energy-efficient lighting.',
    imageUrl: projectOfficeUrl,
    details: ['12000 Sq. Ft.', 'Completed 2022', 'Interior & Civil'],
    gallery: [projectOfficeUrl, serviceInteriorUrl, serviceManagementUrl]
  },
  {
    id: 3,
    title: 'City Center Mall',
    category: 'Retail',
    description: 'A vibrant retail complex with multiple levels of shopping, dining, and entertainment. Built with a focus on foot traffic flow and visual appeal.',
    imageUrl: projectRetailUrl,
    details: ['25000 Sq. Ft.', 'Completed 2021', 'General Contracting'],
    gallery: [projectRetailUrl, serviceGeneralUrl, serviceManagementUrl]
  },
  {
    id: 4,
    title: 'Boutique Hotel',
    category: 'Hospitality',
    description: 'An elegant boutique hotel with unique themed rooms and a rooftop restaurant. Designed to offer a luxurious and memorable guest experience.',
    imageUrl: projectHotelUrl,
    details: ['30 Rooms', 'Completed 2023', 'Design & Build'],
    gallery: [projectHotelUrl, serviceInteriorUrl, serviceDesignUrl]
  }
];

export const articles: Article[] = [
  {
    id: 1,
    title: 'The Future of Sustainable Construction',
    author: 'Nitin Pandya',
    date: 'October 15, 2023',
    excerpt: 'Exploring how green materials and energy-efficient designs are shaping the construction industry.',
    content: 'Sustainable construction is no longer just a trend; it is a necessity. From using recycled materials to implementing solar power and rainwater harvesting, the industry is shifting towards eco-friendly practices. In this article, we discuss the benefits of green building and how it contributes to a healthier planet and lower operational costs.',
    imageUrl: newsSustainableUrl
  },
  {
    id: 2,
    title: 'Top Interior Design Trends for 2024',
    author: 'Design Team',
    date: 'November 2, 2023',
    excerpt: 'A look at the colors, textures, and layouts that will dominate interior design next year.',
    content: 'As we approach 2024, interior design is embracing warmth, nature, and multifunctionality. Earthy tones, biophilic design elements, and flexible furniture arrangements are gaining popularity. Learn how to incorporate these trends into your home or office for a modern and inviting space.',
    imageUrl: newsInteriorUrl
  },
  {
    id: 3,
    title: 'Project Spotlight: Luxury Villa Completion',
    author: 'Project Manager',
    date: 'December 10, 2023',
    excerpt: 'Behind the scenes of our recently completed luxury villa project in Raipur.',
    content: 'We are proud to announce the completion of a stunning luxury villa. This project presented unique challenges, from custom structural requirements to intricate interior detailing. Through dedicated teamwork and precise execution, we delivered a home that exceeds our client\'s expectations.',
    imageUrl: newsSpotlightUrl
  }
];

export const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Nitin Pandya',
    position: 'Director',
    imageUrl: teamNitinUrl,
    bio: 'Visionary leader driving Harsiddhi Construction and the Innovior Institute of Design with excellence.'
  },
  {
    id: 2,
    name: 'Vasudev Trivedi',
    position: 'Director',
    imageUrl: teamVasudevUrl,
    bio: 'Strategic Director overseeing structural innovation and high-level architectural design.'
  },
  {
    id: 3,
    name: 'Dharmendra Pal',
    position: 'Director',
    imageUrl: teamDharmendraUrl,
    bio: 'Director focused on project quality, site execution, and technical excellence.'
  },
  {
    id: 4,
    name: 'Rohit Trivedi',
    position: 'Operation Manager',
    imageUrl: teamRohitUrl,
    bio: 'Expert in streamlining construction workflows and ensuring operational efficiency on all sites.'
  },
  {
    id: 5,
    name: 'Reena Uke',
    position: 'Purchase Officer',
    imageUrl: teamReenaUrl,
    bio: 'Handles material procurement and vendor management to ensure premium project quality.'
  },
  {
    id: 6,
    name: 'Narottam Bhonsle',
    position: 'HR Head',
    imageUrl: teamNarottamUrl,
    bio: 'Managing talent acquisition and human resource strategy for our growing organization.'
  },
  {
    id: 7,
    name: 'Ankit Dewangan',
    position: 'Project Manager',
    imageUrl: teamAnkitUrl,
    bio: 'Dedicated Project Manager ensuring timeline adherence and seamless resource coordination.'
  }
];

export const jobOpenings: JobOpening[] = [
    {
        id: 1,
        title: 'Site Engineer',
        location: 'Raipur, Chhattisgarh',
        description: 'We are looking for an experienced Site Engineer to oversee daily construction activities, ensure quality control, and manage site safety. Minimum 3 years of experience required.'
    },
    {
        id: 2,
        title: 'Junior Architect',
        location: 'Raipur, Chhattisgarh',
        description: 'Creative Junior Architect needed to assist in drafting plans, creating 3D models, and collaborating with the design team. Proficiency in AutoCAD and Revit is a plus.'
    },
    {
        id: 3,
        title: 'Construction Manager',
        location: 'Raipur, Chhattisgarh',
        description: 'Experienced Construction Manager to lead multiple projects, coordinate with subcontractors, and ensure timely delivery within budget.'
    }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    quote: "Harsiddhi Construction transformed our vision into reality. Their attention to detail and commitment to quality are unmatched.",
    clientName: "Rajesh Kumar",
    company: "Homeowner"
  },
  {
    id: 2,
    quote: "Professional, reliable, and skilled. They completed our office renovation on time and within budget. Highly recommended!",
    clientName: "Amit Singh",
    company: "Tech Solutions Pvt. Ltd."
  },
  {
    id: 3,
    quote: "The team at Harsiddhi is fantastic. They guided us through every step of the construction process and made it stress-free.",
    clientName: "Priya Sharma",
    company: "Retail Store Owner"
  }
];

export const associates: Associate[] = [
  { id: 1, name: 'Ultratech Cement' },
  { id: 2, name: 'Asian Paints' },
  { id: 3, name: 'Jaguar Bath Fittings' },
  { id: 4, name: 'Kajaria Tiles' },
  { id: 5, name: 'Schneider Electric' },
  { id: 6, name: 'Tata Steel' }
];