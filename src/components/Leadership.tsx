import type { IconType } from 'react-icons';
import { FaChalkboardTeacher, FaFlag, FaHandshake, FaUsers } from 'react-icons/fa';
import { Section } from './Section';

const areas: { title: string; Icon: IconType; items: string[] }[] = [
  {
    title: 'Lead',
    Icon: FaUsers,
    items: [
      'Managing club operations, leading technical initiatives, and coordinating blockchain workshops and events.',
      'Working with the blockchain team on decentralized application initiatives.',
    ],
  },
  {
    title: 'Mentor',
    Icon: FaChalkboardTeacher,
    items: [
      'Mentoring students in blockchain development and smart contracts.',
      'Mentoring juniors and helping them understand blockchain concepts.',
    ],
  },
  {
    title: 'Collaborate',
    Icon: FaHandshake,
    items: [
      'Collaborating with emerging startups to conduct technical sessions, explore project opportunities and encourage community engagement.',
    ],
  },
  {
    title: 'Hackathons',
    Icon: FaFlag,
    items: [
      'Initiated a mini hackathon at KL University.',
      'Participated in a hackathon at BITS Pilani.',
    ],
  },
];

export function Leadership() {
  return (
    <Section id="leadership" className="leadership">
      {/* Keeps old #experience links working */}
      <span id="experience" />
      <div className="container">
        <h2 className="section-heading">Leadership</h2>
        <p className="section-sub">Building a student blockchain community</p>
        <div className="card leadership__card">
          <header className="leadership__header">
            <div>
              <h3 className="project__title">President</h3>
              <p className="leadership__org">The Blockchain Hub – KL University</p>
            </div>
            <span className="tag">August 2024 – Present</span>
          </header>
          <div className="leadership__grid">
            {areas.map(({ title, Icon, items }) => (
              <div key={title}>
                <h4 className="card-title leadership__area">
                  <Icon aria-hidden />
                  {title}
                </h4>
                <ul className="bullets">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
