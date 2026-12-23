import React from 'react';

interface HeartBurstProps {
  burstKey: number;
}

const BURST_HEARTS = [
  { id: 1, left: '16%', top: '76%', bx: '-42px', by: '-290px', br: '-22deg', dur: '2.4s', delay: '0s', size: 18, color: '#EBBAC2' },
  { id: 2, left: '26%', top: '80%', bx: '-18px', by: '-340px', br: '18deg', dur: '2.6s', delay: '0.12s', size: 14, color: '#F6D88C' },
  { id: 3, left: '36%', top: '74%', bx: '24px', by: '-310px', br: '-14deg', dur: '2.2s', delay: '0.05s', size: 22, color: '#F7DBE0' },
  { id: 4, left: '46%', top: '78%', bx: '-32px', by: '-380px', br: '24deg', dur: '2.7s', delay: '0.18s', size: 16, color: '#E5B75C' },
  { id: 5, left: '52%', top: '76%', bx: '14px', by: '-350px', br: '-20deg', dur: '2.5s', delay: '0.08s', size: 24, color: '#EBBAC2' },
  { id: 6, left: '60%', top: '80%', bx: '38px', by: '-320px', br: '16deg', dur: '2.3s', delay: '0.14s', size: 15, color: '#FAF2E6' },
  { id: 7, left: '68%', top: '74%', bx: '-22px', by: '-360px', br: '-26deg', dur: '2.6s', delay: '0.04s', size: 20, color: '#F6D88C' },
  { id: 8, left: '78%', top: '78%', bx: '32px', by: '-300px', br: '22deg', dur: '2.4s', delay: '0.16s', size: 17, color: '#EBBAC2' },
  { id: 9, left: '84%', top: '72%', bx: '-16px', by: '-280px', br: '-12deg', dur: '2.2s', delay: '0.22s', size: 14, color: '#F7DBE0' },
  { id: 10, left: '42%', top: '84%', bx: '48px', by: '-400px', br: '28deg', dur: '2.8s', delay: '0.2s', size: 19, color: '#C98290' },
  { id: 11, left: '56%', top: '82%', bx: '-46px', by: '-390px', br: '-24deg', dur: '2.7s', delay: '0.1s', size: 18, color: '#F6D88C' },
  { id: 12, left: '30%', top: '82%', bx: '12px', by: '-330px', br: '14deg', dur: '2.5s', delay: '0.24s', size: 16, color: '#EBBAC2' },
];

export const HeartBurst: React.FC<HeartBurstProps> = ({ burstKey }) => {
  if (burstKey === 0) return null;

  return (
    <div
      key={burstKey}
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
      aria-hidden="true"
    >
      {BURST_HEARTS.map((h) => (
        <svg
          key={h.id}
          viewBox="0 0 24 24"
          width={h.size}
          height={h.size}
          className="animate-heart-burst absolute"
          style={
            {
              left: h.left,
              top: h.top,
              '--bx': h.bx,
              '--by': h.by,
              '--br': h.br,
              '--bdur': h.dur,
              '--bdelay': h.delay,
              filter: `drop-shadow(0 0 8px ${h.color}99)`,
            } as React.CSSProperties
          }
          fill={h.color}
        >
          <path d="M12 20.4C12 20.4 3.5 15.1 3.5 8.8C3.5 5.9 5.7 3.8 8.3 3.8C10 3.8 11.4 4.7 12 6.1C12.6 4.7 14 3.8 15.7 3.8C18.3 3.8 20.5 5.9 20.5 8.8C20.5 15.1 12 20.4 12 20.4Z" />
        </svg>
      ))}
    </div>
  );
};
