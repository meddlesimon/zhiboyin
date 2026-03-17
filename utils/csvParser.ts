import { StudentInfo } from '../types';

const normalizeGrade = (text: string): string => {
  if (text.includes('初三') || text.includes('九年级') || text.includes('9年级')) return '初三';
  if (text.includes('初二') || text.includes('八年级') || text.includes('8年级')) return '初二';
  if (text.includes('初一') || text.includes('七年级') || text.includes('7年级')) return '初一';
  if (text.includes('六年级') || text.includes('6年级')) return '六年级';
  if (text.includes('五年级') || text.includes('5年级')) return '五年级';
  if (text.includes('四年级') || text.includes('4年级')) return '四年级';
  if (text.includes('三年级') || text.includes('3年级')) return '三年级';
  if (text.includes('二年级') || text.includes('2年级')) return '二年级';
  if (text.includes('一年级') || text.includes('1年级')) return '一年级';
  return '初二'; // fallback
};

const parseScore = (raw: string): number => {
  const n = parseFloat(raw.replace(/[^\d.]/g, ''));
  if (isNaN(n)) return 0;
  return Math.min(Math.max(n, 0), 100);
};

export const parseStudentCSV = (textData: string): StudentInfo[] => {
  const lines = textData.split(/\r?\n/).filter(line => line.trim() !== '');
  if (lines.length === 0) return [];

  // Detect separator
  const sampleLine = lines[0];
  const separatorRegex = sampleLine.includes('\t') ? /\t/ : /,/;

  // Find header row
  const headerIndex = lines.findIndex(line =>
    line.includes('姓名') || line.toLowerCase().includes('name')
  );

  if (headerIndex === -1) return [];

  const headers = lines[headerIndex].split(separatorRegex).map(h => h.trim());

  const nameIdx = headers.findIndex(h => h.includes('姓名') || h.toLowerCase() === 'name');
  const gradeIdx = headers.findIndex(h => h.includes('年级') || h.toLowerCase() === 'grade');
  const deviceIdx = headers.findIndex(h => h.includes('学习机') || h.includes('设备') || h.toLowerCase() === 'device');
  
  // Score columns
  const chineseScoreIdx = headers.findIndex(h => h.includes('语文'));
  const mathScoreIdx = headers.findIndex(h => h.includes('数学'));
  const englishScoreIdx = headers.findIndex(h => h.includes('英语'));

  const students: StudentInfo[] = [];

  for (let i = headerIndex + 1; i < lines.length; i++) {
    const cols = lines[i].split(separatorRegex).map(c => c.trim());
    if (cols.length === 0) continue;

    const name = nameIdx !== -1 ? cols[nameIdx] : cols[0];
    if (!name) continue;

    const gradeRaw = gradeIdx !== -1 ? (cols[gradeIdx] || '') : '';
    const grade = normalizeGrade(gradeRaw || lines[i]);

    const device = deviceIdx !== -1 ? (cols[deviceIdx] || '学而思') : '学而思';

    const chineseScore = chineseScoreIdx !== -1 ? parseScore(cols[chineseScoreIdx] || '0') : 0;
    const mathScore = mathScoreIdx !== -1 ? parseScore(cols[mathScoreIdx] || '0') : 0;
    const englishScore = englishScoreIdx !== -1 ? parseScore(cols[englishScoreIdx] || '0') : 0;

    students.push({
      name,
      grade,
      device,
      scores: {
        chinese: chineseScore,
        math: mathScore,
        english: englishScore,
      }
    });
  }

  return students;
};
