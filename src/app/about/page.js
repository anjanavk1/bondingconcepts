import PageHeader from '@/components/PageHeader/PageHeader';
import CtaSection from '@/components/CtaSection/CtaSection';
import styles from './page.module.css';

export const metadata = {
    title: 'About Us | Bonding Concepts',
    description: 'Learn about Bonding Concepts, a leading technical services company in Dubai.',
};

const ValueCard = ({ title, description, iconPath }) => (
    <div className={styles.valueCard}>
        <div className={styles.valueIcon}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                {iconPath}
            </svg>
        </div>
        <h3 className={styles.valueTitle}>{title}</h3>
        <p className={styles.valueDesc}>{description}</p>
    </div>
);

export default function About() {
    return (
        <div>
            <PageHeader title="About Us" subtitle="Building Integrity & Trust" />

            {/* Who We Are */}
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.textContent}>
                            <span className={styles.subtitle}>Who We Are</span>
                            <h2 className={styles.title}>Premier Technical Services Partner in Dubai</h2>
                            <p className={styles.description}>
                                Bonding Concepts is a leading technical services provider based in Dubai, UAE.
                                We specialize in delivering comprehensive maintenance, installation, and contracting solutions
                                tailored for both residential and commercial properties.
                            </p>
                            <p className={styles.description}>
                                Our team of skilled professionals brings years of experience and a commitment to excellence
                                to every project. From minor repairs to major renovations, we ensure precision, quality,
                                and timely delivery.
                            </p>
                        </div>
                        <div className={styles.imageContainer}>
                            <img src="/images/about-team.jpg" alt="Our Team of Professionals" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Values */}
            <section className={`${styles.section} ${styles.bgLight}`}>
                <div className="container">
                    <div className={`${styles.grid} ${styles.gridReverse}`}>
                        <div className={styles.textContent}>
                            <span className={styles.subtitle}>Our Mission</span>
                            <h2 className={styles.title}>Exceeding Expectations Through Quality</h2>
                            <p className={styles.description}>
                                Our mission is to provide reliable, high-quality technical services that enhance the safety,
                                efficiency, and aesthetics of your space. We strive to build long-lasting relationships
                                with our clients based on trust and superior performance.
                            </p>
                            <p className={styles.description}>
                                We believe in a client-first approach, ensuring that we listen to your needs and
                                deliver solutions that truly add value to your property.
                            </p>
                        </div>
                        <div className={styles.imageContainer}>
                            <img src="/images/about-mission.jpg" alt="Planning and Execution" />
                        </div>
                    </div>

                    <div className={styles.valuesGrid}>
                        <ValueCard
                            title="Quality Assurance"
                            description="We adhere to the highest standards of workmanship in every task we undertake."
                            iconPath={<path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />}
                        />
                        <ValueCard
                            title="Integrity"
                            description="Honesty and transparency are the pillars of our business operations."
                            iconPath={<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z" />}
                        />
                        <ValueCard
                            title="Reliability"
                            description="You can count on us to be there when you need us, delivering on time, every time."
                            iconPath={<path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z" />}
                        />
                        <ValueCard
                            title="Safety First"
                            description="We prioritize the safety of our team and your property above all else."
                            iconPath={<path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z" />}
                        />
                    </div>
                </div>
            </section>

            {/* Safety Commitment */}
            <section className={styles.section}>
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.textContent}>
                            <span className={styles.subtitle}>Safety Protocols</span>
                            <h2 className={styles.title}>Uncompromised Safety Standards</h2>
                            <p className={styles.description}>
                                Safety is not just a policy at Bonding Concepts; it's a culture. We strictly adhere to
                                international health and safety regulations to ensure a risk-free environment for our
                                staff and clients.
                            </p>
                            <p className={styles.description}>
                                Regular training, proper equipment, and strict site protocols allow us to execute
                                complex technical tasks with confidence and security.
                            </p>
                        </div>
                        <div className={styles.imageContainer}>
                            <img src="/images/about-safety.jpg" alt="Safety Equipment and Standards" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Full Width CTA */}
            <CtaSection
                title="Ready to Start Your Project?"
                description="Contact us today for a free consultation and let's bring your vision to life."
                btnText="Get in Touch"
            />
        </div>
    );
}
