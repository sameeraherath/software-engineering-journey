import { motion } from 'framer-motion';
import { projectItemId, readmeUrl, topicId, type Stage } from '../data/stages';
import type { Progress } from '../hooks/useProgress';

type Props = {
  stage: Stage;
  progress: Progress;
  onClose: () => void;
};

// The panel that opens when you click a camp.
// Side panel on desktop, bottom sheet on phone (see .panel in theme.css).
export function StagePanel({ stage, progress, onClose }: Props) {
  const pct = Math.round(progress.stagePct(stage) * 100);

  return (
    <motion.aside
      className="panel"
      role="dialog"
      aria-labelledby="panel-title"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <header className="panel-head">
        <div>
          <p className="eyebrow">
            Stage {stage.num} · {stage.camp} · {stage.altitude.toLocaleString()} m
            {stage.optional && ' · optional'}
          </p>
          <h2 id="panel-title">{stage.title}</h2>
          <p className="tagline">{stage.tagline}</p>
        </div>
        <button className="icon-btn" onClick={onClose} aria-label="Close panel">
          ✕
        </button>
      </header>

      <div className="panel-progress" aria-label={`${pct}% done`}>
        <div className="panel-progress-bar" style={{ width: `${pct}%` }} />
        <span>{pct}%</span>
      </div>

      <div className="panel-body">
        <section>
          <h3>{stage.id === '01-javascript' ? 'Sections' : 'Topics'}</h3>
          <ul className="checks">
            {stage.topics.map((t, i) => (
              <Check
                key={t}
                label={t}
                checked={progress.done.has(topicId(stage, i))}
                onChange={() => progress.toggle(topicId(stage, i))}
              />
            ))}
          </ul>
        </section>

        <section>
          <h3>{stage.projects.length > 1 ? 'Projects' : 'Project'}</h3>
          {stage.projects.map((proj, p) => (
            <div className="project" key={proj.name}>
              <h4>🎒 {proj.name}</h4>
              <p>{proj.goal}</p>
              <ul className="checks">
                {proj.doneWhen.map((d, i) => (
                  <Check
                    key={d}
                    label={d}
                    checked={progress.done.has(projectItemId(stage, p, i))}
                    onChange={() => progress.toggle(projectItemId(stage, p, i))}
                  />
                ))}
              </ul>
            </div>
          ))}
        </section>

        {stage.apply && (
          <p className="apply-note">💼 {stage.apply}: after this stage you can start applying.</p>
        )}

        <a className="readme-link" href={readmeUrl(stage)} target="_blank" rel="noreferrer">
          Open the README on GitHub ↗
        </a>
      </div>
    </motion.aside>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <li>
      <label className={checked ? 'check is-done' : 'check'}>
        <input type="checkbox" checked={checked} onChange={onChange} />
        <span className="box" aria-hidden="true">
          {checked ? '✓' : ''}
        </span>
        <span>{label}</span>
      </label>
    </li>
  );
}
