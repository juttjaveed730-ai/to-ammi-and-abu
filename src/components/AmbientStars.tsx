import React from 'react';

interface Mote {
  id: number;
  left: string;
  top: string;
  size: number;
  dur: string;
  delay: string;
  driftX: string;
  kind: 'dot' | 'star' | 'heart';
  color: string;
}

const MOTES: Mote[] = [
  { id: 1, left: '6%', top: '34%', size: 3, dur: '14s', delay: '0s', driftX: '14px', kind: 'dot', color: '#F6D88C' },
  { id: 2, left: '12%', top: '72%', size: 11, dur: '17s', delay: '2s', driftX: '-12px', kind: 'heart', color: '#EBBAC2' },
  { id: 3, left: '21%', top: '24%', size: 9, dur: '15s', delay: '4s', driftX: '16px', kind: 'star', color: '#F6D88C' },
  { id: 4, left: '32%', top: '78%', size: 3, dur: '16s', delay: '1.5s', driftX: '-12px', kind: 'dot', color: '#EBBAC2' },
  { id: 5, left: '46%', top: '18%', size: 10, dur: '19s', delay: '3.2s', driftX: '8px', kind: 'star', color: '#F6D88C' },
  { id: 6, left: '56%', top: '64%', size: 10, dur: '16s', delay: '5s', driftX: '-14px', kind: 'heart', color: '#F7DBE0' },
  { id: 7, left: '68%', top: '26%', size: 8, dur: '18s', delay: '0.8s', driftX: '12px', kind: 'star', color: '#F6D88C' },
  { id: 8, left: '77%', top: '74%', size: 12, dur: '17s', delay: '6s', driftX: '-8px', kind: 'heart', color: '#EBBAC2' },
  { id: 9, left: '86%', top: '38%', size: 9, dur: '20s', delay: '2.6s', driftX: '-15px', kind: 'star', color: '#F6D88C' },
  { id: 10, left: '93%', top: '66%', size: 3, dur: '15s', delay: '4.4s', driftX: '10px', kind: 'dot', color: '#F6D88C' },
  { id: 11, left: '40%', top: '48%', size: 2.5, dur: '16s', delay: '7s', driftX: '9px', kind: 'dot', color: '#F7DBE0' },
  { id: 12, left: '81%', top: '18%', size: 2.5, dur: '14s', delay: '1s', driftX: '-11px', kind: 'dot', color: '#EBBAC2' },
];

export const AmbientStars: React.FC = () => {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {MOTES.map((mote) => (
        <span
          key={mote.id}
          className="animate-mote-drift absolute"
          style={
            {
              left: mote.left,
              top: mote.top,
              '--dur': mote.dur,
              '--delay': mote.delay,
              '--drift-x': mote.driftX,
            } as React.CSSProperties
          }
        >
          {mote.kind === 'star' ? (
            <svg
              width={mote.size}
              height={mote.size}
              viewBox="0 0 24 24"
              fill="none"
              className="opacity-70"
            >
              <path
                d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
                fill={mote.color}
              />
            </svg>
          ) : mote.kind === 'heart' ? (
            <svg
              width={mote.size}
              height={mote.size}
              viewBox="0 0 24 24"
              fill={mote.color}
              className="opacity-55"
              style={{ filter: `drop-shadow(0 0 6px ${mote.color}88)` }}
            >
              <path d="M12 20.4C12 20.4 3.5 15.1 3.5 8.8C3.5 5.9 5.7 3.8 8.3 3.8C10 3.8 11.4 4.7 12 6.1C12.6 4.7 14 3.8 15.7 3.8C18.3 3.8 20.5 5.9 20.5 8.8C20.5 15.1 12 20.4 12 20.4Z" />
            </svg>
          ) : (
            <span
              className="block rounded-full"
              style={{
                width: `${mote.size}px`,
                height: `${mote.size}px`,
                backgroundColor: mote.color,
                boxShadow: `0 0 8px ${mote.color}aa`,
              }}
            />
          )}
        </span>
      ))}
    </div>
  );
};
