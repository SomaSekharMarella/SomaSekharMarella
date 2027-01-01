import { Section } from './Section';

const facts = [
  { label: 'Blockchain', value: 'Solidity, Ethereum, smart contracts, dApps' },
  { label: 'Backend', value: 'Java, Spring Boot, MySQL' },
  { label: 'Cloud', value: 'AWS Certified: Cloud Practitioner, Solutions Architect' },
  { label: 'Leadership', value: 'President, The Blockchain Hub' },
];

export function About() {
  return (
    <Section id="about" className="about">
      <div className="container">
        <h2 className="section-heading">About</h2>
        <p className="section-sub">Blockchain first, with the backend to support it</p>
        <div className="about__grid">
          <div className="about__text">
            <p className="about__lead">
              I am a B.Tech student specializing in Computer Science and Engineering with a strong
              interest in Blockchain and Web3 development. My technical expertise primarily focuses
              on smart contract development, Ethereum, decentralized applications and
              blockchain-based solutions.
            </p>
            <p>
              Alongside blockchain development, I have hands-on experience in backend development
              using Java and Spring Boot, building structured applications and integrating
              relational databases.
            </p>
            <p>
              I also have knowledge of cloud computing and AWS, supported by professional AWS
              certifications. I am interested in scalable system architecture, secure application
              development and modern cloud technologies.
            </p>
            <p>
              As the President of The Blockchain Hub at KL University, I lead technical initiatives,
              organise workshops and mentor students in blockchain development.
            </p>
            <p>
              My primary career ambition is to become a Blockchain Developer, contributing to the
              development of secure, transparent and scalable decentralized applications that solve
              real-world problems.
            </p>
          </div>
          <dl className="about__facts card">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
