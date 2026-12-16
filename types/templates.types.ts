export interface ThemeFonts {
  primary: string;
  display: string;
}

export interface ThemeData {
  fonts: ThemeFonts;
}

export interface SiteMetadataData {
  title: string;
  description: string;
  lang: string;
  siteName: string;
}

export interface SeoData {
  title: string;
  description: string;
}

export interface LinkItem {
  id: string;
  label: string;
  url: string;
}

export interface ButtonData {
  text: string;
  url: string;
}

export interface HeadingData {
  label: string;
  title: string;
  titleHighlight: string;
  text?: string;
}

export interface IconCardItem {
  id: string;
  icon: string;
  title: string;
  text: string;
}

export interface OptionItem {
  id: string;
  label: string;
}

export interface FactItem {
  id: string;
  icon: string;
  label: string;
  value: string;
}

export interface ContactItem {
  id: string;
  icon: string;
  title: string;
  lines: string[];
  url?: string;
}

export interface SocialLink {
  id: string;
  icon: string;
  label: string;
  url: string;
}

export interface CompanyData {
  logo: string;
  logoLight: string;
  logoAlt: string;
  logoWidth: number;
  logoHeight: number;
  contactItems: ContactItem[];
}

export interface TopBarItem {
  id: string;
  icon: string;
  text: string;
  url?: string;
}

export interface HeaderData {
  logoUrl: string;
  homeLabel: string;
  mainNavLabel: string;
  mobileNavLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navLinks: LinkItem[];
  buttonText: string;
  buttonUrl: string;
  topBar: {
    items: TopBarItem[];
    urgentText: string;
    urgentIcon: string;
    urgentUrl: string;
  };
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  linkIds: string[];
}

export interface FooterData {
  description: string;
  socialLabel: string;
  socialLinks: SocialLink[];
  extraLinks: LinkItem[];
  linkGroups: FooterLinkGroup[];
  contactTitle: string;
  contactIds: string[];
  bottomLinks: LinkItem[];
  copyrightText: string;
  poweredBy?: {
    prefix: string;
    label: string;
    url: string;
  };
}

export interface BreadcrumbPath {
  id: string;
  label: string;
  url?: string;
}

export interface BreadcrumbData {
  title: string;
  paths: BreadcrumbPath[];
  seo: SeoData;
}

export interface GlobalUIData {
  breadcrumbLabel: string;
  breadcrumbSeparatorIcon: string;
  breadcrumbImage: string;
  breadcrumbImageAlt: string;
  scrollToTopLabel: string;
}

export interface HeroSlide {
  id: string;
  tag: string;
  image: string;
  imageAlt: string;
  title: string;
  titleHighlight: string;
  text: string;
}

export interface HeroTrustItem {
  id: string;
  icon: string;
  value: string;
  label: string;
}

export interface HeroData {
  label: string;
  previousLabel: string;
  nextLabel: string;
  showLabel: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
  trustItems: HeroTrustItem[];
  slides: HeroSlide[];
}

export type AboutFeatureItem = IconCardItem;

export interface AboutUsData extends HeadingData {
  id?: string;
  primaryImage: string;
  primaryImageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  badge: {
    value: string;
    label: string;
  };
  features: AboutFeatureItem[];
  points: string[];
  buttonText: string;
  buttonUrl: string;
  founder: {
    initials: string;
    name: string;
    role: string;
  };
}

export interface ServiceItem {
  id: string;
  slug: string;
  category: string;
  icon: string;
  image: string;
  imageAlt: string;
  title: string;
  summary: string;
  duration: string;
  priceRange: string;
  url: string;
  overview: string[];
  inclusions: string[];
  species: string[];
}

export interface ServicesData extends HeadingData {
  id?: string;
  allLabel: string;
  detailsText: string;
  bookText: string;
  bookUrl: string;
  viewAllText: string;
  viewAllUrl: string;
  relatedLabel: string;
  relatedTitle: string;
  relatedTitleHighlight: string;
  inclusionsTitle: string;
  summaryTitle: string;
  durationLabel: string;
  feeLabel: string;
  speciesLabel: string;
  categories: OptionItem[];
  items: ServiceItem[];
}

export interface BeforeAfterData extends HeadingData {
  beforeLabel: string;
  afterLabel: string;
  beforeImage: string;
  beforeImageAlt: string;
  afterImage: string;
  afterImageAlt: string;
  sliderLabel: string;
  caption: string;
  metrics: { id: string; label: string; value: string }[];
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  text: string;
}

export interface StatsData {
  items: StatItem[];
}

export interface ProcessStep {
  id: string;
  step: string;
  icon: string;
  title: string;
  text: string;
}

export interface ProcessData extends HeadingData {
  steps: ProcessStep[];
}

export interface PlanItem {
  id: string;
  name: string;
  text: string;
  icon: string;
  coverage: string;
  monthlyPrice: number;
  yearlyPrice: number;
  popular?: boolean;
  features: string[];
  buttonText: string;
  buttonUrl: string;
}

