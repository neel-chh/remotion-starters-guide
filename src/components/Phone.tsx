import type {ReactNode} from 'react';

export const Phone = ({children}: {children: ReactNode}) => (
  <div
    style={{
      width: 430,
      height: 830,
      borderRadius: 66,
      backgroundColor: '#000000',
      padding: 14,
      boxShadow: '0 40px 90px rgba(0, 0, 0, 0.22)',
    }}
  >
    <div
      style={{
        height: '100%',
        boxSizing: 'border-box',
        borderRadius: 52,
        overflow: 'hidden',
        backgroundColor: 'white',
        color: '#000000',
        padding: '64px 32px 32px',
      }}
    >
      {children}
    </div>
  </div>
);
