import { FaDownload } from 'react-icons/fa';
import { links } from '../data/links';
import { Section } from './Section';

export function ResumeSection() {
  return (
    <Section id="resume" className="resume">
      <div className="container">
        <div className="card resume__band">
          <div>
            <h2 className="section-heading">Resume</h2>
            <p className="resume__text">Education, skills, projects and leadership in one PDF.</p>
          </div>
          <a href={links.resume} download className="btn btn--primary">
            <FaDownload aria-hidden />
            Download Resume
          </a>
        </div>
      </div>
    </Section>
  );
}
