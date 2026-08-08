import { Action, Container, Display, Eyebrow } from "@/components/primitives";

export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col justify-center py-32">
      <Eyebrow>404</Eyebrow>
      <Display size="xl" as="h1" className="optical-hang mt-8">
        Not <span className="italic text-accent">found</span>
      </Display>
      <p className="mt-8 max-w-md text-lead text-ink-muted">
        That page doesn&rsquo;t exist — or it moved.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Action href="/" variant="solid">
          Home
        </Action>
        <Action href="/work">Selected work</Action>
      </div>
    </Container>
  );
}
