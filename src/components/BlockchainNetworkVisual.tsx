import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { FaPause, FaPlay } from 'react-icons/fa';

/**
 * "The life of a transaction": a node sends a transaction to a smart contract, which
 * validates it; it enters a new block, the block links to the previous one by hash,
 * and confirmation spreads through the network.
 *
 * One `step` counter drives the whole scene. Reduced motion shows the final step, still.
 */
const STEPS = [
  'Transaction created',
  'Sent to smart contract',
  'Contract validates',
  'Added to a new block',
  'Linked by hash',
  'Confirmed by the network',
];
const LAST = STEPS.length - 1;
const STEP_MS = 1900;

const CHECKS = ['signature', 'state', 'rules'];

/** Oldest first; each block's `prev` is the hash of the block before it. */
const BLOCKS = [
  { x: 76, y: 390, prev: '0x5e1b', hash: '0x71c4' },
  { x: 200, y: 328, prev: '0x71c4', hash: '0x9f3a' },
  { x: 324, y: 266, prev: '0x9f3a', hash: '0xb27d' },
  { x: 448, y: 204, prev: '0xb27d', hash: '0xe806' },
];
const W = 46; // half width of a block
const H = 23; // half height of its top face
const D = 52; // height of its sides

const ORIGIN = { x: 44, y: 112 };
const NODES = [
  { x: 528, y: 84 },
  { x: 534, y: 318 },
  { x: 446, y: 372 },
  { x: 520, y: 446 },
  { x: 344, y: 444 },
  { x: 40, y: 262 },
];
/** Network edges, ordered by distance from the new block so confirmation spreads outward. */
const EDGES = [
  [BLOCKS[3], NODES[0]],
  [BLOCKS[3], NODES[1]],
  [NODES[1], NODES[2]],
  [NODES[1], NODES[3]],
  [NODES[2], NODES[4]],
  [NODES[2], NODES[3]],
  [ORIGIN, NODES[5]],
] as const;

function Block({ index, isNew, state }: { index: number; isNew: boolean; state: string }) {
  const { x, y, prev, hash } = BLOCKS[index];
  return (
    <g className={`viz-block ${isNew ? 'viz-block--new' : ''} ${state}`}>
      <polygon
        className="viz-block__shadow"
        points={`${x - W},${y + D + 10} ${x},${y + D + H + 10} ${x + W},${y + D + 10} ${x},${y + D - H + 10}`}
      />
      <polygon className="viz-block__left" points={`${x - W},${y} ${x},${y + H} ${x},${y + H + D} ${x - W},${y + D}`} />
      <polygon className="viz-block__right" points={`${x + W},${y} ${x},${y + H} ${x},${y + H + D} ${x + W},${y + D}`} />
      <polygon className="viz-block__top" points={`${x},${y - H} ${x + W},${y} ${x},${y + H} ${x - W},${y}`} />
      <polygon
        className="viz-block__inset"
        points={`${x},${y - H + 9} ${x + W - 18},${y} ${x},${y + H - 9} ${x - W + 18},${y}`}
      />
      {/* Text skewed onto the two visible sides */}
      <g className="viz-block__text">
        <g transform={`matrix(1 0.5 0 1 ${x - W} ${y})`}>
          <text x="6" y="21" className="viz-block__label">prev</text>
          <text x="6" y="36">{prev}</text>
        </g>
        <g transform={`matrix(1 -0.5 0 1 ${x} ${y + H})`}>
          <text x="6" y="21" className="viz-block__label">hash</text>
          <text x="6" y="36">{hash}</text>
        </g>
      </g>
    </g>
  );
}

