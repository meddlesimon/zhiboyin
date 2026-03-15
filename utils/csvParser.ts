import { StudentInfo, MathVersion } from '../types';

export const parseMathVersion = (raw: string): MathVersion => {
  const text = raw.trim();
  if (text.includes('北师大')) return MathVersion.BEISHIDA;
  if (text.includes('冀教')) return MathVersion.JIJIAO;
  if (text.includes('人教')) return MathVersion.RENJIA;
  if (text.includes('苏教')) return MathVersion.SUJIAO;
  if (text.includes('青岛') && (text.includes('五四') || text.includes('54'))) return MathVersion.QINGDAO_WUSI;
  if (text.includes('青岛')) return MathVersion.QINGDAO;
  if (text.includes('沪教') || text.includes('五四')) return MathVersion.HUJIAO;
  if (text.includes('湘教')) return MathVersion.XIANGJIAO;
  if (text.includes('沪科')) return MathVersion.HUKE;
  if (text.includes('华东') || text.includes('华师')) return MathVersion.HUADONG;
  if (text.includes('北京')) return MathVersion.BEIJING;
  if (text.includes('西南')) return MathVersion.XINAN;
  if (text.includes('鲁教')) return MathVersion.LUJIAO;
  if (text.includes('苏科')) return MathVersion.SUKE;
  if (text.includes('浙教')) return MathVersion.ZHEJIAO;
  
  // Fallback Logic for loose matches
  if (text.includes('沪')) return MathVersion.HUJIAO;
  
  // Default to Renjia if unknown
  return MathVersion.RENJIA;
};

export const parseStudentCSV = (textData: string): StudentInfo[] => {
  const lines = textData.split(/\r?\n/).filter(line => line.trim() !== '');
  if (lines.length === 0) return [];

  const students: StudentInfo[] = [];

  // 1. Attempt to find the header row containing "姓名" or "Name"
  let headerIndex = lines.findIndex(line => line.includes('姓名') || line.includes('Name'));
  
  // Default column indices (fallback)
  let nameIdx = 0;
  let gradeIdx = -1;
  let mathIdx = -1;
  let dataStartIndex = 0;

  // Detect separator from the first line or header line
  const sampleLine = headerIndex !== -1 ? lines[headerIndex] : lines[0];
  // Excel copy-paste uses tabs (\t), CSV uses commas (,)
  const separatorRegex = sampleLine.includes('\t') ? /\t+/ : /,/;

  if (headerIndex !== -1) {
    // Header found, map columns
    const headers = lines[headerIndex].split(separatorRegex).map(h => h.trim());
    nameIdx = headers.findIndex(h => h.includes('姓名') || h.includes('Name'));
    gradeIdx = headers.findIndex(h => h.includes('年级') || h.includes('Grade'));
    // Look for math version column
    mathIdx = headers.findIndex(h => h.includes('数学') || h.includes('版本') || h.includes('教材'));
    
    // Start reading data after the header
    dataStartIndex = headerIndex + 1;
  } else {
    // No header found, assume standard format (Name, Grade, Version) or just Name at col 0
    dataStartIndex = 0;
  }

  for (let i = dataStartIndex; i < lines.length; i++) {
    const line = lines[i];
    const columns = line.split(separatorRegex).map(c => c.trim());

    if (columns.length === 0) continue;

    // Ensure we have enough columns for the Name
    const safeNameIdx = nameIdx !== -1 ? nameIdx : 0;
    if (columns.length <= safeNameIdx) continue;
    
    const name = columns[safeNameIdx];
    if (!name) continue; // Skip empty names

    // Determine Grade (Normalize to standard keys)
    let grade = '初二'; // Default fallback
    
    // Prioritize specific column content if valid, otherwise scan the line
    const textToCheck = (gradeIdx !== -1 && columns[gradeIdx]) ? columns[gradeIdx] : line;
    
    // Check keywords to normalize grade name
    if (textToCheck.includes('初二') || textToCheck.includes('八年级') || textToCheck.includes('8年级')) grade = '初二';
    else if (textToCheck.includes('初一') || textToCheck.includes('七年级') || textToCheck.includes('7年级')) grade = '初一';
    else if (textToCheck.includes('六年级') || textToCheck.includes('6年级')) grade = '六年级';
    else if (textToCheck.includes('五年级') || textToCheck.includes('5年级')) grade = '五年级';
    else if (textToCheck.includes('四年级') || textToCheck.includes('4年级')) grade = '四年级';
    else if (textToCheck.includes('三年级') || textToCheck.includes('3年级')) grade = '三年级';
    else if (textToCheck.includes('二年级') || textToCheck.includes('2年级')) grade = '二年级';
    else if (textToCheck.includes('一年级') || textToCheck.includes('1年级')) grade = '一年级';

    // Determine Math Version
    let mathVersion = MathVersion.RENJIA;
    if (mathIdx !== -1 && columns[mathIdx]) {
      // If we have a specific column, use it
      mathVersion = parseMathVersion(columns[mathIdx]);
    } else {
      // Otherwise, scan the whole line for keywords
      mathVersion = parseMathVersion(line);
    }

    students.push({
      name,
      grade,
      mathVersion
    });
  }

  return students;
};