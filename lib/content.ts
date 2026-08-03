export type SiteContent = typeof defaultContent;

export const defaultContent = {
  brand: {
    name: "Evermind Geek",
    tagline: "Digital growth, thoughtfully engineered.",
    phone: "+255 76 635 3243",
    email: "zephaniahmanento33@gmail.com",
    address: "Njiro Hill, 007 Njiro Road, Arusha, Tanzania",
  },
  hero: {
    eyebrow: "Digital agency · Arusha, Tanzania",
    title: "Big ideas deserve a powerful digital presence.",
    description: "We blend strategy, design, technology and content to help ambitious brands get noticed, connect with customers and grow.",
    primaryCta: "Start a project",
    secondaryCta: "Explore our work",
  },
  about: {
    eyebrow: "About Evermind Geek",
    title: "Your digital team, from first idea to lasting impact.",
    description: "We are a hands-on creative and technology agency built for businesses that want clarity, momentum and measurable progress—not more digital noise.",
    values: [
      { title: "Strategy first", description: "Every creative decision starts with your goals, audience and market." },
      { title: "Built to perform", description: "Fast, accessible and responsive experiences that work on every screen." },
      { title: "A real partnership", description: "Clear communication, reliable support and a team invested in your success." },
    ],
  },
  services: [
    { title: "Web design & development", description: "High-performing websites that make your brand credible and turn visits into action.", icon: "MonitorSmartphone" },
    { title: "Brand & graphic design", description: "Distinct visual systems and campaign assets designed to make your business memorable.", icon: "PenTool" },
    { title: "Social media marketing", description: "Channel strategy, content and community management that builds meaningful attention.", icon: "Megaphone" },
    { title: "SEO & search marketing", description: "Sustainable visibility and focused campaigns that put you in front of ready customers.", icon: "Search" },
    { title: "Content & video", description: "Stories, visuals and video that explain your value and move your audience to act.", icon: "Clapperboard" },
    { title: "IT solutions", description: "Practical systems, cloud guidance and support that keep your business moving.", icon: "Settings2" },
  ],
  portfolio: [
    { title: "Digital experiences", category: "Web design & development", image: "/images/portfolio-img4.jpg", description: "Responsive digital products built around real business outcomes." },
    { title: "Brands with character", category: "Brand & graphic design", image: "/images/portfolio-img2.jpg", description: "Clear, confident identities made to stand apart." },
    { title: "Always-on growth", category: "Social media marketing", image: "/images/portfolio-img3.jpg", description: "Relevant content and campaigns that keep brands connected." },
    { title: "Campaigns with direction", category: "Strategy & planning", image: "/images/portfolio-img5.jpg", description: "Focused plans that turn attention into sustainable growth." },
  ],
  team: [
    { name: "Zephaniah S. Manento", role: "Director", image: "/images/member-2.jpg" },
    { name: "Magreth F. Ayo", role: "Manager", image: "/images/member-1.jpg" },
  ],
  social: {
    facebook: "https://www.facebook.com/share/18Xo35yAU4/",
    whatsapp: "https://wa.me/message/NGNS7RZAUTHWP1",
    instagram: "https://www.instagram.com/Evermindgeek",
    youtube: "https://www.youtube.com/@evermindgeek",
  },
};
