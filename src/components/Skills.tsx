import type { IconType } from 'react-icons';
import {
  FaAws,
  FaChalkboardTeacher,
  FaCode,
  FaComments,
  FaCubes,
  FaFileContract,
  FaGlobe,
  FaHammer,
  FaHardHat,
  FaInfinity,
  FaJava,
  FaServer,
  FaSyncAlt,
  FaUsers,
  FaUserTie,
} from 'react-icons/fa';
import {
  SiC,
  SiDocker,
  SiEthereum,
  SiGit,
  SiGithub,
  SiJenkins,
  SiKubernetes,
  SiMysql,
  SiPostman,
  SiPython,
  SiReact,
  SiSolidity,
  SiSpringboot,
} from 'react-icons/si';
import { Section } from './Section';

type Skill = [name: string, Icon: IconType];
type SkillGroup = { title: string; sets: { label?: string; items: Skill[] }[] };

// Brand logos only for the brand itself; neutral icons where the library has none
const groups: SkillGroup[] = [
  {
    title: 'Programming Languages',
    sets: [
      {
        items: [
          ['Java', FaJava],
          ['C', SiC],
          ['Python', SiPython],
          ['Solidity', SiSolidity],
        ],
      },
    ],
  },
  {
    title: 'Technologies',
    sets: [
      {
        label: 'Blockchain',
        items: [
          ['Blockchain', FaCubes],
          ['Smart Contracts', FaFileContract],
          ['Remix', FaCode],
        ],
      },
      {
        label: 'Backend',
        items: [
          ['Backend Development', FaServer],
          ['Spring Boot', SiSpringboot],
          ['MySQL', SiMysql],
        ],
      },
      {
        label: 'Web & delivery',
        items: [
          ['Web Development', FaGlobe],
          ['React.js', SiReact],
          ['DevOps', FaInfinity],
        ],
      },
    ],
  },
  {
    title: 'Tools & Platforms',
    sets: [
      {
        label: 'Blockchain',
        items: [
          ['Ethereum', SiEthereum],
          ['Hardhat', FaHardHat],
          ['Foundry', FaHammer],
        ],
      },
      {
        label: 'Cloud & DevOps',
        items: [
          ['AWS', FaAws],
          ['Docker', SiDocker],
          ['Kubernetes', SiKubernetes],
          ['Jenkins', SiJenkins],
        ],
      },
      {
        label: 'Workflow',
        items: [
          ['Git', SiGit],
          ['GitHub', SiGithub],
          ['Postman', SiPostman],
        ],
      },
    ],
  },
  {
    title: 'Interests & Soft Skills',
    sets: [
      {
        items: [
          ['Building scalable decentralized applications (DApps)', FaCubes],
          ['Communication', FaComments],
          ['Leadership', FaUserTie],
          ['Team Collaboration', FaUsers],
          ['Mentoring', FaChalkboardTeacher],
          ['Adaptability', FaSyncAlt],
        ],
      },
    ],
  },
];

export function Skills() {
  return (
    <Section id="skills" className="skills">
      <div className="container">
        <h2 className="section-heading">Technical Skills</h2>
        <p className="section-sub">Languages, technologies and tools, grouped by where I use them</p>
        <div className="skills__rows card">
          {groups.map((group) => (
            <div key={group.title} className="skills__row">
              <h3 className="card-title">{group.title}</h3>
              <div className="skills__sets">
                {group.sets.map(({ label, items }) => (
                  <div key={label ?? group.title} className="skills__set">
                    {label && <h4 className="mono-label">{label}</h4>}
                    <ul className="skills__list">
                      {items.map(([name, Icon]) => (
                        <li key={name} className="skills__item">
                          <Icon className="skills__icon" aria-hidden />
                          {name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