export interface PlansData extends HeadingData {
  currency: string;
  monthlyLabel: string;
  yearlyLabel: string;
  monthlyPeriod: string;
  yearlyPeriod: string;
  saveLabel: string;
  popularLabel: string;
  note: string;
  plans: PlanItem[];
}

export interface CaseItem {
  id: string;
  slug: string;
  category: string;
  species: string;
  patientName: string;
  image: string;
  imageAlt: string;
  title: string;
  summary: string;
  outcome: string;
  duration: string;
  url: string;
  challenge: string;
  treatment: string;
  result: string;
  highlights: string[];
}

export interface CasesData extends HeadingData {
  allLabel: string;
  readMoreLabel: string;
  viewAllText: string;
  viewAllUrl: string;
  backToText: string;
  backToUrl: string;
  detailLabels: {
    patientLabel: string;
    speciesLabel: string;
    timelineLabel: string;
    assessmentTitle: string;
    treatmentTitle: string;
    outcomeTitle: string;
    buttonText: string;
    buttonUrl: string;
  };
  categories: OptionItem[];
  items: CaseItem[];
}

export interface WhyData extends HeadingData {
  image: string;
  imageAlt: string;
  chip: string;
  badge: {
    value: string;
    label: string;
  };
  items: IconCardItem[];
}

export interface ReviewItem {
  id: string;
  name: string;
  petInfo: string;
  service: string;
  rating: number;
  quote: string;
}

export interface TestimonialsData extends HeadingData {
  items: ReviewItem[];
}

export interface BlogPost {
  id: string;
  slug: string;
  category: string;
  image: string;
  imageAlt: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  url: string;
  body: string[];
  takeaways: string[];
}

export interface BlogsData extends HeadingData {
  allLabel: string;
  readMoreLabel: string;
  viewAllText: string;
  viewAllUrl: string;
  takeawaysTitle: string;
  buttonText: string;
  buttonUrl: string;
  categories: OptionItem[];
  items: BlogPost[];
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface FaqData extends HeadingData {
  allLabel: string;
  categories: OptionItem[];
  items: FaqItem[];
}

export interface CtaData extends HeadingData {
  image: string;
  imageAlt: string;
  primaryButton: ButtonData;
  secondaryButton: ButtonData;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  imageAlt: string;
  bio: string;
}

export interface TeamData extends HeadingData {
  items: TeamMember[];
}

export interface GalleryItem {
  id: string;
  category: string;
  image: string;
  imageAlt: string;
  title: string;
  caption: string;
}

export interface GalleryData extends HeadingData {
  allLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  categories: OptionItem[];
  items: GalleryItem[];
}

export interface ContactPageData extends HeadingData {
  formTitle: string;
  formSubtitle: string;
  submitText: string;
  sendingText: string;
  successTitle: string;
  successText: string;
  anotherText: string;
  fields: {
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    petLabel: string;
    petPlaceholder: string;
    serviceLabel: string;
    serviceOptions: string[];
    messageLabel: string;
    messagePlaceholder: string;
  };
}

export interface BookingPageData extends HeadingData {
  submitText: string;
  sendingText: string;
  successTitle: string;
  successText: string;
  anotherText: string;
  highlights: IconCardItem[];
  fields: {
    ownerNameLabel: string;
    ownerNamePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    petNameLabel: string;
    petNamePlaceholder: string;
    speciesLabel: string;
    speciesOptions: string[];
    serviceLabel: string;
    serviceOptions: string[];
    dateLabel: string;
    slotLabel: string;
    slotOptions: string[];
    notesLabel: string;
    notesPlaceholder: string;
  };
}

export interface FeaturePageSectionData extends HeadingData {
  image: string;
  imageAlt: string;
  highlights: IconCardItem[];
  checklistTitle: string;
  checklist: string[];
  facts: FactItem[];
  primaryButton: ButtonData;
  secondaryButton?: ButtonData;
}

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
}

export interface CareersData extends HeadingData {
  applyText: string;
  applyUrl: string;
  roles: CareerRole[];
}

export interface ServiceAreaItem {
  id: string;
  zone: string;
  responseTime: string;
  neighborhoods: string[];
  mobileVet: boolean;
}

export interface ServiceAreasData extends HeadingData {
  mobileBadge: string;
  areas: ServiceAreaItem[];
}

export interface LegalSectionItem {
  id: string;
  title: string;
  paragraphs: string[];
}

export interface LegalPageData extends HeadingData {
  sections: LegalSectionItem[];
}

export interface SitemapGroup {
  id: string;
  title: string;
  icon: string;
  links: LinkItem[];
}

export interface SitemapData extends HeadingData {
  groups: SitemapGroup[];
}

export interface NewsletterData extends HeadingData {
  emailLabel: string;
  placeholder: string;
  buttonText: string;
  sendingText: string;
  note: string;
  successTitle: string;
  successText: string;
  resetText: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  title: string;
  text: string;
}

export interface TimelineData extends HeadingData {
  items: TimelineItem[];
}

