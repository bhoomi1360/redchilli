import Image from 'next/image';
import SectionTitle from '@/components/SectionTitle/SectionTitle';
import styles from './About.module.css';

const values = [
  { icon: '❤️', title: 'Passion for Food', desc: 'Every dish is a labor of love, crafted with care by our experienced chefs.' },
  { icon: '🌿', title: 'Fresh Ingredients', desc: 'We source the freshest produce and finest spices daily for authentic taste.' },
  { icon: '👨‍👩‍👧‍👦', title: 'Family Friendly', desc: 'A welcoming atmosphere where families and friends create cherished memories.' },
];

export default function AboutPage() {
  return (
    <div className={styles.aboutPage} id="about-page">
      <div className={styles.aboutContainer}>
        {/* About Hero */}
        <div className={styles.aboutHero}>
          <div className={styles.aboutHeroContent}>
            <span className={styles.aboutBadge}>🌶️ About Us</span>
            <h1 className={styles.aboutTitle}>
              Where Flavor Meets <span className={styles.aboutTitleRed}>Tradition</span>
            </h1>
            <p className={styles.aboutText}>
              Red Chilli Restaurant is a vibrant dining destination known for its rich flavors and warm hospitality. 
              Established with a passion for serving high-quality North Indian and Indo-Chinese cuisine, it offers 
              a perfect blend of taste, hygiene, and affordability.
            </p>
            <p className={styles.aboutText}>
              It is a favorite spot for families and friends — a place where every meal becomes a memory, 
              and every guest is treated like family.
            </p>
          </div>
          <div className={styles.aboutImageWrapper}>
            <Image
              src="/images/hero-bg.png"
              alt="Red Chilli Restaurant interior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>

        {/* Our Story */}
        <div className={styles.ourStory} id="our-story">
          <div className={styles.storyGrid}>
            <div className={styles.storyImageWrapper}>
              <Image
                src="/images/specialty-dishes.png"
                alt="Our signature dishes"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                style={{ objectFit: 'cover' }}
              />
            </div>
            <div className={styles.storyContent}>
              <h3>Our <span>Story</span></h3>
              <p className={styles.storyText}>
                Founded in 2018, Red Chilli started as a small outlet with a big dream — to serve food that 
                brings people together. What began as a modest kitchen with a handful of recipes has grown 
                into a popular dining destination known across the city.
              </p>
              <p className={styles.storyText}>
                Our journey has been fueled by one simple belief: consistent quality and delicious food 
                can transform any meal into a celebration. Today, we proudly serve hundreds of happy 
                customers every day.
              </p>
              <div className={styles.storyYear}>
                <span className={styles.storyYearNum}>2018</span>
                <span className={styles.storyYearLabel}>Year<br />Founded</span>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className={styles.values}>
          <SectionTitle
            subtitle="Our Values"
            title="What Drives"
            titleHighlight="Us"
            description="The principles that guide every decision we make and every dish we serve."
          />
          <div className={styles.valuesGrid}>
            {values.map((item, index) => (
              <div className={styles.valueCard} key={index}>
                <span className={styles.valueIcon}>{item.icon}</span>
                <h3 className={styles.valueTitle}>{item.title}</h3>
                <p className={styles.valueDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
