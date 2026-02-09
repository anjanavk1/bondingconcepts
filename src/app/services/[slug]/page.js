import { notFound } from 'next/navigation';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader/PageHeader';
import Button from '@/components/Button/Button';
import CtaSection from '@/components/CtaSection/CtaSection';
import ServiceCard from '@/components/ServiceCard/ServiceCard';
import { services } from '@/data/services';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const service = services.find((s) => s.slug === slug);
    if (!service) return { title: 'Service Not Found' };

    return {
        title: `${service.title} | Bonding Concepts`,
        description: service.fullDescription || service.description,
    };
}

// generateStaticParams removed to force dynamic rendering in dev
// export function generateStaticParams() { ... }

export default async function ServiceDetail({ params }) {
    const { slug } = await params; // Await params for Next.js 15+
    console.log('ServiceDetail slug:', slug);

    // Debug: Check if services are loaded
    if (!services || services.length === 0) {
        console.error('CRITICAL: Services array is empty or undefined!');
    } else {
        console.log('Available slugs:', services.map(s => s.slug).join(', '));
    }

    const service = services.find((s) => s.slug === slug);

    if (service) {
        console.log('Found service:', service.title);
    } else {
        console.error('Service NOT FOUND for slug:', slug);
        console.log('Comparison check:', services.map(s => `'${s.slug}' === '${slug}' -> ${s.slug === slug}`));
    }


    if (!service) {
        notFound();
    }

    // Get related services (3 random services excluding current one)
    const relatedServices = services
        .filter((s) => s.id !== service.id)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);

    return (
        <div>
            <PageHeader
                title={service.title}
                subtitle={service.description}
            />

            <div className="container" style={{ padding: '4rem 1rem' }}>
                {/* Overview Section */}
                <div className={styles.content}>
                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>Overview</h2>
                        <p className={styles.overview}>{service.fullDescription}</p>
                    </section>

                    {/* Features Section */}
                    {/* Sub-Services Section */}
                    {service.subServices && service.subServices.length > 0 && (
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Our Services</h2>
                            <div className={styles.featuresGrid}>
                                {service.subServices.map((sub) => (
                                    <Link
                                        href={`/services/${service.slug}/${sub.slug}`}
                                        key={sub.id}
                                        className={styles.featureCard}
                                    >
                                        <div className={styles.featureHeader}>
                                            <div className={styles.featureIcon}>✓</div>
                                            <h3 className={styles.featureTitle}>{sub.title}</h3>
                                        </div>
                                        <p>{sub.description}</p>
                                        <div className={styles.learnMore}>Learn More &rarr;</div>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Benefits Section */}
                    {service.benefits && service.benefits.length > 0 && (
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Why Choose Our {service.title}?</h2>
                            <ul className={styles.benefitsList}>
                                {service.benefits.map((benefit, index) => (
                                    <li key={index} className={styles.benefitItem}>
                                        <span className={styles.benefitIcon}>★</span>
                                        {benefit}
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {/* Process Section */}
                    {service.process && service.process.length > 0 && (
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Our Process</h2>
                            <div className={styles.processSteps}>
                                {service.process.map((step, index) => (
                                    <div key={index} className={styles.processStep}>
                                        <div className={styles.stepNumber}>{String(index + 1).padStart(2, '0')}</div>
                                        <p className={styles.stepText}>{step}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* Applications Section */}
                    {service.applications && service.applications.length > 0 && (
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Common Applications</h2>
                            <div className={styles.applicationsGrid}>
                                {service.applications.map((application, index) => (
                                    <div key={index} className={styles.applicationCard}>
                                        {application}
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {/* CTA Section */}
                    {/* CTA Section */}
                    <CtaSection
                        title="Ready to Get Started?"
                        description={`Contact us today for a free consultation and quote for ${service.title}.`}
                        btnText="Request a Free Quote"
                    />

                    {/* Related Services */}
                    {relatedServices.length > 0 && (
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Related Services</h2>
                            <div className={styles.relatedGrid}>
                                {relatedServices.map((relatedService) => (
                                    <ServiceCard
                                        key={relatedService.id}
                                        title={relatedService.title}
                                        description={relatedService.description}
                                        slug={relatedService.slug}
                                    />
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            </div>
        </div>
    );
}
