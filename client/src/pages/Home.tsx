
import React, { Suspense } from 'react';

// Lazy load heavy components
const Hero = React.lazy(() => import('@/components/Hero'));
const ProjectsGrid = React.lazy(() => import('@/components/ProjectsGrid'));
const ContactSection = React.lazy(() => import('@/components/ContactSection'));
const Header = React.lazy(() => import('@/components/Header'));
const Footer = React.lazy(() => import('@/components/Footer'));

// Loading fallback component
const LoadingFallback = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="text-foreground">Loading...</div>
  </div>
);

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback={<LoadingFallback />}>
        <Header />
        <main>
          <Hero />
          <ProjectsGrid />
          <ContactSection />
        </main>
        <Footer />
      </Suspense>
    </div>
  );
}
