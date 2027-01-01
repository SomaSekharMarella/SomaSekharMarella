import { Section } from './Section';

const education = [
  {
    school: 'Koneru Lakshmaiah University, Guntur',
    course: 'B.Tech in Computer Science and Engineering',
    period: '2023 – Present',
    measure: 'CGPA',
    score: '9.63/10',
  },
  {
    school: 'Sri Chaitanya Junior College',
    course: 'Intermediate (MPC)',
    period: '2021 – 2023',
    measure: 'Percentage',
    score: '93%',
  },
  {
    school: 'Sri Chaitanya High School',
    course: 'SSC',
    period: '2021',
    measure: 'Percentage',
    score: '100%',
  },
];

export function Education() {
  return (
    <Section id="education" className="education">
      <div className="container">
        <h2 className="section-heading">Education</h2>
        <p className="section-sub">Academic background</p>
        <ol className="education__list">
          {education.map((e) => (
            <li key={e.school} className="education__item">
              <span className="education__period">{e.period}</span>
              <div className="education__body card">
                <div>
                  <h3 className="card-title">{e.school}</h3>
                  <p className="education__course">{e.course}</p>
                </div>
                <p className="education__score">
                  <span>{e.measure}</span>
                  <strong>{e.score}</strong>
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
