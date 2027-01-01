import { motion, useReducedMotion } from 'framer-motion';
import { FaDownload, FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { HiOutlineArrowDown } from 'react-icons/hi';
import { links } from '../data/links';
import { useTypingRoles } from '../hooks/useTypingRoles';
import { BlockchainNetworkVisual } from './BlockchainNetworkVisual';

const ROLES = ['Blockchain Developer', 'Backend Developer'] as const;

export function Hero() {
  const reduceMotion = useReducedMotion();
  const typed = useTypingRoles(ROLES, !reduceMotion);

  const scrollTo = (sel: string) => {
    document.querySelector(sel)?.scrollIntoView();
  };

  return (
    <section id="home" className="hero">
      <div className="hero__inner container">
        <div className="hero__grid">
          <div className="hero__col hero__col--text">
            <motion.p
              className="hero__eyebrow"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
            >
              Hello, I&apos;m
            </motion.p>
            <motion.h1
              className="hero__title"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              Soma Sekhar Marella
            </motion.h1>
            <motion.p
              className="hero__tagline"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.28 }}
            >
              {/* Screen readers get the full list once instead of each typed letter */}
              <span className="sr-only">{ROLES.join(', ')}</span>
              <span className="hero__typed" aria-hidden>
                {reduceMotion ? ROLES.join(' \u00b7 ') : typed}
                {!reduceMotion && <span className="hero__cursor">|</span>}
              </span>
            </motion.p>
            <motion.p
              className="hero__lede"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
            >
              I build scalable decentralized applications that shape the future.
            </motion.p>
            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.48 }}
            >
              <button type="button" className="btn btn--primary" onClick={() => scrollTo('#projects')}>
                View Projects
              </button>
              <a href={links.resume} download className="btn btn--ghost">
                <FaDownload aria-hidden />
                Download Resume
              </a>
            </motion.div>
            <motion.div
              className="hero__social"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.58 }}
            >
              <a
                href={links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__icon-link"
                aria-label="GitHub profile"
              >
                <FaGithub />
              </a>
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__icon-link"
                aria-label="LinkedIn profile"
              >
                <FaLinkedin />
              </a>
              <a
                href={links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__icon-link"
                aria-label="LeetCode profile"
              >
                <SiLeetcode />
              </a>
            </motion.div>
          </div>

          <div className="hero__col hero__col--visual">
            <BlockchainNetworkVisual />
          </div>
        </div>
      </div>

      <motion.button
        type="button"
        className="hero__scroll"
        onClick={() => scrollTo('#about')}
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <HiOutlineArrowDown />
      </motion.button>
    </section>
  );
}
