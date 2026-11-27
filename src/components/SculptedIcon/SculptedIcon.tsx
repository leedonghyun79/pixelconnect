import { useId } from 'react';
import { CodeXml, Layers3, LayoutTemplate, MousePointer2, NotebookPen, PenTool, Wrench } from 'lucide-react';
import styles from './SculptedIcon.module.css';

const shapes = {
  planning: Layers3,
  design: PenTool,
  development: CodeXml,
  website: LayoutTemplate,
  landing: MousePointer2,
  care: Wrench,
  insights: NotebookPen,
};

interface SculptedIconProps {
  kind: keyof typeof shapes;
  size?: number;
  className?: string;
}

export default function SculptedIcon({ kind, size = 72, className = '' }: SculptedIconProps) {
  const id = useId();
  const shapeId = `${id}-shape`;
  const goldId = `${id}-gold`;
  const Icon = shapes[kind];

  return (
    <svg className={`${styles.icon} ${className}`} width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" focusable="false" data-sculpted-icon={kind}>
      <defs>
        <linearGradient id={goldId} x1="2" y1="0" x2="22" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#fff0bc" />
          <stop offset=".35" stopColor="#ffd16c" />
          <stop offset=".7" stopColor="#e9a72d" />
          <stop offset="1" stopColor="#ffdb89" />
        </linearGradient>
        <g id={shapeId}><Icon width={24} height={24} stroke="inherit" strokeWidth={2.7} /></g>
      </defs>
      <g transform="translate(4 6) skewY(-10)">
        {[6, 5, 4, 3, 2, 1].map(layer => (
          <use key={layer} href={`#${shapeId}`} transform={`translate(${layer * .3} ${layer * .4})`} stroke={layer > 3 ? '#99621b' : '#c58622'} />
        ))}
        <use href={`#${shapeId}`} stroke={`url(#${goldId})`} />
      </g>
    </svg>
  );
}
