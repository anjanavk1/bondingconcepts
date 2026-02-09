import PageHeader from '@/components/PageHeader/PageHeader';
import CtaSection from '@/components/CtaSection/CtaSection';
import ServiceCard from '@/components/ServiceCard/ServiceCard';
import { services } from '@/data/services';
import styles from './page.module.css';

export const metadata = {
    title: 'Our Services | Bonding Concepts',
    description: 'Explore our comprehensive range of technical services including plastering, painting, cleaning, and more.',
};

export default function Services() {
    return (
        <div>
            <PageHeader title="Our Services" subtitle="Expert Technical Solutions for Every Need" />

            {/* Intro Section */}
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.introContainer}>
                        <span className={styles.subtitle}>Comprehensive Solutions</span>
                        <h2 className={styles.title}>All Your Maintenance Needs Under One Roof</h2>
                        <p className={styles.description}>
                            At Bonding Concepts, we offer a diverse portfolio of technical services designed to maintain
                            and enhance the value of your property. From routine maintenance to complex installations,
                            our team of experts delivers quality and reliability every step of the way.
                        </p>
                    </div>

                    <div className={styles.grid}>
                        {services.map((service) => (
                            <ServiceCard
                                key={service.id}
                                title={service.title}
                                description={service.description}
                                slug={service.slug}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className={`${styles.section} ${styles.bgDark}`}>
                <div className="container">
                    <div className={styles.introContainer} style={{ marginBottom: '3rem' }}>
                        <span className={styles.subtitle}>Why Choose Us</span>
                        <h2 className={styles.title} style={{ color: 'white' }}>The Bonding Concepts Advantage</h2>
                    </div>

                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <div className={styles.featureIcon}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />
                                </svg>
                            </div>
                            <h3 className={styles.featureTitle}>Certified Experts</h3>
                            <p className={styles.featureDesc}>Our team consists of highly trained and certified professionals for every trade.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <div className={styles.featureIcon}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                                </svg>
                            </div>
                            <h3 className={styles.featureTitle}>On-Time & Reliable</h3>
                            <p className={styles.featureDesc}>We value your time and ensure all projects are completed within the agreed schedule.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <div className={styles.featureIcon}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z" />
                                </svg>
                            </div>
                            <h3 className={styles.featureTitle}>Transparent Pricing</h3>
                            <p className={styles.featureDesc}>No hidden costs. We provide clear, detailed quotes before starting any work.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <div className={styles.featureIcon}>
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                                </svg>
                            </div>
                            <h3 className={styles.featureTitle}>Quality Guaranteed</h3>
                            <p className={styles.featureDesc}>We stand by our work with warranties and a commitment to your satisfaction.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Process */}
            <section className={`${styles.section} ${styles.bgLight}`}>
                <div className="container">
                    <div className={styles.introContainer}>
                        <span className={styles.subtitle}>How We Work</span>
                        <h2 className={styles.title}>Simple & Efficient Process</h2>
                        <p className={styles.description}>We've streamlined our workflow to ensure a hassle-free experience for you.</p>
                    </div>

                    <div className={styles.processSteps}>
                        <div className={styles.stepItem}>
                            <div className={styles.stepNumber}>1</div>
                            <h3 className={styles.stepTitle}>Consultation</h3>
                            <p className={styles.stepDesc}>Contact us to discuss your requirements and schedule a site visit.</p>
                        </div>
                        <div className={styles.stepItem}>
                            <div className={styles.stepNumber}>2</div>
                            <h3 className={styles.stepTitle}>Assessment & Quote</h3>
                            <p className={styles.stepDesc}>We assess the job and provide a transparent, detailed quotation.</p>
                        </div>
                        <div className={styles.stepItem}>
                            <div className={styles.stepNumber}>3</div>
                            <h3 className={styles.stepTitle}>Execution</h3>
                            <p className={styles.stepDesc}>Our skilled team carries out the work to the highest standards.</p>
                        </div>
                        <div className={styles.stepItem}>
                            <div className={styles.stepNumber}>4</div>
                            <h3 className={styles.stepTitle}>Completion</h3>
                            <p className={styles.stepDesc}>We inspect the work and ensure your complete satisfaction.</p>
                        </div>
                    </div>
                </div>
            </section>

            <CtaSection
                title="Have a Custom Project?"
                description="We offer tailored solutions for specific requirements. Let's discuss your needs."
                btnText="Contact Us Today"
            />
        </div>
    );
}
