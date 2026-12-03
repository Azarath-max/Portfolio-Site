import "./BackgroundMotion.css";

export default function BackgroundMotion() {
  return (
    <div className="bg-motion" aria-hidden="true">
      <span className="bg-motion-orb bg-motion-orb--one" />
      <span className="bg-motion-orb bg-motion-orb--two" />
      <span className="bg-motion-orb bg-motion-orb--three" />
    </div>
  );
}
