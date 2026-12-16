import { profile } from '../../data/profile'

export default function Signature() {
  const { viewBox, strokes } = profile.signature
  return (
    <svg
      className="signature"
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {strokes.map((stroke, i) => (
        <path
          key={i}
          d={stroke}
          pathLength="1"
          style={{ '--stroke': i, '--total': strokes.length }}
        />
      ))}
    </svg>
  )
}
