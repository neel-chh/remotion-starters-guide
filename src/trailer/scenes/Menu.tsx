import {interpolate, useCurrentFrame} from 'remotion';
import {FeatureScene} from '../../components/FeatureScene';
import {Phone} from '../../components/Phone';
import type {TrailerProps} from '../schema';

const START = 45; // first language change
const HOLD = 32; // frames per language

export const Menu = ({menu, primaryColor}: Pick<TrailerProps, 'menu' | 'primaryColor'>) => {
  const frame = useCurrentFrame();
  const last = menu.languages.length - 1;
  const index = Math.min(last, Math.max(0, Math.floor((frame - START) / HOLD) + 1));
  const current = menu.languages[index];

  // Frames since this language appeared. The first one is simply there.
  const age = index === 0 ? 99 : frame - (START + (index - 1) * HOLD);
  const opacity = interpolate(age, [0, 8], [0, 1], {extrapolateRight: 'clamp'});

  return (
    <FeatureScene title={menu.title} text={menu.text} background="#F7F7F7" color="#000000">
      <Phone>
        <div style={{display: 'flex', gap: 12}}>
          {menu.languages.map(({code}, i) => (
            <div
              key={code}
              style={{
                borderRadius: 22,
                padding: '10px 22px',
                fontSize: 26,
                fontWeight: 600,
                backgroundColor: i === index ? primaryColor : '#EDEDED',
                color: i === index ? 'white' : '#606060',
              }}
            >
              {code}
            </div>
          ))}
        </div>
        <div style={{opacity}}>
          <div style={{fontSize: 44, fontWeight: 600, marginTop: 40}}>{current.heading}</div>
          {current.dishes.map((dish) => (
            <div key={dish} style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 30}}>
              <div
                style={{
                  width: 92,
                  height: 92,
                  flexShrink: 0,
                  borderRadius: 24,
                  backgroundColor: '#DCE8FF',
                }}
              />
              <div style={{fontSize: 29, fontWeight: 500, lineHeight: 1.25}}>{dish}</div>
            </div>
          ))}
        </div>
      </Phone>
    </FeatureScene>
  );
};
