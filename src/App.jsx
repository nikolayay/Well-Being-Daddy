import { useState } from "react";

// ─── AVATARS ──────────────────────────────────────────────────────────────────

function AvatarDirector({ size = 80 }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="196" rx="48" ry="5" fill="#00000012"/>
      <rect x="24" y="138" width="112" height="62" rx="24" fill="#3B82F6"/>
      <rect x="62" y="138" width="36" height="40" rx="8" fill="#EFF6FF"/>
      <polygon points="80,141 75,158 80,163 85,158" fill="#EF4444"/>
      <rect x="66" y="126" width="28" height="18" rx="10" fill="#FBBF77"/>
      <circle cx="80" cy="90" r="58" fill="#FBBF77"/>
      <ellipse cx="64" cy="70" rx="22" ry="20" fill="#FFD89B" opacity="0.5"/>
      <ellipse cx="22" cy="90" rx="9" ry="11" fill="#FBBF77"/>
      <ellipse cx="23" cy="90" rx="5" ry="7" fill="#F4944A" opacity="0.5"/>
      <ellipse cx="138" cy="90" rx="9" ry="11" fill="#FBBF77"/>
      <ellipse cx="137" cy="90" rx="5" ry="7" fill="#F4944A" opacity="0.5"/>
      <path d="M22 78 Q24 30 80 26 Q136 30 138 78 Q124 56 80 54 Q36 56 22 78Z" fill="#292524"/>
      <path d="M22 78 Q20 88 22 96 Q25 84 28 78Z" fill="#292524"/>
      <path d="M138 78 Q140 88 138 96 Q135 84 132 78Z" fill="#292524"/>
      <path d="M50 74 Q62 68 72 71" stroke="#292524" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M88 71 Q98 68 110 74" stroke="#292524" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <ellipse cx="62" cy="90" rx="15" ry="16" fill="white"/>
      <ellipse cx="98" cy="90" rx="15" ry="16" fill="white"/>
      <circle cx="62" cy="91" r="10" fill="#3B82F6"/>
      <circle cx="98" cy="91" r="10" fill="#3B82F6"/>
      <circle cx="62" cy="92" r="6" fill="#111"/>
      <circle cx="98" cy="92" r="6" fill="#111"/>
      <circle cx="67" cy="86" r="4" fill="white"/>
      <circle cx="103" cy="86" r="4" fill="white"/>
      <circle cx="58" cy="95" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="94" cy="95" r="1.5" fill="white" opacity="0.7"/>
      <ellipse cx="80" cy="106" rx="5" ry="3.5" fill="#F4944A" opacity="0.6"/>
      <path d="M56 116 Q80 132 104 116" stroke="#E07040" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M56 116 Q80 130 104 116 Q88 126 80 125 Q72 126 56 116Z" fill="white"/>
      <path d="M56 116 Q68 112 80 113 Q92 112 104 116" fill="#E07040"/>
      <ellipse cx="46" cy="108" rx="12" ry="7" fill="#FB923C" opacity="0.28"/>
      <ellipse cx="114" cy="108" rx="12" ry="7" fill="#FB923C" opacity="0.28"/>
    </svg>
  );
}

function AvatarFounder({ size = 80 }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="196" rx="48" ry="5" fill="#00000012"/>
      <rect x="22" y="138" width="116" height="62" rx="24" fill="#7C3AED"/>
      <rect x="46" y="158" width="68" height="28" rx="10" fill="#6D28D9"/>
      <line x1="74" y1="139" x2="70" y2="158" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round"/>
      <line x1="86" y1="139" x2="90" y2="158" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="70" cy="160" r="4" fill="#7C3AED"/>
      <circle cx="90" cy="160" r="4" fill="#7C3AED"/>
      <rect x="64" y="126" width="32" height="18" rx="10" fill="#E8956A"/>
      <circle cx="80" cy="90" r="58" fill="#E8956A"/>
      <ellipse cx="64" cy="70" rx="22" ry="20" fill="#F0AF80" opacity="0.5"/>
      <ellipse cx="22" cy="90" rx="9" ry="11" fill="#E8956A"/>
      <ellipse cx="23" cy="90" rx="5" ry="7" fill="#D4703A" opacity="0.5"/>
      <ellipse cx="138" cy="90" rx="9" ry="11" fill="#E8956A"/>
      <ellipse cx="137" cy="90" rx="5" ry="7" fill="#D4703A" opacity="0.5"/>
      <path d="M22 76 Q24 28 80 24 Q136 28 138 76 Q122 52 80 50 Q38 52 22 76Z" fill="#1A0800"/>
      <path d="M22 76 Q20 86 22 94 Q25 82 28 76Z" fill="#1A0800"/>
      <path d="M138 76 Q140 86 138 94 Q135 82 132 76Z" fill="#1A0800"/>
      <path d="M60 50 Q56 36 68 38 Q66 50 60 50Z" fill="#1A0800"/>
      <path d="M100 50 Q104 36 92 38 Q94 50 100 50Z" fill="#1A0800"/>
      <path d="M80 24 Q86 14 92 20 Q86 28 80 26Z" fill="#1A0800"/>
      <path d="M34 100 Q36 128 80 132 Q124 128 126 100 Q110 114 80 116 Q50 114 34 100Z" fill="#1A0800" opacity="0.85"/>
      <path d="M62 96 Q72 92 80 94 Q88 92 98 96" stroke="#1A0800" strokeWidth="3" fill="none" strokeLinecap="round"/>
      <path d="M48 72 Q60 66 72 70" stroke="#1A0800" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <path d="M88 70 Q100 66 112 72" stroke="#1A0800" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
      <ellipse cx="62" cy="88" rx="14" ry="15" fill="white"/>
      <ellipse cx="98" cy="88" rx="14" ry="15" fill="white"/>
      <circle cx="62" cy="89" r="9.5" fill="#059669"/>
      <circle cx="98" cy="89" r="9.5" fill="#059669"/>
      <circle cx="62" cy="90" r="5.5" fill="#111"/>
      <circle cx="98" cy="90" r="5.5" fill="#111"/>
      <circle cx="67" cy="84" r="3.5" fill="white"/>
      <circle cx="103" cy="84" r="3.5" fill="white"/>
      <circle cx="58" cy="93" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="94" cy="93" r="1.5" fill="white" opacity="0.7"/>
      <ellipse cx="80" cy="102" rx="5" ry="3.5" fill="#C06040" opacity="0.5"/>
      <path d="M58 112 Q80 124 102 112" stroke="#903020" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M58 112 Q80 122 102 112 Q88 120 80 119 Q72 120 58 112Z" fill="white"/>
      <ellipse cx="44" cy="106" rx="12" ry="7" fill="#F97316" opacity="0.22"/>
      <ellipse cx="116" cy="106" rx="12" ry="7" fill="#F97316" opacity="0.22"/>
    </svg>
  );
}

