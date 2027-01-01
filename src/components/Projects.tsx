import { FaGithub } from 'react-icons/fa';
import { ProjectDiagram } from './ProjectDiagram';
import { Section } from './Section';

type Project = {
  title: string;
  description: string;
  points: string[];
  stack: string[];
  flow: string[];
  /** Public repository URL. Leave empty to hide the GitHub button. */
  github: string;
};

const featured = {
  title: 'ERC-3643 Security Tokenization Platform',
  description:
    'A permissioned security token, based on ERC-3643, where every transfer is checked against on-chain identity and compliance rules before it goes through.',
  stack: ['Solidity', 'Foundry', 'OpenZeppelin', 'Ethereum'],
  flow: ['Investor', 'Security Token', 'Identity Registry', 'Compliance Verification'],
  outcomes: [
    { label: 'Transfer allowed', ok: true },
    { label: 'Transfer rejected', ok: false },
  ],
  github: '', // TODO: add the public repository URL
  details: [
    {
      title: 'Identity & registries',
      items: [
        'Identity Registry links each investor wallet to an on-chain identity and country.',
        'Claim Topics Registry defines the claims a holder needs, such as KYC and AML.',
        'Trusted Issuers Registry lists who may issue those claims.',
      ],
    },
    {
      title: 'Compliance rules',
      items: [
        'Country allowlist for eligible investors.',
        'Maximum holding enforced per investor, not per wallet.',
        'Permissioned transfers: an unverified receiver is rejected.',
      ],
    },
    {
      title: 'Access control & issuer operations',
      items: [
        'Separate Owner and Agent roles.',
        'Minting, burning, freezing and unfreezing.',
        'Forced transfer and wallet recovery for legal or lost-key cases.',
      ],
    },
    {
      title: 'Testing & security',
      items: [
        '508 passing Foundry tests across unit, fuzz, invariant and integration suites.',
        'Threat model, static analysis and known deviations documented.',
        'Academic implementation: not externally audited and not fully ERC-3643 compliant.',
      ],
    },
  ],
};

const projects: Project[] = [
  {
    title: 'Simera – PoW Crowdfunding',
    description:
      'Decentralized crowdfunding where creators submit proof of work and pass a donor vote before withdrawing funds.',
    points: [
      'Votes are weighted by the amount each donor contributed.',
      'Each withdrawal request is capped at 35% of the initial goal.',
      'A failed vote opens refunds to donors.',
    ],
    stack: ['Solidity', 'Hardhat', 'React', 'ethers.js', 'IPFS', 'Ethereum Sepolia'],
    flow: ['Donate', 'Submit proof', 'Donor vote', 'Withdraw or refund'],
    github: 'https://github.com/SomaSekharMarella/Project-Simera',
  },
  {
    title: 'AgriTrace',
    description:
      'Blockchain-based agricultural supply chain management system providing transparency and traceability across agricultural products.',
    points: [
      'Follows produce through the farm-to-consumer journey.',
      'Records supply chain activity on-chain for participants to check.',
    ],
    stack: ['Solidity', 'React', 'Ethereum'],
    flow: ['Farm', 'Supply chain', 'On-chain record', 'Consumer'],
    github: 'https://github.com/SomaSekharMarella/Supply-Chain',
  },
  {
    title: 'RAG-Based Project Knowledge Assistant',
    description:
      'A Retrieval-Augmented Generation application that answers questions about a project from its own repositories, source files and documents.',
    points: [
      'Builds a knowledge base from uploaded project content.',
      'Retrieves the relevant passages for each question.',
      'Generates answers in the context of that project.',
    ],
    stack: ['Retrieval-Augmented Generation'],
    flow: ['Upload files', 'Knowledge base', 'Retrieve content', 'Contextual answer'],
    github: '', // TODO: add the public repository URL
  },
];

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technology stack">
      {items.map((t) => (
        <li key={t} className="tag">
          {t}
        </li>
      ))}
    </ul>
  );
}

function GitHubLink({ url, title }: { url: string; title: string }) {
  if (!url) return null;
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn--ghost project__link"
      aria-label={`${title} on GitHub`}
    >
      <FaGithub aria-hidden />
      GitHub
    </a>
  );
}

export function Projects() {
  return (
    <Section id="projects" className="projects">
      <div className="container">
        <h2 className="section-heading">Projects</h2>
        <p className="section-sub">Smart contract systems and applied engineering work</p>

        <article className="card project project--featured">
          <div className="project__main">
            <p className="mono-label">Featured project · Based on ERC-3643</p>
            <h3 className="project__title">{featured.title}</h3>
            <p className="project__desc">{featured.description}</p>
            <Tags items={featured.stack} />
            <GitHubLink url={featured.github} title={featured.title} />
          </div>
          <ProjectDiagram steps={featured.flow} outcomes={featured.outcomes} vertical />
          <div className="project__details">
            {featured.details.map(({ title, items }) => (
              <details key={title}>
                <summary>{title}</summary>
                <ul className="bullets">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </article>

        <div className="projects__grid">
          {projects.map((p) => (
            <article key={p.title} className="card project">
              <ProjectDiagram steps={p.flow} />
              <h3 className="project__title">{p.title}</h3>
              <p className="project__desc">{p.description}</p>
              <ul className="bullets">
                {p.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <Tags items={p.stack} />
              <GitHubLink url={p.github} title={p.title} />
            </article>
          ))}
        </div>
      </div>
    </Section>
  );
}