export function BlockchainNetworkVisual() {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const running = inView && !paused && !reduceMotion;
  const now = reduceMotion ? LAST : step;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => clearInterval(timer);
  }, [running]);

  const lit = (from: number) => (now >= from ? 'is-lit' : '');

  return (
    <div className="viz" ref={ref}>
      <svg
        viewBox="0 0 570 500"
        className="viz__svg"
        role="img"
        aria-label="A transaction travels from a network node to a smart contract, is validated, enters a new block linked to the previous block by its hash, and is confirmed across the network."
      >
        {/* Network */}
        {EDGES.map(([a, b], i) => (
          <line
            key={i}
            className={`viz-edge ${lit(LAST)}`}
            style={{ transitionDelay: now === LAST ? `${i * 0.12}s` : '0s' }}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
          />
        ))}
        {NODES.map((n, i) => (
          <g
            key={i}
            className={`viz-node ${lit(LAST)}`}
            style={{ transitionDelay: now === LAST ? `${0.15 + i * 0.14}s` : '0s' }}
          >
            <circle className="viz-node__ring" cx={n.x} cy={n.y} r="13" />
            <circle className="viz-node__core" cx={n.x} cy={n.y} r="5" />
          </g>
        ))}

        {/* Transaction pathways */}
        <path className={`viz-path ${lit(1)}`} d={`M${ORIGIN.x + 20} ${ORIGIN.y}H150`} />
        <path className={`viz-path ${lit(3)}`} d="M334 112H436Q448 112 448 124V178" />

        {/* Hash links, drawn behind the blocks they join */}
        {BLOCKS.slice(1).map((b, i) => {
          const a = BLOCKS[i];
          const isNew = i === BLOCKS.length - 2;
          const line = { x1: a.x, y1: a.y + D / 2, x2: b.x, y2: b.y + D / 2 };
          return (
            <motion.line
              key={b.hash}
              className="viz-link"
              {...line}
              initial={false}
              animate={{ pathLength: isNew && now < 4 ? 0 : 1, opacity: isNew && now < 4 ? 0 : 1 }}
              transition={{ duration: isNew && now === 4 ? 0.7 : 0 }}
            />
          );
        })}

        {/* Back to front, so nearer blocks overlap farther ones */}
        {BLOCKS.map((_, i) => i)
          .reverse()
          .map((i) => {
            const isNew = i === BLOCKS.length - 1;
            return <Block key={i} index={i} isNew={isNew} state={isNew ? lit(3) : 'is-lit'} />;
          })}

        {/* Origin node */}
        <g className="viz-node is-lit">
          <circle className="viz-node__ring" cx={ORIGIN.x} cy={ORIGIN.y} r="18" />
          <circle className="viz-node__core" cx={ORIGIN.x} cy={ORIGIN.y} r="7" />
        </g>
        <text className="viz__caption" x={ORIGIN.x} y={ORIGIN.y - 30} textAnchor="middle">
          node
        </text>

        {/* Smart contract */}
        <g className={`viz-contract ${now === 1 || now === 2 ? 'is-active' : ''}`}>
          <rect className="viz-contract__shadow" x="156" y="40" width="178" height="158" rx="10" />
          <rect className="viz-contract__body" x="150" y="32" width="184" height="160" rx="10" />
          <line className="viz-contract__rule" x1="150" y1="66" x2="334" y2="66" />
          <text className="viz-contract__title" x="166" y="54">
            SmartContract
          </text>
          {CHECKS.map((check, i) => {
            const done = now >= 2;
            return (
              <g
                key={check}
                className={`viz-check ${done ? 'is-lit' : ''}`}
                style={{ transitionDelay: now === 2 ? `${0.25 + i * 0.4}s` : '0s' }}
                transform={`translate(166 ${84 + i * 34})`}
              >
                <rect className="viz-check__box" width="18" height="18" rx="4" />
                <path className="viz-check__tick" d="M4.5 9.5l3 3 6-7" />
                <text x="30" y="14">
                  {check}
                </text>
              </g>
            );
          })}
        </g>

        {/* The moving transaction */}
        {!reduceMotion && (now === 0 || now === 1) && (
          <motion.circle
            key={now}
            className="viz-tx"
            r="6"
            cx="0"
            cy="0"
            initial={{ x: ORIGIN.x, y: ORIGIN.y, opacity: now }}
            animate={{ x: now === 0 ? ORIGIN.x + 22 : 150, y: ORIGIN.y, opacity: 1 }}
            transition={{ duration: now === 0 ? 0.6 : 1.1, ease: 'easeInOut' }}
          />
        )}
        {!reduceMotion && now === 3 && (
          <motion.circle
            className="viz-tx"
            r="6"
            cx="0"
            cy="0"
            initial={{ x: 334, y: 112, opacity: 1 }}
            animate={{ x: [334, 448, 448], y: [112, 112, 196], opacity: [1, 1, 0] }}
            transition={{ duration: 1.2, times: [0, 0.55, 1], ease: 'easeInOut' }}
          />
        )}
      </svg>

      <div className="viz__bar">
        <p className="viz__status" aria-hidden>
          <span>{now + 1}/{STEPS.length}</span> {STEPS[now]}
        </p>
        {!reduceMotion && (
          <button
            type="button"
            className="navbar__icon-btn viz__toggle"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? 'Play animation' : 'Pause animation'}
          >
            {paused ? <FaPlay aria-hidden /> : <FaPause aria-hidden />}
          </button>
        )}
      </div>
    </div>
  );
}
