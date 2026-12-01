import { Globe2, MessagesSquare, Check } from 'lucide-react';
import type { CampaignSnapshotDto } from './FoundersInitiativeView';
import styles from './InitiativeArticle.module.css';

export default function InitiativeOfferCards({ campaign }: { campaign: CampaignSnapshotDto }) {
  const freeAvailable = campaign.isActive && !campaign.isExpired && campaign.freeRemaining > 0;
  const discoveryAvailable = campaign.isActive && !campaign.isExpired && campaign.discoveryRemaining > 0;
  return (
    <>
    <div className={styles.offers} aria-label="Launch offers">
      <div className={`${styles.offer} ${styles.featuredOffer}`}>
        <div className={styles.offerTop}><span className={styles.offerIcon}><Globe2 size={21} strokeWidth={1.5} /></span><span className={styles.offerLabel}>Selected business initiative</span></div>
        <h2>Start with a website.</h2>
        <div className={styles.price}>Free<span>design &amp; development</span></div>
        <p>Up to 5 standard pages. A responsive experience built around your business.</p>
        <span className={styles.availability}><Check size={15} />{freeAvailable ? `${campaign.freeRemaining} of ${campaign.freeProjectCapacity} slot available` : 'Selected slot allocated · Waitlist open'}</span>
        <a className={styles.primaryAction} href="#apply-free">{freeAvailable ? 'Apply for Free Website' : 'Join Free Website Waitlist'}</a>
        <small>Domain, hosting &amp; third-party costs are separate.</small>
      </div>
      <div className={styles.offer}>
        <div className={styles.offerTop}><span className={styles.offerIcon}><MessagesSquare size={21} strokeWidth={1.5} /></span><span className={styles.offerLabel}>Professional consultation</span></div>
        <h2>Give your idea a plan.</h2>
        <div className={styles.price}>₹{campaign.discoveryPrice}<span>website &amp; business consultation</span></div>
        <p>A focused conversation about your goals, project scope, technology, and estimated cost.</p>
        <span className={styles.availability}><Check size={15} />{discoveryAvailable ? `${campaign.discoveryRemaining} of ${campaign.discoveryCapacity} slots available` : 'Initial slots filled · Custom quote open'}</span>
        <a className={styles.secondaryAction} href={discoveryAvailable ? '#apply-consultation' : '#apply-custom'}>{discoveryAvailable ? `Request ₹${campaign.discoveryPrice} Consultation` : 'Request Custom Quotation'}</a>
        <small>For the first eligible applicants. Written terms apply.</small>
      </div>
    </div>
    <div className={styles.customProject}>
      <div><span className={styles.offerLabel}>Have a bigger project in mind?</span><strong>Let’s build around your business.</strong><p>Websites, applications, and automation, scoped for your goals.</p></div>
      <a className={styles.primaryAction} href="#apply-custom">Discuss My Project</a>
    </div>
    </>
  );
}
