import scp500 from './dossiers/scp-500.json';
import scp173 from './dossiers/scp-173.json';
import scp682 from './dossiers/scp-682.json';
import scp2000 from './dossiers/scp-2000.json';
import scp2317 from './dossiers/scp-2317.json';
import scp3700 from './dossiers/scp-3700.json';

export const catalogAudit = ['SCP-500', 'SCP-173', 'SCP-682', 'SCP-2000', 'SCP-2317', 'SCP-3700'];
export const objects = [scp500, scp173, scp682, scp2000, scp2317, scp3700];
export const classes = [
  { id: 'SAFE', ru: 'Безопасный', color: '#62c987', symbol: 'S', sample: 'SCP-500', brief: 'Надёжно содержится при соблюдении стандартных процедур.', art: '◉' },
  { id: 'EUCLID', ru: 'Евклид', color: '#edc65d', symbol: 'E', sample: 'SCP-173', brief: 'Требует наблюдения или условий содержания с переменными.', art: '◈' },
  { id: 'KETER', ru: 'Кетер', color: '#e65a62', symbol: 'K', sample: 'SCP-682', brief: 'Сложен для надёжного содержания; риск требует особого контроля.', art: '⬡' },
  { id: 'THAUMIEL', ru: 'Таумиль', color: '#6ba9ed', symbol: 'T', sample: 'SCP-2000', brief: 'Используется Фондом для содержания или противодействия другим объектам.', art: '✣' },
  { id: 'APOLLYON', ru: 'Аполлион', color: '#bd83ed', symbol: 'A', sample: null, brief: 'Класс, связанный с угрозой, которую невозможно содержать.', art: '✳' },
  { id: 'ARCHON', ru: 'Архонт', color: '#d3a9ed', symbol: 'Ar', sample: null, brief: 'Может быть содержим, однако Фонд предпочитает этого не делать.', art: '⌘' },
  { id: 'HIEMAL', ru: 'Хиемаль', color: '#7ac6d5', symbol: 'H', sample: 'SCP-3700', brief: 'Класс содержания, указанный в оригинальной статье SCP-3700.', art: '≋' }
];
