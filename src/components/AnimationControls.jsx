import '../styles/controls.css';

export default function AnimationControls({ isPlaying, toggle, speed, changeSpeed }) {
  return (
    <div className="controls">
      <button
        className={`btn-toggle ${isPlaying ? 'playing' : 'paused'}`}
        onClick={toggle}
        aria-label={isPlaying ? '애니메이션 정지' : '애니메이션 시작'}
      >
        <span className="btn-icon">{isPlaying ? '⏸' : '▶'}</span>
        <span className="btn-text">{isPlaying ? '정지' : '시작'}</span>
      </button>

      <div className="speed-controls" role="group" aria-label="애니메이션 속도">
        <span className="speed-label">속도</span>
        {['slow', 'normal', 'fast'].map((s) => (
          <button
            key={s}
            className={`btn-speed ${speed === s ? 'active' : ''}`}
            onClick={() => changeSpeed(s)}
            aria-pressed={speed === s}
          >
            {s === 'slow' ? '🐌 느리게' : s === 'normal' ? '😺 보통' : '🚀 빠르게'}
          </button>
        ))}
      </div>
    </div>
  );
}
