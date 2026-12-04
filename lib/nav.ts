export interface NavItem {
  label: string
  href: string
  children?: NavItem[]
}

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About",
    href: "/about",
    children: [
      { label: "Our Story", href: "/about#our-story" },
      { label: "Our Vision", href: "/about#vision" },
      { label: "Leadership", href: "/about#leadership" },
    ],
  },
  { label: "Beliefs", href: "/beliefs" },
  { label: "Ministries", href: "/ministries" },
  { label: "Sermons", href: "/sermons" },
  { label: "Give", href: "/give" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
]