export interface ValuesData extends HeadingData {
  items: IconCardItem[];
}

export interface NotFoundData {
  code: string;
  label: string;
  title: string;
  text: string;
  buttonText: string;
  buttonUrl: string;
  image: string;
  imageAlt: string;
}

export interface TemplateComponentEntry {
  key: string;
  component: string;
}

export interface TemplateComponentsData {
  "template-1": {
    shared: {
      Header: string;
      Footer: string;
    };
    pages: Record<string, { components: TemplateComponentEntry[] }>;
  };
}

export interface PawsenCommonData {
  theme: ThemeData;
  metadata: SiteMetadataData;
  globalUI: GlobalUIData;
  company: CompanyData;
  aboutBreadcrumb: BreadcrumbData;
  servicesBreadcrumb: BreadcrumbData;
  serviceDetailBreadcrumb: BreadcrumbData;
  veterinaryCareBreadcrumb: BreadcrumbData;
  emergencyCareBreadcrumb: BreadcrumbData;
  groomingSpaBreadcrumb: BreadcrumbData;
  petBoardingBreadcrumb: BreadcrumbData;
  petTrainingBreadcrumb: BreadcrumbData;
  nutritionPharmacyBreadcrumb: BreadcrumbData;
  petAdoptionBreadcrumb: BreadcrumbData;
  wellnessPlansBreadcrumb: BreadcrumbData;
  howItWorksBreadcrumb: BreadcrumbData;
  facilitiesBreadcrumb: BreadcrumbData;
  caseDetailBreadcrumb: BreadcrumbData;
  teamBreadcrumb: BreadcrumbData;
  galleryBreadcrumb: BreadcrumbData;
  testimonialsBreadcrumb: BreadcrumbData;
  serviceAreasBreadcrumb: BreadcrumbData;
  faqBreadcrumb: BreadcrumbData;
  blogBreadcrumb: BreadcrumbData;
  blogDetailBreadcrumb: BreadcrumbData;
  bookAppointmentBreadcrumb: BreadcrumbData;
  contactBreadcrumb: BreadcrumbData;
  careersBreadcrumb: BreadcrumbData;
  privacyBreadcrumb: BreadcrumbData;
  termsBreadcrumb: BreadcrumbData;
  sitemapBreadcrumb: BreadcrumbData;
  Footer: FooterData;
}

export interface PawsenTemplateData {
  common: PawsenCommonData;
  categories: {
    PetAnimalCare: {
      sections: {
        Header: { variants: { PawsenHeader1: HeaderData } };
        Hero: { variants: { PawsenHero1: HeroData } };
        AboutUs: { variants: { PawsenAboutUs1: AboutUsData } };
        Services: { variants: { PawsenServices1: ServicesData } };
        BeforeAfter: { variants: { PawsenBeforeAfter1: BeforeAfterData } };
        Stats: { variants: { PawsenStats1: StatsData } };
        Process: { variants: { PawsenProcess1: ProcessData } };
        Plans: { variants: { PawsenPlans1: PlansData } };
        Cases: { variants: { PawsenCases1: CasesData } };
        Why: { variants: { PawsenWhy1: WhyData } };
        Testimonials: { variants: { PawsenTestimonials1: TestimonialsData } };
        Blogs: { variants: { PawsenBlogs1: BlogsData } };
        Faq: { variants: { PawsenFaq1: FaqData } };
        Cta: { variants: { PawsenCta1: CtaData } };
        Team: { variants: { PawsenTeam1: TeamData } };
        Gallery: { variants: { PawsenGallery1: GalleryData } };
        Contact: { variants: { PawsenContact1: ContactPageData } };
        Booking: { variants: { PawsenBooking1: BookingPageData } };
        Careers: { variants: { PawsenCareers1: CareersData } };
        ServiceAreas: { variants: { PawsenServiceAreas1: ServiceAreasData } };
        Sitemap: { variants: { PawsenSitemap1: SitemapData } };
        Newsletter: { variants: { PawsenNewsletter1: NewsletterData } };
        Timeline: { variants: { PawsenTimeline1: TimelineData } };
        Values: { variants: { PawsenValues1: ValuesData } };
        SpecialtyOverview: {
          variants: {
            PawsenVetCare1: FeaturePageSectionData;
            PawsenEmergencyCare1: FeaturePageSectionData;
            PawsenGroomingSpa1: FeaturePageSectionData;
            PawsenPetBoarding1: FeaturePageSectionData;
            PawsenPetTraining1: FeaturePageSectionData;
            PawsenNutritionPharmacy1: FeaturePageSectionData;
            PawsenPetAdoption1: FeaturePageSectionData;
            PawsenFacilities1: FeaturePageSectionData;
          };
        };
        LegalContent: {
          variants: {
            PawsenPrivacy1: LegalPageData;
            PawsenTerms1: LegalPageData;
          };
        };
        NotFound: { variants: { PawsenNotFound1: NotFoundData } };
      };
      templateComponents: TemplateComponentsData;
    };
  };
}
