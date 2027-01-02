import { Container } from '@/components/layout/Container';
import { Divider } from '@/components/ui';
import {
  About,
  Contact,
  Experience,
  Footer,
  Hero,
  Navbar,
  Projects,
  Skills,
} from '@/sections';

export default function App() {
  return (
    <div className="relative min-h-svh bg-bg-void text-text-primary">
      <Navbar />

      <main>
        <Hero />

        <Container size="wide">
          <Divider glow />
        </Container>

        <About />

        <Container size="wide">
          <Divider glow />
        </Container>

        <Skills />

        <Container size="wide">
          <Divider glow />
        </Container>

        <Projects />

        <Container size="wide">
          <Divider glow />
        </Container>

        <Experience />

        <Container size="wide">
          <Divider glow />
        </Container>

        <Contact />
      </main>

      <Footer />
    </div>
  );
}