function AvatarCEO({ size = 80 }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="196" rx="48" ry="5" fill="#00000012"/>
      <rect x="26" y="90" width="22" height="100" rx="11" fill="#B45309"/>
      <rect x="112" y="90" width="22" height="100" rx="11" fill="#B45309"/>
      <rect x="24" y="138" width="112" height="62" rx="24" fill="#0D9488"/>
      <rect x="62" y="138" width="36" height="38" rx="8" fill="#F0FDF4"/>
      <polygon points="80,140 72,155 88,155" fill="#0D9488"/>
      <circle cx="80" cy="143" r="5" fill="#FCD34D"/>
      <circle cx="80" cy="143" r="2.5" fill="#FEF9C3"/>
      <rect x="64" y="126" width="32" height="18" rx="10" fill="#FFCF9A"/>
      <circle cx="80" cy="90" r="58" fill="#FFCF9A"/>
      <ellipse cx="64" cy="70" rx="22" ry="20" fill="#FFE0B5" opacity="0.55"/>
      <ellipse cx="22" cy="90" rx="9" ry="11" fill="#FFCF9A"/>
      <ellipse cx="23" cy="90" rx="5" ry="7" fill="#F4A55A" opacity="0.5"/>
      <ellipse cx="138" cy="90" rx="9" ry="11" fill="#FFCF9A"/>
      <ellipse cx="137" cy="90" rx="5" ry="7" fill="#F4A55A" opacity="0.5"/>
      <circle cx="22" cy="88" r="5" fill="none" stroke="#F59E0B" strokeWidth="2.5"/>
      <circle cx="138" cy="88" r="5" fill="none" stroke="#F59E0B" strokeWidth="2.5"/>
      <path d="M22 76 Q24 28 80 24 Q136 28 138 76 Q122 52 80 50 Q38 52 22 76Z" fill="#B45309"/>
      <path d="M22 76 Q20 86 22 94 Q25 82 28 76Z" fill="#B45309"/>
      <path d="M138 76 Q140 86 138 94 Q135 82 132 76Z" fill="#B45309"/>
      <path d="M38 66 Q54 54 80 56 Q70 68 50 68Z" fill="#92400E"/>
      <path d="M58 52 Q62 42 72 46 Q68 54 58 52Z" fill="#D97706" opacity="0.7"/>
      <path d="M102 52 Q98 42 88 46 Q92 54 102 52Z" fill="#D97706" opacity="0.7"/>
      <path d="M50 72 Q62 65 74 68" stroke="#92400E" strokeWidth="2.8" fill="none" strokeLinecap="round"/>
      <path d="M86 68 Q98 65 110 72" stroke="#92400E" strokeWidth="2.8" fill="none" strokeLinecap="round"/>
      <ellipse cx="62" cy="90" rx="15" ry="16" fill="white"/>
      <ellipse cx="98" cy="90" rx="15" ry="16" fill="white"/>
      <circle cx="62" cy="91" r="10" fill="#92400E"/>
      <circle cx="98" cy="91" r="10" fill="#92400E"/>
      <circle cx="62" cy="92" r="6" fill="#111"/>
      <circle cx="98" cy="92" r="6" fill="#111"/>
      <circle cx="67" cy="86" r="4" fill="white"/>
      <circle cx="103" cy="86" r="4" fill="white"/>
      <circle cx="58" cy="95" r="1.5" fill="white" opacity="0.7"/>
      <circle cx="94" cy="95" r="1.5" fill="white" opacity="0.7"/>
      <path d="M47 84 L45 80" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M54 81 L53 77" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M62 80 L62 76" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M70 81 L72 77" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M77 84 L79 80" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M83 84 L81 80" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M90 81 L89 77" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M98 80 L98 76" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M106 81 L108 77" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M113 84 L115 80" stroke="#5C1A00" strokeWidth="1.5" strokeLinecap="round"/>
      <ellipse cx="80" cy="106" rx="5" ry="3.5" fill="#F4944A" opacity="0.5"/>
      <path d="M56 116 Q80 132 104 116" stroke="#D4603A" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
      <path d="M56 116 Q80 130 104 116 Q88 126 80 125 Q72 126 56 116Z" fill="white"/>
      <path d="M56 116 Q68 111 80 112 Q92 111 104 116" fill="#E8705A"/>
      <circle cx="54" cy="117" r="2.5" fill="#F4A55A" opacity="0.5"/>
      <circle cx="106" cy="117" r="2.5" fill="#F4A55A" opacity="0.5"/>
      <ellipse cx="44" cy="108" rx="13" ry="7" fill="#FB7185" opacity="0.3"/>
      <ellipse cx="116" cy="108" rx="13" ry="7" fill="#FB7185" opacity="0.3"/>
    </svg>
  );
}

