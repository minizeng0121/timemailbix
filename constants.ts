import { Persona, PersonaId } from './types';

export const PERSONAS: Record<PersonaId, Persona> = {
  [PersonaId.AURELIUS]: {
    id: PersonaId.AURELIUS,
    name: '馬可·奧理略',
    title: '羅馬皇帝',
    school: '斯多葛學派 (Stoicism)',
    description: '專注於區分可控與不可控之事，強調接受命運與內心的平靜。適合處理焦慮與壓力。',
    avatarColor: 'bg-stone-600',
  },
  [PersonaId.NIETZSCHE]: {
    id: PersonaId.NIETZSCHE,
    name: '弗里德里希·尼采',
    title: '哲學家',
    school: '存在主義先驅 (Existentialism)',
    description: '強調「權力意志」與「超人」，鼓勵在虛無中創造個人意義。適合處理意義危機。',
    avatarColor: 'bg-red-700',
  },
  [PersonaId.SIDDHARTHA]: {
    id: PersonaId.SIDDHARTHA,
    name: '悉達多 (佛陀)',
    title: '覺者',
    school: '佛教哲學 (Buddhism)',
    description: '教導正念、無常與空性，旨在解脫痛苦與執著。適合處理失去與情緒困擾。',
    avatarColor: 'bg-amber-600',
  },
  [PersonaId.ARISTOTLE]: {
    id: PersonaId.ARISTOTLE,
    name: '亞里斯多德',
    title: '哲學家',
    school: '逍遙學派 (Peripatetic)',
    description: '提倡「中庸之道」與實踐智慧，追求幸福（Eudaimonia）。適合處理決策平衡。',
    avatarColor: 'bg-blue-800',
  },
  [PersonaId.UNKNOWN]: {
    id: PersonaId.UNKNOWN,
    name: '時光守護者',
    title: '觀察者',
    school: '中立',
    description: '系統預設',
    avatarColor: 'bg-gray-500',
  }
};

export const WRITE_METHOD_STEPS = [
  { step: 'W', label: 'What', desc: '發生了什麼事？描述事實。' },
  { step: 'R', label: 'Review', desc: '你的感受是什麼？回顧情緒。' },
  { step: 'I', label: 'Investigate', desc: '為什麼會有這些反應？深入調查。' },
  { step: 'T', label: 'Time', desc: '這件事在長遠來看意味著什麼？' },
  { step: 'E', label: 'Exit', desc: '寫下現在的決定或心態，作為出口。' },
];

export const CRISIS_RESOURCES = [
  { name: '衛福部安心專線', phone: '1925' },
  { name: '生命線協談專線', phone: '1995' },
  { name: '張老師專線', phone: '1980' },
];