export const navLinks = [
  { label: "Our Story", href: "#our-story", active: true },
  { label: "Collections", href: "#collections" },
  { label: "DAUR World", href: "#daur-world" },
  { label: "Connect", href: "#connect" },
] as const;

export const footerLinks = [
  { label: "Home", href: "#" },
  { label: "Collections", href: "#collections" },
  { label: "DAUR World", href: "#daur-world" },
  { label: "Connect", href: "#connect" },
] as const;

export const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "facebook",
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "instagram",
  },
  {
    label: "Twitter",
    href: "https://twitter.com",
    icon: "twitter",
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: "youtube",
  },
] as const;

export const upcomingReleases = [
  {
    id: "aurora-low",
    name: "Aurora Low",
    price: "$189",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=900&fit=crop",
    tag: "First Drop",
  },
  {
    id: "vertex-chunk",
    name: "Vertex Chunk",
    price: "$219",
    image:
      "https://images.unsplash.com/photo-1600185365926-3a95ceef957c?w=600&h=900&fit=crop",
    tag: "Limited",
  },
  {
    id: "terra-classic",
    name: "Terra Classic",
    price: "$199",
    image:
      "https://images.unsplash.com/photo-1606107557195-0a29cbf1c12a?w=600&h=900&fit=crop",
    tag: "New",
  },
  {
    id: "midnight-high",
    name: "Midnight High",
    price: "$229",
    image:
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=900&fit=crop",
    tag: "Exclusive",
  },
] as const;

export const collections = [
  {
    id: "first-drop",
    title: "The First Drop",
    subtitle: "Signature silhouettes for the bold",
    image:
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800&h=1000&fit=crop",
  },
  {
    id: "heritage",
    title: "Heritage Line",
    subtitle: "Crafted leather, timeless form",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&h=1000&fit=crop",
  },
  {
    id: "street",
    title: "Street Edition",
    subtitle: "Urban energy, elevated design",
    image:
      "https://images.unsplash.com/photo-1556906781-95a8499dc4bf?w=800&h=1000&fit=crop",
  },
  {
    id: "limited",
    title: "Limited Capsule",
    subtitle: "Numbered pairs, never repeated",
    image:
      "https://images.unsplash.com/photo-1605348532760-67531229b659?w=800&h=1000&fit=crop",
  },
] as const;