function Avatar({ type, size = 80 }) {
  if (type === "director") return <AvatarDirector size={size} />;
  if (type === "founder") return <AvatarFounder size={size} />;
  return <AvatarCEO size={size} />;
}

// ─── CONSTANTS ────────────────────────────────────────────────────────────────

const JOBS = [
  "Клиентский менеджер",
  "Операционный менеджер",
  "Менеджер по развитию",
  "Юрист",
  "HR специалист",
];

const JOB_AVATAR = {
  "Клиентский менеджер": "director",
  "Операционный менеджер": "director",
  "Менеджер по развитию": "founder",
  "Юрист": "ceo",
  "HR специалист": "ceo",
};

const AVATAR_TITLE = {
  director: "Клиентский директор",
  founder: "Фаундер",
  ceo: "CEO",
};

const HUMOR = {
  director: [
    "Твои клиенты думают, что ты работаешь 24/7. Мы знаем правду — ты просто очень быстро отвечаешь 😄",
    "Секрет успешного клиентского менеджера: улыбаться на звонках. Клиент это чувствует даже в переписке.",
    "Ты сегодня провёл столько встреч, что твой кофе остыл трижды. Ты настоящий профессионал!",
  ],
  founder: [
    "Ты снова придумал новый продукт в душе. Это уже третий за неделю. Нобелевку не обещаем, но уважаем! 🚀",
    "Менеджер по развитию — это человек, который видит возможности там, где все видят проблемы.",
    "Твой LinkedIn обновился сам собой от одного вида твоей энергии сегодня.",
  ],
  ceo: [
    "Ты сегодня решила столько вопросов, что юридический кодекс немного задумался о своей полезности 👩‍💼",
    "HR говорит 'люди — наш главный ресурс'. Ты это не просто говоришь — ты в это веришь. И это видно.",
    "Ты единственный человек, который читает трудовые договоры до конца. Супергерои бывают разные.",
  ],
};

const MOODS = [
  { id: 1, emoji: "😢", label: "Тяжело",    color: "#6366F1", bg: "#EEF2FF" },
  { id: 2, emoji: "😕", label: "Не очень",  color: "#F59E0B", bg: "#FEF3C7" },
  { id: 3, emoji: "😐", label: "Нормально", color: "#64748B", bg: "#F1F5F9" },
  { id: 4, emoji: "🙂", label: "Хорошо",    color: "#10B981", bg: "#D1FAE5" },
  { id: 5, emoji: "😄", label: "Отлично!",  color: "#F97316", bg: "#FFF7ED" },
];

const MOOD_QUOTE = {
  director: {
    null: "Как ты сегодня? Выбери настроение 👇",
    1: "Тяжёлый день бывает у всех. Ты справишься, я верю в тебя 💙",
    2: "Сейчас зарядимся вместе! Попробуй один из приёмов ниже 👇",
    3: "Стабильность — это тоже хорошо! Поддержим энергию? ⚡",
    4: "Отличное настроение! Поделись позитивом с командой 😊",
    5: "Вот это заряд! Ты сегодня зажигаешь! 🔥 Так держать!",
  },
  founder: {
    null: "Как ты сегодня? Выбери настроение 👇",
    1: "Даже у самых крутых фаундеров бывают тяжёлые дни. Это нормально 💜",
    2: "Перезагрузимся! Пара минут и ты снова в потоке 🚀",
    3: "Ровный ритм — тоже сила. Давай чуть добавим энергии? ⚡",
    4: "Хорошее настроение — твой главный ресурс сегодня!",
    5: "Ты сегодня неудержим! Мир готов к твоим идеям 🌍",
  },
  ceo: {
    null: "Как ты сегодня? Выбери настроение 👇",
    1: "Самые сильные люди тоже устают. Дай себе немного заботы 💚",
    2: "Немного подзарядимся — и ты снова на высоте 👑",
    3: "Всё под контролем! Поддержим твой ресурс? ✨",
    4: "Ты в своей стихии! Команда это чувствует 😊",
    5: "Абсолютный лидер сегодня! Вдохновляешь всех вокруг 🌟",
  },
};

