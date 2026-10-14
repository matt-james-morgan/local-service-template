// ─────────────────────────────────────────────
//  Local Service Template — dog walkers, cleaners, tutors, gardeners,
//  photographers, trainers… Everything you edit lives here.
//  Page title & link-preview text are in index.html.
//  Photos go in /public/images as name-640.webp + name-1200.webp (see README).
// ─────────────────────────────────────────────

export const site = {
  name: "Good Walk Dog Co.",
  location: "Guelph, ON",
  phone: "(519) 555-0187",
  email: "woof@goodwalk.example",
  instagram: "https://instagram.com/",
  // Form service endpoint (e.g. https://formspree.io/f/xxxx). Leave "" and the form opens the visitor's email app.
  formEndpoint: "",

  nav: [
    { label: "Services", href: "#services" },
    { label: "Why us", href: "#why" },
    { label: "Reviews", href: "#reviews" },
    { label: "FAQ", href: "#faq" },
    { label: "Get a quote", href: "#quote" },
  ],

  hero: {
    title: "Happy dogs. Tired dogs.",
    highlight: "Every weekday.",
    text: "Small-group adventures and solo walks across Guelph, with photo updates after every outing.",
    image: "/images/hero",
    imageAlt: "A golden retriever trotting happily on a leash along a sidewalk",
    rating: "4.9",
    reviewCount: "80+",
    stats: [
      { value: "6 yrs", label: "walking dogs" },
      { value: "4 max", label: "dogs per group" },
    ],
  },

  // Pricing cards. Set featured: true on the one you want to highlight.
  services: [
    {
      name: "Solo walk",
      price: "$28",
      unit: "/ 30 min",
      text: "One-on-one time for puppies, seniors and dogs who prefer their own company.",
      features: ["Pick-up & drop-off", "Fresh water & towel-dry", "Photo update"],
      featured: false,
    },
    {
      name: "Group adventure",
      price: "$32",
      unit: "/ 60 min",
      text: "An hour of trail time with up to 3 friendly pals. Our most popular walk.",
      features: ["Max 4 dogs per group", "Off-leash trails (if approved)", "GPS route & photos"],
      featured: true,
    },
    {
      name: "Drop-in visit",
      price: "$24",
      unit: "/ visit",
      text: "Potty break, feeding and cuddles while you're at work or away.",
      features: ["Feeding & meds", "Litter for cats too", "Notes after each visit"],
      featured: false,
    },
  ],

  // icon: one of "shield" | "camera" | "heart" | "map" | "users" | "clock"
  features: [
    { icon: "shield", title: "Insured & first-aid certified", text: "Fully insured with pet first-aid training, so you never have to wonder." },
    { icon: "camera", title: "Photos after every walk", text: "A quick update and a few photos land in your messages after each outing." },
    { icon: "users", title: "Small groups only", text: "Never more than four dogs at once — matched by size and energy." },
    { icon: "clock", title: "Reliable, same walker", text: "Same person, same time window. Dogs love routine and so do you." },
  ],

  gallery: [
    { src: "/images/puppy", alt: "A fluffy white puppy running across the grass" },
    { src: "/images/pals", alt: "A corgi and a terrier walking side by side" },
    { src: "/images/walk", alt: "A white Samoyed walking on a leash beside its walker" },
    { src: "/images/sit", alt: "A brown dog sitting politely on the grass" },
    { src: "/images/trail", alt: "A walker and a black lab on a woodland trail" },
  ],

  areas: ["Downtown", "Old University", "Exhibition Park", "St. George's Park", "The Ward", "Kortright Hills", "Westminster Woods"],

  reviews: [
    { quote: "Our anxious rescue now runs to the door when she hears the van. The photo updates make my workday.", name: "Ashley K.", pet: "Mabel, rescue mix" },
    { quote: "Reliable, kind and genuinely loves dogs. Two years and not one missed walk.", name: "Marcus D.", pet: "Ollie, lab" },
    { quote: "Comes home tired and happy every time. Worth every penny.", name: "Jen W.", pet: "Pip, corgi" },
  ],

  faq: [
    { q: "How do I get started?", a: "Send a quote request and we'll set up a free 20-minute meet & greet at your home to meet your dog and go over routines." },
    { q: "Do you walk dogs that are reactive?", a: "Yes — reactive dogs get solo walks on quieter routes. Tell us about your dog and we'll find the right fit." },
    { q: "How do you get into my home?", a: "Most clients use a lockbox or door code. Keys are labelled with a code, never your address." },
    { q: "What if the weather is bad?", a: "We walk in rain and snow (with a towel-off after). In extreme heat or cold we do shorter walks and indoor play instead." },
    { q: "How does payment work?", a: "You'll get a simple invoice at the end of each month. E-transfer or card." },
  ],
};
