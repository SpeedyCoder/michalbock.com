import { Center, Heading, HStack, Icon, Image, Link, VStack } from '@chakra-ui/react'
import type { IconType } from 'react-icons'
import { FaGithub, FaLinkedin, FaMediumM, FaTwitter } from 'react-icons/fa'
import michal from './michal.jpg'

export function Home() {
  return (
    <Center h="100%">
      <VStack gap={4}>
        <Image src={michal} alt="Michal Bock" borderRadius="full" boxSize="200px" />
        <Heading as="h1" size="4xl">
          Michal Bock
        </Heading>
        <Heading as="h2" size="xl">
          Software Engineer
        </Heading>
        <HStack gap={3}>
          <SocialLink label="GitHub" url="https://github.com/SpeedyCoder/" icon={FaGithub} />
          <SocialLink label="LinkedIn" url="https://linkedin.com/in/michalbock/" icon={FaLinkedin} />
          <SocialLink label="Medium" url="https://medium.com/@michal.bock" icon={FaMediumM} />
          <SocialLink label="Twitter" url="https://twitter.com/michal_bock" icon={FaTwitter} />
        </HStack>
      </VStack>
    </Center>
  )
}

type SocialLinkProps = {
  label: string
  url: string
  icon: IconType
}

function SocialLink({ label, url, icon }: SocialLinkProps) {
  return (
    <Link href={url} target="_blank" rel="noopener noreferrer" aria-label={label}>
      <Icon as={icon} boxSize={9} />
    </Link>
  )
}
