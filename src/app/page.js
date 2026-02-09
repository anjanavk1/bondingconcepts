import Link from 'next/link';
import Hero from '@/components/Hero/Hero';
import CtaSection from '@/components/CtaSection/CtaSection';
import ServiceCard from '@/components/ServiceCard/ServiceCard';
import Button from '@/components/Button/Button';
import { services } from '@/data/services';
import styles from './page.module.css';

export default function Home() {
  // Get top 3 services
  const featuredServices = services.slice(0, 3);

  return (
    <div className={styles.page}>

      <Hero />

      {/* Floating Stats Section */}
      <section className={styles.statsSection} data-animate>
        <div className="container">
          <div className={styles.statsGrid}>
            <div className={styles.statItem} data-animate>
              <span className={styles.statNumber}>10+</span>
              <span className={styles.statLabel}>Years Experience</span>
            </div>
            <div className={styles.statItem} data-animate>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Projects Completed</span>
            </div>
            <div className={styles.statItem} data-animate>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Expert Team</span>
            </div>
            <div className={styles.statItem} data-animate>
              <span className={styles.statNumber}>24/7</span>
              <span className={styles.statLabel}>Support Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className={styles.section} data-animate>
        <div className="container">
          <div className={styles.aboutContainer}>
            <div className={styles.aboutContent} data-animate>
              <span className={styles.sectionSubtitle}>Who We Are</span>
              <h2 className={styles.sectionTitle}>Leading Technical Services in Dubai</h2>
              <p className={styles.sectionDesc}>
                Bonding Concepts is more than just a maintenance company; we are your partners in preserving the value and beauty of your property.
                With over a decade of experience, our certified professionals deliver comprehensive solutions ranging from
                plastering and painting to complex electromechanical installations.
              </p>
              <div style={{ marginTop: '2rem' }}>
                <Button href="/about" variant="primary">Read Our Story</Button>
              </div>
            </div>
            <div className={styles.aboutImage} data-animate>
              <img src="/images/about-team.jpg" alt="Our Team" className={styles.aboutImg} />
              <div className={styles.experienceBadge}>
                <span className={styles.years}>10</span>
                <span className={styles.expText}>Years of<br />Excellence</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className={`${styles.section} ${styles.bgLight}`} data-animate>
        <div className="container">
          <div className={styles.sectionHeader} data-animate>
            <span className={styles.sectionSubtitle}>What We Do</span>
            <h2 className={styles.sectionTitle}>Our Core Services</h2>
            <p className={styles.sectionDesc}>Expert solutions tailored to your specific needs.</p>
          </div>

          <div className={styles.servicesGrid}>
            {featuredServices.map((service) => (
              <div key={service.id} data-animate>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  slug={service.slug}
                />
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: '3rem' }} data-animate>
            <Button href="/services" variant="secondary">View All Services</Button>
          </div>
        </div>
      </section>

      {/* Recent Projects Gallery */}
      <section className={`${styles.section} ${styles.bgDark}`} data-animate>
        <div className="container">
          <div className={styles.sectionHeader} data-animate>
            <span className={styles.sectionSubtitle}>Portfolio</span>
            <h2 className={styles.sectionTitle} style={{ color: 'white' }}>Recent Projects</h2>
            <p className={styles.sectionDesc} style={{ color: '#aaa' }}>A glimpse of our quality workmanship.</p>
          </div>

          <div className={styles.projectsGrid}>
            <div className={styles.projectItem} data-animate>
              <img src="/images/project1.jpg" alt="Luxury Villa Renovation" className={styles.projectImg} />
              <div className={styles.projectOverlay}>
                <h3 className={styles.projectTitle}>Luxury Villa Renovation</h3>
                <span className={styles.projectCat}>Interior & Exterior</span>
              </div>
            </div>
            <div className={styles.projectItem} data-animate>
              <img src="/images/project2.jpg" alt="Commercial Office Fitout" className={styles.projectImg} />
              <div className={styles.projectOverlay}>
                <h3 className={styles.projectTitle}>Office Fitout</h3>
                <span className={styles.projectCat}>Commercial</span>
              </div>
            </div>
            <div className={styles.projectItem} data-animate>
              <img src="/images/project3.jpg" alt="Industrial Maintenance" className={styles.projectImg} />
              <div className={styles.projectOverlay}>
                <h3 className={styles.projectTitle}>Industrial Maintenance</h3>
                <span className={styles.projectCat}>Mechanical</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.section} data-animate>
        <div className="container">
          <div className={styles.sectionHeader} data-animate>
            <span className={styles.sectionSubtitle}>Testimonials</span>
            <h2 className={styles.sectionTitle}>What Clients Say</h2>
          </div>

          <div className={styles.testimonialsGrid}>
            <div className={styles.testimonialCard} data-animate>
              <span className={styles.quoteIcon}>&ldquo;</span>
              <p className={styles.quoteText}>
                The team at Bonding Concepts transformed our villa. The painting and plastering work was flawless, and they left the place spotless.
              </p>
              <div className={styles.clientInfo}>
                <div className={styles.clientAvatar}>S</div>
                <div>
                  <span className={styles.clientName}>Sarah Jenkins</span>
                  <span className={styles.clientRole}>Homeowner</span>
                </div>
              </div>
            </div>
            <div className={styles.testimonialCard} data-animate>
              <span className={styles.quoteIcon}>&ldquo;</span>
              <p className={styles.quoteText}>
                We rely on them for all our office maintenance needs. Their response time is incredible, and the quality of work is always top-notch.
              </p>
              <div className={styles.clientInfo}>
                <div className={styles.clientAvatar}>M</div>
                <div>
                  <span className={styles.clientName}>Mohammed Al-Fayed</span>
                  <span className={styles.clientRole}>CEO, TechCorp</span>
                </div>
              </div>
            </div>
            <div className={styles.testimonialCard} data-animate>
              <span className={styles.quoteIcon}>&ldquo;</span>
              <p className={styles.quoteText}>
                Professional, transparent, and reliable. I highly recommend Bonding Concepts for any renovation or maintenance project.
              </p>
              <div className={styles.clientInfo}>
                <div className={styles.clientAvatar}>J</div>
                <div>
                  <span className={styles.clientName}>James Wilson</span>
                  <span className={styles.clientRole}>Property Manager</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <CtaSection
        title="Ready to Transform Your Space?"
        description="Get in touch with us today for a free consultation and quote."
        btnText="Contact Us Now"
      />

    </div>
  );
}