const VITALITY_ACTIONS = [
  { id: "smile",   emoji: "😊", label: "Улыбнулся коллеге",     points: 10 },
  { id: "water",   emoji: "💧", label: "Выпил стакан воды",      points: 8  },
  { id: "stretch", emoji: "🧘", label: "Размялся 2 минуты",      points: 12 },
  { id: "fresh",   emoji: "🌿", label: "Вышел подышать",         points: 15 },
  { id: "thanks",  emoji: "🙏", label: "Поблагодарил кого-то",   points: 10 },
];

const TIPS = [
  { id:1,  emoji:"🍅", title:"Техника Помодоро",         text:"25 минут работы — 5 минут отдыха. Повтори 4 раза, затем длинный перерыв. Мозг скажет спасибо!",                     color:"#FEE2E2", accent:"#EF4444" },
  { id:2,  emoji:"🚶", title:"Прогулка 5 минут",         text:"Встань и пройдись. Движение перезапускает концентрацию лучше кофе.",                                                  color:"#D1FAE5", accent:"#10B981" },
  { id:3,  emoji:"💧", title:"Стакан воды сейчас",       text:"Обезвоживание на 1–2% снижает концентрацию на 20%. Выпей воды — это буквально заряд мозгу.",                         color:"#DBEAFE", accent:"#3B82F6" },
  { id:4,  emoji:"✍️", title:"Запиши 3 задачи",          text:"Только 3 самых важных дела на сегодня. Не 10 — именно 3. Фокус творит чудеса.",                                       color:"#EDE9FE", accent:"#7C3AED" },
  { id:5,  emoji:"🧘", title:"Дыхание 4-7-8",            text:"Вдох 4 сек, задержка 7 сек, выдох 8 сек. Три цикла — тревога уходит, энергия возвращается.",                         color:"#FEF3C7", accent:"#F59E0B" },
  { id:6,  emoji:"🎵", title:"Музыка для фокуса",        text:"Лоу-фай или белый шум — включи фоновую музыку. Она блокирует отвлекающие звуки и создаёт поток.",                    color:"#FCE7F3", accent:"#EC4899" },
  { id:7,  emoji:"🌅", title:"Правило 2 минут",          text:"Если задача занимает меньше 2 минут — сделай её прямо сейчас. Не откладывай.",                                        color:"#FFF7ED", accent:"#F97316" },
  { id:8,  emoji:"📵", title:"Телефон в ящик",           text:"Убери телефон с видимости на 25 минут. Один только вид телефона снижает продуктивность на 26%.",                     color:"#F0FDF4", accent:"#22C55E" },
  { id:9,  emoji:"🤝", title:"Попроси о помощи",         text:"Застрял на задаче? Объясни её коллеге вслух. Решение часто приходит прямо в процессе объяснения.",                   color:"#EFF6FF", accent:"#3B82F6" },
  { id:10, emoji:"🏆", title:"Отпразднуй маленькое",     text:"Выполнил задачу? Скажи себе «молодец»! Мозг любит награды и будет стараться ещё больше.",                            color:"#FFFBEB", accent:"#D97706" },
  { id:11, emoji:"🌿", title:"Посмотри вдаль",           text:"20 секунд смотри на что-то далёкое за окном. Снимает напряжение с глаз и сбрасывает стресс.",                        color:"#D1FAE5", accent:"#059669" },
  { id:12, emoji:"📝", title:"Выброси мысли на бумагу",  text:"Чувствуешь тревогу? Запиши всё что в голове за 3 минуты. Мозг освободится и станет чище.",                          color:"#EDE9FE", accent:"#6D28D9" },
];

const ACHIEVEMENTS = [
  { emoji:"🔥", label:"7 дней подряд",    desc:"Заходишь каждый день"       },
  { emoji:"😊", label:"Позитивный старт", desc:"5 хороших настроений подряд" },
  { emoji:"⚡", label:"Энергетик",        desc:"Зарядил батарею 3 раза"      },
  { emoji:"🤝", label:"Добрый сосед",     desc:"Улыбнулся коллеге 10 раз"    },
];

// ─── SMALL COMPONENTS ────────────────────────────────────────────────────────

function Toast({ msg }) {
  return (
    <div style={{
      position:"fixed", top:20, left:"50%", transform:"translateX(-50%)",
      background:"#1F2937", color:"white", padding:"10px 22px",
      borderRadius:99, fontSize:14, fontWeight:600, zIndex:999,
      boxShadow:"0 4px 20px rgba(0,0,0,0.25)", whiteSpace:"nowrap",
    }}>{msg}</div>
  );
}

