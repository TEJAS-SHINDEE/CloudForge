import Container from "../components/ui/Container";
import Section from "../components/ui/Section";
import SectionTitle from "../components/ui/SectionTitle";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

export default function Home() {
  return (
    <Section>
      <Container>
        <SectionTitle
          title="Cloud Deployment & Monitoring Platform"
          subtitle="Production-ready DevOps Portfolio Project"
        />

        <Card className="text-center">
          <p className="mb-6 text-slate-300">
            Design System Successfully Configured 🚀
          </p>

          <Button>
            Get Started
          </Button>
        </Card>
      </Container>
    </Section>
  );
}