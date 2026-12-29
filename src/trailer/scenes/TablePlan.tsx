import {interpolateColors, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {FeatureScene} from '../../components/FeatureScene';
import type {TrailerProps} from '../schema';

type Table = {x: number; y: number; seats: 2 | 4; bookedAt?: number; time?: string};

// bookedAt = frame at which the reservation arrives. Tables without it stay free.
const TABLES: Table[] = [
  {x: 70, y: 70, seats: 4, bookedAt: 30, time: '18:00'},
  {x: 345, y: 70, seats: 2},
  {x: 620, y: 70, seats: 4, bookedAt: 60, time: '19:30'},
  {x: 70, y: 330, seats: 2, bookedAt: 75, time: '18:30'},
  {x: 345, y: 330, seats: 4, bookedAt: 45, time: '19:00'},
  {x: 620, y: 330, seats: 2, bookedAt: 90, time: '20:00'},
];

const Seat = ({color, side}: {color: string; side: 'top' | 'bottom' | 'left' | 'right'}) => {
  const horizontal = side === 'top' || side === 'bottom';
  return (
    <div
      style={{
        position: 'absolute',
        [side]: -20,
        [horizontal ? 'left' : 'top']: 40,
        width: horizontal ? 80 : 14,
        height: horizontal ? 14 : 80,
        borderRadius: 7,
        backgroundColor: color,
      }}
    />
  );
};

const TableShape = ({table, primaryColor}: {table: Table; primaryColor: string}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const booked =
    table.bookedAt === undefined
      ? 0
      : spring({frame, fps, delay: table.bookedAt, config: {damping: 200}, durationInFrames: 12});
  const color = interpolateColors(booked, [0, 1], ['#DADADA', primaryColor]);
  const sides = table.seats === 4 ? (['top', 'bottom', 'left', 'right'] as const) : (['top', 'bottom'] as const);

  return (
    <div
      style={{
        position: 'absolute',
        left: table.x,
        top: table.y,
        width: 160,
        height: 160,
        borderRadius: 28,
        backgroundColor: color,
        scale: String(1 + 0.12 * Math.sin(booked * Math.PI)),
        color: 'white',
        fontSize: 36,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {sides.map((side) => (
        <Seat key={side} side={side} color={color} />
      ))}
      <span style={{opacity: booked}}>{table.time}</span>
    </div>
  );
};

export const TablePlan = ({tables, primaryColor}: Pick<TrailerProps, 'tables' | 'primaryColor'>) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const toast = spring({frame, fps, delay: 105, config: {damping: 15}});

  return (
    <FeatureScene title={tables.title} text={tables.text} background="#F7F7F7" color="#000000">
      <div
        style={{
          position: 'relative',
          width: 850,
          height: 560,
          borderRadius: 40,
          backgroundColor: 'white',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.08)',
        }}
      >
        {TABLES.map((table) => (
          <TableShape key={`${table.x}-${table.y}`} table={table} primaryColor={primaryColor} />
        ))}
        <div
          style={{
            position: 'absolute',
            right: 36,
            bottom: -48,
            backgroundColor: '#000000',
            color: 'white',
            borderRadius: 28,
            padding: '26px 38px',
            fontSize: 34,
            fontWeight: 500,
            scale: String(toast),
          }}
        >
          {tables.toast}
        </div>
      </div>
    </FeatureScene>
  );
};