function Battery({ value, color, label, icon }) {
  const segments = 5;
  const filled = Math.round((value / 100) * segments);
  return (
    <div style={{ flex:1 }}>
      <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:8 }}>
        <span style={{ fontSize:16 }}>{icon}</span>
        <span style={{ fontSize:12, fontWeight:600, color:"#374151" }}>{label}</span>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:3 }}>
        <div style={{
          display:"flex", gap:3, flex:1,
          background:"#F3F4F6", borderRadius:10, padding:4,
          border:"2px solid #E5E7EB",
        }}>
          {Array.from({ length: segments }).map((_,i) => (
            <div key={i} style={{
              flex:1, height:20, borderRadius:5,
              background: i < filled ? color : "#E5E7EB",
              transition:"background 0.4s",
            }}/>
          ))}
        </div>
        <div style={{ width:5, height:12, background:"#D1D5DB", borderRadius:"0 3px 3px 0", flexShrink:0 }}/>
      </div>
      <div style={{ marginTop:5, fontSize:12, color, fontWeight:700 }}>
        {value}% {value>=80?"🔋":value>=40?"⚡":"🪫"}
      </div>
    </div>
  );
}

function StatBar({ label, value, color, icon }) {
  return (
    <div style={{ marginBottom:14 }}>
      <div style={{ display:"flex", justifyContent:"space-between", marginBottom:5 }}>
        <span style={{ fontSize:13, color:"#6B7280" }}>{icon} {label}</span>
        <span style={{ fontSize:13, fontWeight:700, color }}>{value}%</span>
      </div>
      <div style={{ height:9, background:"#F3F4F6", borderRadius:99, overflow:"hidden" }}>
        <div style={{ height:"100%", width:`${value}%`, background:color, borderRadius:99, transition:"width 1s" }}/>
      </div>
    </div>
  );
}

// ─── SCREENS ─────────────────────────────────────────────────────────────────

function RegisterScreen({ onDone }) {
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");
  const [job, setJob]     = useState(JOBS[0]);

  function submit() {
    if (!name.trim() || !email.trim()) return;
    onDone({ name: name.trim(), email: email.trim(), job });
  }

  const avatarType = JOB_AVATAR[job];

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(135deg,#EEF2FF 0%,#F0FDF4 50%,#FFF7ED 100%)",
      display:"flex", alignItems:"center", justifyContent:"center",
      padding:24, fontFamily:"'Segoe UI',system-ui,sans-serif",
    }}>
      <div style={{
        background:"white", borderRadius:28, padding:"40px 32px",
        width:"100%", maxWidth:420,
        boxShadow:"0 20px 60px rgba(0,0,0,0.1)",
      }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <div style={{ fontSize:42, marginBottom:8 }}>✨</div>
          <h1 style={{ margin:0, fontSize:26, fontWeight:800, color:"#1F2937", letterSpacing:-0.5 }}>Well-Being</h1>
          <p style={{ margin:"6px 0 0", fontSize:14, color:"#9CA3AF" }}>Твоё пространство для заряда и роста</p>
        </div>

        {[
          { label:"Имя", val:name, set:setName, type:"text", ph:"Как тебя зовут?" },
          { label:"E-mail", val:email, set:setEmail, type:"email", ph:"your@email.com" },
        ].map(f => (
          <div key={f.label} style={{ marginBottom:16 }}>
            <label style={{ fontSize:13, fontWeight:600, color:"#374151", display:"block", marginBottom:6 }}>{f.label}</label>
            <input
              value={f.val} onChange={e => f.set(e.target.value)}
              type={f.type} placeholder={f.ph}
              style={{
                width:"100%", padding:"12px 16px", borderRadius:12,
                border:"1.5px solid #E5E7EB", fontSize:15, outline:"none",
                boxSizing:"border-box", color:"#1F2937",
              }}
              onFocus={e => e.target.style.borderColor="#6366F1"}
              onBlur={e => e.target.style.borderColor="#E5E7EB"}
            />
          </div>
        ))}

        <div style={{ marginBottom:28 }}>
          <label style={{ fontSize:13, fontWeight:600, color:"#374151", display:"block", marginBottom:6 }}>Должность</label>
          <select
            value={job} onChange={e => setJob(e.target.value)}
            style={{
              width:"100%", padding:"12px 16px", borderRadius:12,
              border:"1.5px solid #E5E7EB", fontSize:15, outline:"none",
              boxSizing:"border-box", color:"#1F2937", background:"white",
            }}
          >
            {JOBS.map(j => <option key={j} value={j}>{j}</option>)}
          </select>

          <div style={{
            marginTop:12, background:"#F9FAFB", borderRadius:14,
            padding:"12px 16px", display:"flex", alignItems:"center", gap:12,
          }}>
            <Avatar type={avatarType} size={48}/>
            <div>
              <div style={{ fontSize:11, color:"#9CA3AF" }}>твой наставник</div>
              <div style={{ fontSize:14, fontWeight:700, color:"#1F2937" }}>{AVATAR_TITLE[avatarType]}</div>
            </div>
          </div>
        </div>

        <button
          onClick={submit}
          style={{
            width:"100%", padding:14, borderRadius:14, border:"none",
            background:"linear-gradient(135deg,#6366F1,#8B5CF6)",
            color:"white", fontSize:16, fontWeight:700, cursor:"pointer",
            boxShadow:"0 4px 15px rgba(99,102,241,0.4)",
          }}
        >
          Начать 🚀
        </button>
      </div>
    </div>
  );
}

// ── DASHBOARD ────────────────────────────────────────────────────────────────

