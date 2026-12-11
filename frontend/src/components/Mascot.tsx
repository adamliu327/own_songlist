import { useRef } from 'react';
import { BotAvatar, type AvatarAction, type BotAvatarElement } from '@bot-avatar/react';

// 头像包放在 public/ 里按地址加载，不打进 JS 包：里面全是图片，将近 300 KB
const PACK_URL = '/avatars/my-avatar.json';
const ACTIONS: AvatarAction[] = ['nod', 'happy', 'shake'];

/** 固定在右下角的头像，跟着整页的鼠标转头；点一下做个动作 */
export function Mascot() {
  const avatar = useRef<BotAvatarElement>(null);
  const next = useRef(0);

  const play = () => {
    avatar.current?.play(ACTIONS[next.current]);
    next.current = (next.current + 1) % ACTIONS.length;
  };

  // 纯装饰，读屏软件跳过它；点击只是彩蛋，不需要键盘入口
  return (
    <div className="mascot" aria-hidden="true" onClick={play}>
      <BotAvatar ref={avatar} pack={PACK_URL} track="page" />
    </div>
  );
}
