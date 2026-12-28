import type { ReactNode } from 'react'
import { Link } from '@/components/ui/link'

export function About() {
  return (
    <div className="flex justify-center">
      <div className="w-full text-left text-lg/normal md:w-3/5">
        <h1 className="mt-10 mb-5 text-4xl font-semibold">About Me</h1>
        <p className="mb-5">
          I’m a software engineer currently working at a startup called{' '}
          <TextLink href="https://www.coram.ai">Coram AI</TextLink>.
        </p>
        <p className="mb-5">
          I’ve previously worked at feature flag startup Hypertune,{' '}
          <TextLink href="https://deliveroo.co.uk">Deliveroo</TextLink> and{' '}
          <TextLink href="https://uw.co.uk">Utility Warehouse</TextLink>, where I’ve spent most of my time
          building micro-services in <TextLink href="https://golang.org">go</TextLink> using{' '}
          <TextLink href="https://grpc.io">gRPC</TextLink> and{' '}
          <TextLink href="https://developers.google.com/protocol-buffers">Protobuf</TextLink> and deploying
          them on <TextLink href="https://kubernetes.io">Kubernetes</TextLink>. During my time at UW I’ve also
          worked on tools like <TextLink href="https://github.com/uw-labs/substrate">Substrate</TextLink> and{' '}
          <TextLink href="https://github.com/uw-labs/proximo">Proximo</TextLink> that provide a simple
          abstraction for interacting with message streaming systems like{' '}
          <TextLink href="https://kafka.apache.org">Kafka</TextLink> and{' '}
          <TextLink href="https://nats.io">NATS streaming</TextLink>.
        </p>
        <p className="mb-5">
          Every now and then I write a blog post on{' '}
          <TextLink href="https://medium.com/@michal.bock">Medium</TextLink> about the stuff I’m currently
          working on, though at some point I might start adding posts here instead.
        </p>
        <p className="mb-5">
          I’ve got a masters degree in Mathematics and Computer Science from Oxford, where I also did a bit of
          rowing and kickboxing, though not really doing any of those anymore.
        </p>
      </div>
    </div>
  )
}

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} target="_blank" rel="noopener noreferrer" className="text-link">
      {children}
    </Link>
  )
}
