import catSvg from '../assets/images/cat.svg';
import '../styles/animations.css';

export default function DancingCat({ isPlaying, speedMultiplier }) {
  const duration = `${0.8 * speedMultiplier}s`;
  const shadowDuration = `${0.4 * speedMultiplier}s`;

  const catStyle = {
    animationDuration: duration,
    animationPlayState: isPlaying ? 'running' : 'paused',
  };

  const shadowStyle = {
    animationDuration: shadowDuration,
    animationPlayState: isPlaying ? 'running' : 'paused',
  };

  return (
    <div className="cat-stage">
      <div className="sparkles">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="sparkle"
            style={{
              animationDelay: `${i * 0.15}s`,
              animationPlayState: isPlaying ? 'running' : 'paused',
            }}
          />
        ))}
      </div>

      <div className="cat-wrapper" style={catStyle}>
        <img
          src={catSvg}
          alt="Dancing Cat"
          className="cat-image"
          draggable={false}
        />
        <div className="cat-glow" style={catStyle} />
      </div>

      <div className="cat-shadow" style={shadowStyle} />

      <div className="music-notes">
        {['♪', '♫', '♩', '♬', '♪'].map((note, i) => (
          <span
            key={i}
            className="music-note"
            style={{
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${1.5 * speedMultiplier}s`,
              animationPlayState: isPlaying ? 'running' : 'paused',
              left: `${10 + i * 20}%`,
            }}
          >
            {note}
          </span>
        ))}
      </div>
    </div>
  );
}
