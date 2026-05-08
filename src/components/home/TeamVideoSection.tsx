import './homeSections.css'
import { imgTeamSectionPhoto } from '../figmaHeroAssets'

function PlayGlyphIcon() {
  return (
    <svg
      className="spg-team-hero__glyph spg-team-hero__glyph--play"
      width={48}
      height={48}
      viewBox="0 0 48 48"
      aria-hidden
    >
      <path fill="currentColor" d="M18 14L38 24L18 34V14Z" />
    </svg>
  )
}

function ArrowUpRightIcon() {
  return (
    <svg
      className="spg-team-hero__glyph spg-team-hero__glyph--arrow"
      width={74}
      height={74}
      viewBox="0 0 74 74"
      aria-hidden
    >
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M22 52L52 22M52 22H28M52 22V46"
      />
    </svg>
  )
}

export function TeamVideoSection() {
  return (
    <section className="spg-team-hero" aria-labelledby="team-video-heading">
      <div className="spg-team-hero__media">
        <img
          src={imgTeamSectionPhoto}
          alt="The Sentry Property Group team."
          className="spg-team-hero__photo"
          width={1384}
          height={779}
          decoding="async"
        />
        <div className="spg-team-hero__gradient" aria-hidden />
      </div>
      <div className="spg-layout spg-team-hero__layout">
        <div className="spg-team-hero__copy">
          <h2 id="team-video-heading" className="spg-team-hero__title">
            <span className="spg-team-hero__title-plain">Meet our </span>
            <span className="spg-team-hero__title-accent">amazing team.</span>
          </h2>
          <p className="spg-team-hero__lede">
            Get to know the people behind Sentry — the team bringing care, experience, and
            follow-through to every project.
          </p>
        </div>
        <div className="spg-team-hero__controls">
          <button type="button" className="spg-team-hero__play" aria-label="Play team video">
            <PlayGlyphIcon />
          </button>
          <span className="spg-team-hero__arrow" aria-hidden>
            <ArrowUpRightIcon />
          </span>
        </div>
      </div>
      <p className="visually-hidden">
        Video playback can be connected when a hosted video URL is available.
      </p>
    </section>
  )
}
