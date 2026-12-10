import "./ScrollCue.css";

type ScrollCueProps = {
  targetId: string;
  label: string;
};

export default function ScrollCue({ targetId, label }: ScrollCueProps) {
  return (
    <a className="scroll-cue" href={`#${targetId}`}>
      <span>{label}</span>
      <span aria-hidden="true">↓</span>
    </a>
  );
}
