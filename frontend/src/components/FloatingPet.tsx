import { useEffect, useMemo, useState } from 'react';

type PetAction = 'idle' | 'wave' | 'happy-jump' | 'shy' | 'thinking' | 'cheer' | 'sleepy' | 'surprised' | 'pointing' | 'dance' | 'sit' | 'heart';

const petMessages: Record<PetAction, string> = {
  idle: '欢迎回来，今天也要闪闪发光。',
  wave: '嗨，要不要看看最新内容？',
  'happy-jump': '今天状态超棒，继续加油。',
  shy: '被你发现啦，我会乖乖陪着你。',
  thinking: '让我想想，灵感马上就来。',
  cheer: '冲呀，作品集会越来越好。',
  sleepy: '夜深了，也要记得休息。',
  surprised: '哇，这里有新发现。',
  pointing: '可以从这里继续浏览喔。',
  dance: '来点轻快的创作节奏。',
  sit: '我先坐一会儿陪你。',
  heart: '收到你的喜欢啦。'
};

const clickActions: PetAction[] = ['wave', 'heart', 'cheer', 'dance', 'thinking', 'surprised', 'pointing'];

export function FloatingPet() {
  const [action, setAction] = useState<PetAction>('idle');
  const [isMinimized, setIsMinimized] = useState(false);

  const imageSrc = useMemo(() => `/pet/${action}.png`, [action]);

  useEffect(() => {
    if (action === 'idle' || isMinimized) {
      return undefined;
    }

    const timer = window.setTimeout(() => setAction('idle'), 3600);
    return () => window.clearTimeout(timer);
  }, [action, isMinimized]);

  useEffect(() => {
    if (isMinimized) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setAction((current) => (current === 'idle' ? 'sit' : current));
    }, 18000);

    return () => window.clearInterval(timer);
  }, [isMinimized]);

  const playRandomAction = () => {
    const nextActions = clickActions.filter((item) => item !== action);
    setAction(nextActions[Math.floor(Math.random() * nextActions.length)]);
  };

  if (isMinimized) {
    return (
      <button className="pet-mini" onClick={() => setIsMinimized(false)} aria-label="展开桌宠">
        <img src="/pet/idle.png" alt="展开桌宠" />
      </button>
    );
  }

  return (
    <div className="pet-widget" onMouseEnter={() => setAction('shy')} onMouseLeave={() => setAction('idle')}>
      <div className="pet-bubble">
        <span>{petMessages[action]}</span>
        <button type="button" onClick={() => setIsMinimized(true)} aria-label="最小化桌宠">
          ×
        </button>
      </div>
      <button className="pet-character" onClick={playRandomAction} aria-label="互动小宠物">
        <img src={imageSrc} alt="互动小宠物" draggable={false} />
      </button>
    </div>
  );
}
