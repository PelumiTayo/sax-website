/** Central site configuration. */
export const site = {
  artistName: "Lumi Tunes",
  realName: "Pelumi Tayo-Orisadare",
  role: "Saxophonist",
  email: "pelumi.lumitunes@gmail.com",
  location: "Seattle, Washington",
  url: "https://www.pelumisax.com",
  description:
    "Lumi Tunes is Pelumi Tayo-Orisadare, a Lagos-born, Seattle-based saxophonist rooted in Afrobeats. Recordings, live films, photographs and booking.",

  // Booking inquiries are emailed through Web3Forms (https://web3forms.com).
  // The access key is public by design: it can only send mail to the address
  // it was registered with.
  formEndpoint: "https://api.web3forms.com/submit",
  formAccessKey: "2402003f-260e-4c14-8cde-fd26210ad7d1",
} as const;

export const socials = [
  { label: "Instagram", href: "https://instagram.com/Lumi__Tunes", handle: "@Lumi__Tunes" },
  { label: "TikTok", href: "https://www.tiktok.com/@Pelumiumi", handle: "@Pelumiumi" },
  { label: "Facebook", href: "https://www.facebook.com/share/1Fyta8Z2YR/" },
] as const;

/** `tone` is the header color that reads on top of that page's opening. */
export const nav = [
  { label: "Music", href: "/music", tone: "dark" },
  { label: "Live", href: "/live", tone: "light" },
  { label: "About", href: "/about", tone: "light" },
  { label: "Gallery", href: "/gallery", tone: "light" },
  { label: "Booking", href: "/bookings", tone: "light" },
] as const;
