import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHeader from '@/components/PageHeader/PageHeader';
import CtaSection from '@/components/CtaSection/CtaSection';
import { services } from '@/data/services';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
    const { slug, subSlug } = await params;
    const service = services.find(s => s.slug === slug);
    const subService = service?.subServices?.find(sub => sub.slug === subSlug);

    if (!service || !subService) {
        return {
            title: 'Service Not Found',
        };
    }

    return {
        title: `${subService.title} | ${service.title} | Bonding Concepts`,
        description: subService.description,
    };
}

export default async function SubServiceDetail({ params }) {
    const { slug, subSlug } = await params;
    const service = services.find(s => s.slug === slug);
    const subService = service?.subServices?.find(sub => sub.slug === subSlug);

    if (!service || !subService) {
        notFound();
    }

    return (
        <div>
            <PageHeader
                title={subService.title}
                subtitle={`Part of our ${service.title} Services`}
            />

            <div className="container" style={{ padding: '4rem 1rem' }}>
                <div className={styles.breadcrumb}>
                    <Link href="/services">Services</Link> &gt;
                    <Link href={`/services/${service.slug}`}>{service.title}</Link> &gt;
                    <span>{subService.title}</span>
                </div>

                <div className={styles.content}>
                    <div className={styles.mainContent}>
                        <h2>Overview</h2>
                        <p className={styles.description}>{subService.description}</p>

                        <div className={styles.infoBox}>
                            <h3>Why Choose This Service?</h3>
                            <p>
                                As a specialized offering under our <strong>{service.title}</strong> division,
                                <strong> {subService.title}</strong> is executed with the same level of precision and
                                expertise that Bonding Concepts is known for.
                            </p>
                            <ul>
                                <li><strong>Expert Execution:</strong> Performed by specialists in this specific field.</li>
                                <li><strong>Quality Materials:</strong> We use only the best materials for long-lasting results.</li>
                                <li><strong>Guaranteed Satisfaction:</strong> We ensure the work meets your exact requirements.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <CtaSection
                title={`Need ${subService.title}?`}
                description="Contact us today for a free consultation and quote."
                btnText="Request Quote"
            />
        </div>
    );
}
