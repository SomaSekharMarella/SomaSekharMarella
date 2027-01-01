type ProjectDiagramProps = {
  steps: string[];
  /** Final branch of the flow, e.g. allowed / rejected */
  outcomes?: { label: string; ok: boolean }[];
  vertical?: boolean;
};

/** Small architecture flow shown on project cards. */
export function ProjectDiagram({ steps, outcomes, vertical = false }: ProjectDiagramProps) {
  return (
    <ol className={`flow ${vertical ? 'flow--vertical' : ''}`} aria-label="How it works">
      {steps.map((step) => (
        <li key={step} className="flow__step">
          {step}
        </li>
      ))}
      {outcomes && (
        <li className="flow__outcomes">
          {outcomes.map(({ label, ok }) => (
            <span key={label} className={`flow__outcome ${ok ? 'flow__outcome--ok' : ''}`}>
              <span aria-hidden>{ok ? '✓' : '✕'}</span> {label}
            </span>
          ))}
        </li>
      )}
    </ol>
  );
}
