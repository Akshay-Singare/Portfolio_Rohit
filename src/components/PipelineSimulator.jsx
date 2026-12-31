import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BellRing,
  CheckCircle2,
  FileSearch,
  Loader2,
  Mail,
  Play,
  RotateCcw,
  ShieldCheck,
  Terminal,
  UserCheck,
  Workflow,
  Zap,
} from 'lucide-react';
import { profile } from '../data/profile';

const ICON_MAP = {
  Mail,
  FileSearch,
  ShieldCheck,
  Workflow,
  BellRing,
  Zap,
  Terminal,
  UserCheck,
};

function getTimestamp(date = new Date()) {
  return date.toTimeString().slice(0, 8);
}

export default function PipelineSimulator() {
  const workflows = profile.heroWorkflows;
  const [workflowIndex, setWorkflowIndex] = useState(0);
  const current = workflows[workflowIndex];

  const [activeIndex, setActiveIndex] = useState(-1);
  const [completedCount, setCompletedCount] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState([
    { time: 'ready', text: 'Pipeline idle. Click "Run Bot" to simulate execution.', type: 'idle' },
  ]);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const switchWorkflow = (idx) => {
    if (idx === workflowIndex) return;
    clearTimers();
    setWorkflowIndex(idx);
    setIsRunning(false);
    setActiveIndex(-1);
    setCompletedCount(0);
    setSelectedIndex(0);
    setLogs([
      {
        time: 'ready',
        text: `Loaded ${workflows[idx].label} blueprint. Click "Run Bot" to execute.`,
        type: 'idle',
      },
    ]);
  };

  const runSimulation = () => {
    if (isRunning) return;
    clearTimers();
    const { nodes } = current;
    setIsRunning(true);
    setCompletedCount(0);
    setActiveIndex(0);
    setSelectedIndex(0);
    setLogs([
      {
        time: getTimestamp(),
        text: `AE_Agent_01 picked up ${current.label} workflow...`,
        type: 'accent',
      },
    ]);

    let elapsed = 0;
    nodes.forEach((node, idx) => {
      const startTimer = window.setTimeout(() => {
        setActiveIndex(idx);
        setSelectedIndex(idx);
        setLogs((prev) => [
          ...prev.slice(-2),
          { time: getTimestamp(), text: `Executing [${node.name}]...`, type: 'accent' },
        ]);
      }, elapsed);
      timersRef.current.push(startTimer);

      elapsed += node.durationMs;

      const doneTimer = window.setTimeout(() => {
        setCompletedCount(idx + 1);
        setLogs((prev) => [
          ...prev.slice(-2),
          { time: getTimestamp(), text: node.log, type: 'ok' },
        ]);

        if (idx === nodes.length - 1) {
          setActiveIndex(-1);
          setIsRunning(false);
          setLogs((prev) => [
            ...prev.slice(-2),
            {
              time: getTimestamp(),
              text: `Completed in ${(elapsed / 1000).toFixed(2)}s — Status: SUCCESS`,
              type: 'ok',
            },
          ]);
        }
      }, elapsed);
      timersRef.current.push(doneTimer);
    });
  };

  const resetSimulation = () => {
    clearTimers();
    setIsRunning(false);
    setActiveIndex(-1);
    setCompletedCount(0);
    setLogs([
      { time: 'ready', text: 'Pipeline reset. Click "Run Bot" to simulate again.', type: 'idle' },
    ]);
  };

  const selectedNode = current.nodes[selectedIndex] || current.nodes[0];
  const progressPct = Math.round((completedCount / current.nodes.length) * 100);
  const allDone = completedCount === current.nodes.length && !isRunning;

  return (
    <motion.div
      className="glass-card pipeline-card"
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.7, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Interactive AutomationEdge workflow simulator"
    >
      <div className="pipeline-card__topbar">
        <div className="pipeline-card__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <span className="pipeline-card__title">{current.title}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          {allDone && (
            <button
              type="button"
              className="pipeline-run-btn"
              onClick={resetSimulation}
              aria-label="Reset bot simulation"
              title="Reset"
            >
              <RotateCcw size={12} />
            </button>
          )}
          <button
            type="button"
            className="pipeline-run-btn"
            onClick={runSimulation}
            disabled={isRunning}
          >
            {isRunning ? <Loader2 size={12} className="spin" /> : <Play size={12} />}
            {isRunning ? 'Running' : 'Run Bot'}
          </button>
        </div>
      </div>

      <div className="pipeline-tabs" role="tablist" aria-label="Choose workflow blueprint">
        {workflows.map((wf, idx) => (
          <button
            key={wf.id}
            type="button"
            role="tab"
            aria-selected={idx === workflowIndex}
            className={`pipeline-tab ${idx === workflowIndex ? 'pipeline-tab--active' : ''}`}
            onClick={() => switchWorkflow(idx)}
          >
            {wf.label}
          </button>
        ))}
      </div>

      <div className="pipeline-progress" aria-label={`Workflow progress ${progressPct}%`}>
        <motion.div
          className="pipeline-progress__bar"
          initial={false}
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        />
      </div>

      <div className="pipeline-flow">
        {current.nodes.map((node, index) => {
          const Icon = ICON_MAP[node.icon] || Workflow;
          const isActive = activeIndex === index;
          const isDone = index < completedCount;
          const isSelected = selectedIndex === index;

          return (
            <div key={`${current.id}-${node.id}`}>
              <motion.div
                role="button"
                tabIndex={0}
                onClick={() => setSelectedIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedIndex(index);
                  }
                }}
                whileHover={{ x: 3 }}
                className={`pipeline-node ${isActive ? 'pipeline-node--active' : ''} ${
                  isDone ? 'pipeline-node--done' : ''
                } ${isSelected ? 'pipeline-node--selected' : ''}`}
              >
                <div className="pipeline-node__icon">
                  {isDone ? <CheckCircle2 size={18} /> : <Icon size={18} />}
                </div>
                <div>
                  <div className="pipeline-node__name">{node.name}</div>
                  <div className="pipeline-node__meta">{node.tool}</div>
                </div>
                <span className="pipeline-node__status">
                  {isActive ? 'ACTIVE' : isDone ? 'DONE' : `0${index + 1}`}
                </span>
              </motion.div>

              {index < current.nodes.length - 1 && (
                <div
                  className="pipeline-connector"
                  aria-hidden="true"
                  style={isDone ? { background: 'rgba(16, 185, 129, 0.55)' } : undefined}
                >
                  {!isDone && (
                    <motion.div
                      className="pipeline-connector__packet"
                      animate={{ y: [0, 20] }}
                      transition={{
                        duration: isActive ? 0.5 : 1.75,
                        repeat: Infinity,
                        delay: index * 0.25,
                        ease: 'linear',
                      }}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="pipeline-terminal" aria-live="polite">
        <div
          style={{
            fontSize: '0.68rem',
            color: '#94a3b8',
            borderBottom: '1px solid rgba(148,163,184,0.14)',
            paddingBottom: '0.35rem',
            marginBottom: '0.25rem',
          }}
        >
          <strong style={{ color: '#e2e8f0' }}>{selectedNode.name}:</strong> {selectedNode.detail}
        </div>
        {logs.map((entry, idx) => (
          <div key={`${entry.time}-${idx}`} className="pipeline-terminal__line">
            <span className="pipeline-terminal__time">[{entry.time}]</span>
            <span
              className={
                entry.type === 'ok'
                  ? 'pipeline-terminal__ok'
                  : entry.type === 'accent'
                  ? 'pipeline-terminal__accent'
                  : ''
              }
            >
              {entry.text}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