function Dashboard({ user, vitality, productivity, onGoState }) {
  const avatarType = JOB_AVATAR[user.job];
  const humors = HUMOR[avatarType];
  const [humorIdx, setHumorIdx] = useState(0);

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return "Доброе утро";
    if (h < 18) return "Добрый день";
    return "Добрый вечер";
  };

  const prodColor = productivity >= 70 ? "#10B981" : productivity >= 40 ? "#F59E0B" : "#EF4444";

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(160deg,#EEF2FF 0%,#F0FDF4 60%,#FFF7ED 100%)",
      fontFamily:"'Segoe UI',system-ui,sans-serif", paddingBottom:32,
    }}>
      {/* NAV */}
      <div style={{
        background:"white", padding:"16px 24px",
        display:"flex", alignItems:"center", justifyContent:"space-between",
        boxShadow:"0 1px 0 #F3F4F6", position:"sticky", top:0, zIndex:10,
      }}>
        <div style={{ fontSize:18, fontWeight:800, color:"#1F2937" }}>✨ Well-Being</div>
        <div style={{
          width:36, height:36, borderRadius:99,
          background:"linear-gradient(135deg,#6366F1,#8B5CF6)",
          display:"flex", alignItems:"center", justifyContent:"center",
          color:"white", fontWeight:700, fontSize:14,
        }}>
          {user.name.charAt(0).toUpperCase()}
        </div>
      </div>

      <div style={{ maxWidth:480, margin:"0 auto", padding:"20px 20px 0" }}>

        {/* HERO */}
        <div style={{
          background:"white", borderRadius:24, padding:"24px 20px 20px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)", marginBottom:16,
          display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center",
        }}>
          <div style={{ position:"relative", marginBottom:4 }}>
            <Avatar type={avatarType} size={100}/>
            <div style={{
              position:"absolute", bottom:8, right:-4,
              background:"white", borderRadius:99, padding:"3px 7px",
              fontSize:16, boxShadow:"0 2px 8px rgba(0,0,0,0.12)",
            }}>😊</div>
          </div>
          <div style={{ fontSize:12, color:"#9CA3AF", marginBottom:4 }}>
            твой наставник · {AVATAR_TITLE[avatarType]}
          </div>
          <h2 style={{ margin:"0 0 4px", fontSize:22, fontWeight:800, color:"#1F2937" }}>
            {greeting()}, {user.name}!
          </h2>
          <p style={{ margin:0, fontSize:13, color:"#6B7280" }}>{user.job}</p>
          <div style={{
            marginTop:14, background:"linear-gradient(135deg,#EEF2FF,#F5F3FF)",
            borderRadius:14, padding:"12px 16px", fontSize:13, color:"#4B5563",
            lineHeight:1.6, borderLeft:"3px solid #6366F1", textAlign:"left",
          }}>
            💬 Ты сегодня в отличной форме! Каждый шаг вперёд — это уже победа.
          </div>
        </div>

        {/* STATS */}
        <div style={{
          background:"white", borderRadius:24, padding:"20px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)", marginBottom:16,
        }}>
          <h3 style={{ margin:"0 0 16px", fontSize:15, fontWeight:700, color:"#1F2937" }}>📊 Показатели сегодня</h3>
          <StatBar label="Настроение"     value={78}          color="#F59E0B" icon="😊"/>
          <StatBar label="Жизненная сила" value={vitality}    color="#8B5CF6" icon="🌟"/>
          <StatBar label="Продуктивность" value={productivity} color={prodColor} icon="🎯"/>
        </div>

        {/* ACHIEVEMENTS */}
        <div style={{
          background:"white", borderRadius:24, padding:"20px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)", marginBottom:16,
        }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <h3 style={{ margin:0, fontSize:15, fontWeight:700, color:"#1F2937" }}>🏆 Достижения</h3>
            <span style={{ fontSize:12, color:"#6366F1", fontWeight:600 }}>Все →</span>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {ACHIEVEMENTS.map(a => (
              <div key={a.label} style={{
                background:"white", borderRadius:14, padding:"12px 14px",
                display:"flex", alignItems:"center", gap:10,
                boxShadow:"0 2px 8px rgba(0,0,0,0.06)", border:"1.5px solid #F3F4F6",
              }}>
                <div style={{
                  width:40, height:40, borderRadius:10,
                  background:"linear-gradient(135deg,#FEF3C7,#FDE68A)",
                  display:"flex", alignItems:"center", justifyContent:"center",
                  fontSize:20, flexShrink:0,
                }}>{a.emoji}</div>
                <div>
                  <div style={{ fontSize:12, fontWeight:700, color:"#1F2937" }}>{a.label}</div>
                  <div style={{ fontSize:11, color:"#9CA3AF", marginTop:1 }}>{a.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HUMOR */}
        <div style={{
          background:"linear-gradient(135deg,#FEF3C7,#FDE68A)",
          borderRadius:24, padding:"20px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)", marginBottom:16,
          position:"relative", overflow:"hidden",
        }}>
          <div style={{ position:"absolute", top:-16, right:-8, fontSize:72, opacity:0.12, transform:"rotate(15deg)" }}>😄</div>
          <h3 style={{ margin:"0 0 10px", fontSize:15, fontWeight:700, color:"#78350F" }}>😄 Минута юмора</h3>
          <p style={{ margin:"0 0 14px", fontSize:13, color:"#92400E", lineHeight:1.7 }}>
            {humors[humorIdx % humors.length]}
          </p>
          <button
            onClick={() => setHumorIdx(i => i+1)}
            style={{
              background:"white", border:"none", borderRadius:10, padding:"8px 16px",
              fontSize:13, fontWeight:600, color:"#B45309", cursor:"pointer",
            }}
          >
            Ещё 😂
          </button>
        </div>

        {/* CTA → State screen */}
        <div
          onClick={onGoState}
          style={{
            background:"linear-gradient(135deg,#6366F1,#8B5CF6)",
            borderRadius:20, padding:"18px 20px",
            display:"flex", alignItems:"center", justifyContent:"space-between",
            boxShadow:"0 4px 20px rgba(99,102,241,0.35)", cursor:"pointer",
          }}
        >
          <div>
            <div style={{ fontSize:15, fontWeight:700, color:"white" }}>Как ты сейчас?</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.75)", marginTop:2 }}>Проверь заряд и настроение</div>
          </div>
          <div style={{ fontSize:26 }}>⚡→</div>
        </div>

      </div>
    </div>
  );
}

// ── STATE SCREEN ──────────────────────────────────────────────────────────────

function StateScreen({ user, vitality, productivity, onVitalityChange, onProductivityChange, onBack }) {
  const avatarType = JOB_AVATAR[user.job];
  const [mood, setMood]             = useState(null);
  const [doneActions, setDoneActions] = useState([]);
  const [expandedTip, setExpandedTip] = useState(null);
  const [toast, setToast]           = useState(null);

  const prodColor = productivity >= 70 ? "#10B981" : productivity >= 40 ? "#F59E0B" : "#EF4444";

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2200);
  }

  function doAction(action) {
    if (doneActions.includes(action.id)) return;
    setDoneActions(p => [...p, action.id]);
    onVitalityChange(Math.min(100, vitality + action.points));
    showToast(`+${action.points}% жизненной силы! ${action.emoji}`);
  }

  function boostProd(amount) {
    onProductivityChange(Math.min(100, productivity + amount));
    showToast(`+${amount}% продуктивности! 🚀`);
  }

  const moodQuotes = MOOD_QUOTE[avatarType] || MOOD_QUOTE.director;

  return (
    <div style={{
      minHeight:"100vh",
      background:"linear-gradient(160deg,#F0FDF4 0%,#EEF2FF 50%,#FFF7ED 100%)",
      fontFamily:"'Segoe UI',system-ui,sans-serif", paddingBottom:40,
    }}>
      {toast && <Toast msg={toast}/>}

      {/* NAV */}
      <div style={{
        background:"white", padding:"16px 24px",
        display:"flex", alignItems:"center", gap:12,
        boxShadow:"0 1px 0 #F3F4F6", position:"sticky", top:0, zIndex:10,
      }}>
        <button
          onClick={onBack}
          style={{
            background:"#F3F4F6", border:"none", borderRadius:10,
            padding:"6px 12px", fontSize:14, cursor:"pointer", color:"#374151", fontWeight:600,
          }}
        >← Назад</button>
        <div style={{ fontSize:17, fontWeight:800, color:"#1F2937" }}>Моё состояние</div>
      </div>

      <div style={{ maxWidth:480, margin:"0 auto", padding:"20px 20px 0" }}>

        {/* АВАТАР + ФРАЗА */}
        <div style={{
          background:"white", borderRadius:24, padding:"18px 18px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)", marginBottom:16,
          display:"flex", alignItems:"center", gap:14,
        }}>
          <div style={{ flexShrink:0 }}>
            <Avatar type={avatarType} size={68}/>
          </div>
          <div>
            <div style={{ fontSize:11, color:"#9CA3AF", marginBottom:3 }}>говорит наставник</div>
            <div style={{ fontSize:13, color:"#374151", lineHeight:1.6 }}>
              {moodQuotes[mood] ?? moodQuotes[null]}
            </div>
          </div>
        </div>

        {/* НАСТРОЕНИЕ */}
        <div style={{
          background:"white", borderRadius:24, padding:"20px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)", marginBottom:16,
        }}>
          <h3 style={{ margin:"0 0 14px", fontSize:15, fontWeight:700, color:"#1F2937" }}>Как ты сейчас?</h3>
          <div style={{ display:"flex", justifyContent:"space-between", gap:6 }}>
            {MOODS.map(m => (
              <button
                key={m.id}
                onClick={() => setMood(m.id)}
                style={{
                  flex:1, border:"none", borderRadius:14, padding:"10px 2px",
                  background: mood === m.id ? m.bg : "#F9FAFB",
                  cursor:"pointer", transition:"all 0.2s",
                  outline: mood === m.id ? `2px solid ${m.color}` : "2px solid transparent",
                  transform: mood === m.id ? "scale(1.08)" : "scale(1)",
                }}
              >
                <div style={{ fontSize:24 }}>{m.emoji}</div>
                <div style={{ fontSize:10, marginTop:3, fontWeight:600, color: mood===m.id ? m.color : "#9CA3AF" }}>
                  {m.label}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* БАТАРЕЙКИ */}
        <div style={{
          background:"white", borderRadius:24, padding:"20px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)", marginBottom:16,
        }}>
          <h3 style={{ margin:"0 0 16px", fontSize:15, fontWeight:700, color:"#1F2937" }}>Твой заряд</h3>
          <div style={{ display:"flex", gap:20 }}>
            <Battery value={vitality}    color="#8B5CF6"   label="Жизненная сила"  icon="🌟"/>
            <Battery value={productivity} color={prodColor} label="Продуктивность"  icon="🎯"/>
          </div>
          {productivity < 100 ? (
            <button
              onClick={() => boostProd(10)}
              style={{
                marginTop:14, width:"100%", padding:"12px",
                borderRadius:14, border:"none",
                background:`linear-gradient(135deg,${prodColor}22,${prodColor}44)`,
                color:prodColor, fontSize:14, fontWeight:600, cursor:"pointer",
              }}
            >⚡ Я готов работать на 100%!</button>
          ) : (
            <div style={{ marginTop:12, textAlign:"center", fontSize:14, color:"#10B981", fontWeight:700 }}>
              🔋 Полный заряд! Ты в потоке!
            </div>
          )}
        </div>

        {/* МИНИ-ДЕЙСТВИЯ */}
        <div style={{
          background:"white", borderRadius:24, padding:"20px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)", marginBottom:16,
        }}>
          <h3 style={{ margin:"0 0 4px", fontSize:15, fontWeight:700, color:"#1F2937" }}>🌟 Зарядись прямо сейчас</h3>
          <p style={{ margin:"0 0 14px", fontSize:12, color:"#9CA3AF" }}>Отметь что сделал — получи заряд жизненной силы</p>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {VITALITY_ACTIONS.map(a => {
              const done = doneActions.includes(a.id);
              return (
                <button
                  key={a.id} onClick={() => doAction(a)}
                  style={{
                    display:"flex", alignItems:"center", gap:12,
                    padding:"11px 14px", borderRadius:13, border:"none",
                    background: done ? "linear-gradient(135deg,#D1FAE5,#A7F3D0)" : "#F9FAFB",
                    cursor: done ? "default" : "pointer",
                  }}
                >
                  <span style={{ fontSize:20 }}>{done ? "✅" : a.emoji}</span>
                  <span style={{ flex:1, fontSize:13, color:"#374151", textAlign:"left", fontWeight:500 }}>{a.label}</span>
                  <span style={{
                    fontSize:11, fontWeight:700,
                    color: done ? "#059669" : "#8B5CF6",
                    background: done ? "#D1FAE5" : "#EDE9FE",
                    padding:"3px 8px", borderRadius:99,
                  }}>+{a.points}%</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* КАРТОЧКИ-ПРИЁМЫ */}
        <div style={{
          background:"white", borderRadius:24, padding:"20px",
          boxShadow:"0 4px 24px rgba(0,0,0,0.07)",
        }}>
          <h3 style={{ margin:"0 0 4px", fontSize:15, fontWeight:700, color:"#1F2937" }}>💡 Приёмы для подзарядки</h3>
          <p style={{ margin:"0 0 14px", fontSize:12, color:"#9CA3AF" }}>Нажми на карточку — узнай как это работает</p>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {TIPS.map(tip => (
              <div
                key={tip.id}
                onClick={() => setExpandedTip(expandedTip === tip.id ? null : tip.id)}
                style={{
                  background:tip.color, borderRadius:15, padding:"14px",
                  cursor:"pointer", transition:"all 0.2s",
                  gridColumn: expandedTip === tip.id ? "1 / -1" : "auto",
                  border:`1.5px solid ${expandedTip===tip.id ? tip.accent : "transparent"}`,
                }}
              >
                <div style={{ fontSize:22, marginBottom:5 }}>{tip.emoji}</div>
                <div style={{ fontSize:12, fontWeight:700, color:"#1F2937", lineHeight:1.3 }}>{tip.title}</div>
                {expandedTip === tip.id && (
                  <div style={{ marginTop:8, fontSize:13, color:"#374151", lineHeight:1.7, borderTop:`1px solid ${tip.accent}33`, paddingTop:8 }}>
                    {tip.text}
                    <button
                      onClick={e => { e.stopPropagation(); boostProd(5); setExpandedTip(null); }}
                      style={{
                        marginTop:10, display:"block", width:"100%",
                        padding:"8px", borderRadius:10, border:"none",
                        background:tip.accent, color:"white",
                        fontSize:13, fontWeight:600, cursor:"pointer",
                      }}
                    >Сделал! +5% продуктивности ⚡</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen]           = useState("register");
  const [user, setUser]               = useState(null);
  const [vitality, setVitality]       = useState(45);
  const [productivity, setProductivity] = useState(60);

  if (screen === "register") {
    return (
      <RegisterScreen
        onDone={u => { setUser(u); setScreen("dashboard"); }}
      />
    );
  }

  if (screen === "dashboard") {
    return (
      <Dashboard
        user={user}
        vitality={vitality}
        productivity={productivity}
        onGoState={() => setScreen("state")}
      />
    );
  }

  return (
    <StateScreen
      user={user}
      vitality={vitality}
      productivity={productivity}
      onVitalityChange={setVitality}
      onProductivityChange={setProductivity}
      onBack={() => setScreen("dashboard")}
    />
  );
}
