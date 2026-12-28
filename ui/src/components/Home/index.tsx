import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedin, FaMediumM } from 'react-icons/fa'
import { FaBluesky } from 'react-icons/fa6'
import { Link } from '@/components/ui/link'
import michal from './michal.jpg'

export function Home() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <img src={michal} alt="Michal Bock" className="size-50 rounded-full object-cover" />
        <h1 className="text-4xl font-semibold">Michal Bock</h1>
        <h2 className="text-xl font-semibold">Software Engineer</h2>
        <div className="flex items-center gap-3">
          <SocialLink label="GitHub" url="https://github.com/SpeedyCoder/" icon={FaGithub} />
          <SocialLink label="LinkedIn" url="https://linkedin.com/in/michalbock/" icon={FaLinkedin} />
          <SocialLink label="Medium" url="https://medium.com/@michal.bock" icon={FaMediumM} />
          <SocialLink label="Bluesky" url="https://bsky.app/profile/michalbock.com" icon={FaBluesky} />
        </div>
      </div>
    </div>
  )
}

type SocialLinkProps = {
  label: string
  url: string
  icon: IconType
}

function SocialLink({ label, url, icon: Icon }: SocialLinkProps) {
  return (
    <Link href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <Icon className="size-9" />
    </Link>
  )
}
