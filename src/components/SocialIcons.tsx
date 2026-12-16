import {
  FaSpotify,
  FaApple,
  FaAmazon,
  FaHeart,
  FaXTwitter,
  FaYoutube,
  FaTiktok,
  FaInstagram,
  FaFacebook,
  FaLink,
} from "react-icons/fa6";
import { FaLinktree } from "react-icons/fa";

type Social = {
  name: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  hover: string;
};

const SOCIALS: Social[] = [
  {
    name: "Linktree",
    href: "https://linktr.ee/MT3Studios",
    icon: FaLinktree,
    hover: "hover:text-[#39E09B] hover:border-[#39E09B]/50",
  },
  {
    name: "Spotify",
    href: "https://open.spotify.com/artist/7JnzoaRCRWtVOp59Kca4iT",
    icon: FaSpotify,
    hover: "hover:text-[#1DB954] hover:border-[#1DB954]/50",
  },
  {
    name: "Apple Music",
    href: "https://linktr.ee/MT3Studios",
    icon: FaApple,
    hover: "hover:text-[#FA2D48] hover:border-[#FA2D48]/50",
  },
  {
    name: "Amazon Music",
    href: "https://linktr.ee/MT3Studios",
    icon: FaAmazon,
    hover: "hover:text-[#FF9900] hover:border-[#FF9900]/50",
  },
  {
    name: "iHeartRadio",
    href: "https://linktr.ee/MT3Studios",
    icon: FaHeart,
    hover: "hover:text-[#C6002B] hover:border-[#C6002B]/50",
  },
  {
    name: "X",
    href: "https://linktr.ee/MT3Studios",
    icon: FaXTwitter,
    hover: "hover:text-foreground hover:border-foreground/50",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@MT3Studios",
    icon: FaYoutube,
    hover: "hover:text-[#FF0000] hover:border-[#FF0000]/50",
  },
  {
    name: "TikTok",
    href: "https://linktr.ee/MT3Studios",
    icon: FaTiktok,
    hover: "hover:text-foreground hover:border-foreground/50",
  },
  {
    name: "Instagram",
    href: "https://linktr.ee/MT3Studios",
    icon: FaInstagram,
    hover: "hover:text-[#E1306C] hover:border-[#E1306C]/50",
  },
  {
    name: "Facebook",
    href: "https://linktr.ee/MT3Studios",
    icon: FaFacebook,
    hover: "hover:text-[#1877F2] hover:border-[#1877F2]/50",
  },
];

export default function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap items-center justify-center gap-3 ${className}`}>
      {SOCIALS.map((s) => {
        const Icon = s.icon;
        return (
          <a
            key={s.name}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.name}
            title={s.name}
            className={`inline-flex rounded-full border border-border bg-secondary/50 p-3 text-muted-foreground transition-all duration-200 hover:scale-110 ${s.hover}`}
          >
            <Icon className="h-5 w-5" />
          </a>
        );
      })}
    </div>
  );
}