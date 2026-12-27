import Link from "next/link"
import { FaHackerNews, FaLinkedin } from "react-icons/fa"
import {
  SiBluesky,
  SiDailydotdev,
  SiDevdotto,
  SiGithub,
  SiKofi,
  SiX,
} from "react-icons/si"

const socials = [
  { label: "GitHub", href: "https://github.com/aanthonymax", icon: SiGithub },
  { label: "X / Twitter", href: "https://x.com/aanthonymax", icon: SiX },
  {
    label: "Bluesky",
    href: "https://bsky.app/profile/anthonymax.bsky.social",
    icon: SiBluesky,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aanthonymax1",
    icon: FaLinkedin,
  },
  {
    label: "DEV Community",
    href: "https://dev.to/anthonymax",
    icon: SiDevdotto,
  },
  {
    label: "daily.dev",
    href: "https://daily.dev/aanthonymax",
    icon: SiDailydotdev,
  },
  {
    label: "Hacker News",
    href: "https://news.ycombinator.com/user?id=aanthonymax",
    icon: FaHackerNews,
  },
  { label: "Ko-fi", href: "https://ko-fi.com/aanthonymax", icon: SiKofi },
]

export function PersonalFooter() {
  return (
    <footer className="personal-footer">
      <div className="personal-container footer-inner">
        <p>
          <strong>aanthonymax</strong> · SE • TW • Fetch API enjoyer
        </p>
        <p className="footer-socials">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
            >
              <social.icon aria-hidden="true" focusable="false" />
              {social.label}
            </a>
          ))}
        </p>
        <p>
          <Link href="/collaborations">Collaborations</Link> ·{" "}
          <a href="mailto:aanthonymaxgithub@gmail.com">Email</a>
        </p>
        <p className="copyright">© {new Date().getFullYear()} aanthonymax</p>
      </div>
    </footer>
  )
}
