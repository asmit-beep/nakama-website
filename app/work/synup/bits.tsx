import {PREVIEW} from './copy';
import {LOGO, type EngineId, engineOf} from './data';

export function Flag({note}: {note?: string}) {
  if (!PREVIEW) return null;
  return (
    <span className="sy-flag">
      CONFIRM
      {note ? <span className="sy-flag-note">{note}</span> : null}
    </span>
  );
}

const AIM_MARK = '/work/engines/ai-sparkle.svg';

export function Mark({id, lazy = false, separate = false}: {id: EngineId; lazy?: boolean; separate?: boolean}) {
  const eng = engineOf(id);
  const spark = separate && id === 'aim';
  return (
    <img
      className={!spark && eng.logo !== 'google' ? 'mk lite' : 'mk'}
      src={spark ? AIM_MARK : LOGO[eng.logo]}
      alt={separate ? eng.name : ''}
      width={18}
      height={18}
      loading={lazy ? 'lazy' : undefined}
      decoding="async"
    />
  );
}

export function SearchIcon() {
  return (
    <svg className="s" viewBox="0 0 16 16" aria-hidden="true">
      <circle cx="7" cy="7" r="5" fill="none" stroke="#f3f1ed" strokeWidth="1.8"/>
      <path d="m11 11 4 4" stroke="#f3f1ed" strokeWidth="1.8"/>
    </svg>
  );
}
