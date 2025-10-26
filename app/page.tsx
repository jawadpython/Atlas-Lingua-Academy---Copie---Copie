import Hero from '@/components/Hero';
import About from '@/components/About';
import Courses from '@/components/Courses';
import Corporate from '@/components/Corporate';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import PageTransition from '@/components/PageTransition';
import ScrollToTop from '@/components/ScrollToTop';

export default function Home() {
  return (
    <PageTransition>
      <main className="min-h-screen">
        <Navbar />
        <Hero />
        <About />
        <Courses />
        <Corporate />
        <Testimonials />
        <Contact />
        <Footer />
        <ScrollToTop />
      </main>
    </PageTransition>
  );
}