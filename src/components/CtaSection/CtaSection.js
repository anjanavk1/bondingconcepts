import Link from 'next/link';
import styles from './CtaSection.module.css';

const CtaSection = ({
    title = "Ready to Start Your Project?",
    description = "Contact us today to discuss your requirements and get a free quote.",
    btnText = "Contact Us",
    btnLink = "/contact"
}) => {
    return (
        <section className={styles.section}>
            <div className="container">
                <h2 className={styles.title}>{title}</h2>
                <p className={styles.description}>{description}</p>
                <Link href={btnLink} className={styles.ctaBtn}>
                    {btnText}
                </Link>
            </div>
        </section>
    );
};

export default CtaSection;
