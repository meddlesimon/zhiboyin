import { DayPlan, MathVersion, TaskItem } from '../types';

// Helper to extract duration from text (e.g. "Do task 20分钟" -> { content: "Do task", duration: "20分钟" })
const parseTaskContent = (rawText: string): TaskItem => {
  const text = rawText.trim();
  if (!text) return { content: '', duration: '' };

  // Regex to match duration at the end, like " 20分钟" or "：20分钟" or ":20分钟"
  const durationRegex = /[:：]?\s*(\d+分钟)$/;
  const match = text.match(durationRegex);

  if (match) {
    const duration = match[1];
    const content = text.replace(durationRegex, '').trim().replace(/[:：]$/, ''); // Remove trailing colons
    return { content, duration };
  }

  return { content: text, duration: '' };
};

const getVersionFromHeader = (header: string): MathVersion | null => {
  if (header.includes('人教')) return MathVersion.RENJIA;
  if (header.includes('北师大')) return MathVersion.BEISHIDA;
  if (header.includes('冀教')) return MathVersion.JIJIAO;
  if (header.includes('苏教')) return MathVersion.SUJIAO;
  if (header.includes('青岛') && (header.includes('五四') || header.includes('54'))) return MathVersion.QINGDAO_WUSI;
  if (header.includes('青岛')) return MathVersion.QINGDAO;
  if (header.includes('沪教') || header.includes('五四')) return MathVersion.HUJIAO;
  if (header.includes('湘教')) return MathVersion.XIANGJIAO;
  if (header.includes('沪科')) return MathVersion.HUKE;
  if (header.includes('华东') || header.includes('华师')) return MathVersion.HUADONG;
  if (header.includes('北京')) return MathVersion.BEIJING;
  if (header.includes('西南')) return MathVersion.XINAN;
  if (header.includes('鲁教')) return MathVersion.LUJIAO;
  if (header.includes('苏科')) return MathVersion.SUKE;
  if (header.includes('浙教')) return MathVersion.ZHEJIAO;
  return null;
};

// Helper to create blank tasks for empty days
const createBlankTasks = (count: number): TaskItem[] => {
    return Array(count).fill({ content: '', duration: '' });
};

const createBlankDay = (dayName: string): DayPlan => {
    const blankTaskSet = createBlankTasks(6); // 6 empty lines for manual filling
    
    // Create blank math tasks for ALL versions to ensure safety
    const blankMathTasks: { [key in MathVersion]?: TaskItem[] } = {};
    Object.values(MathVersion).forEach(version => {
        blankMathTasks[version] = [...blankTaskSet];
    });

    return {
        dayName,
        chineseTasks: [...blankTaskSet],
        englishTasks: [...blankTaskSet],
        mathTasks: blankMathTasks
    };
};

export const parseCurriculumCsv = (csvData: string): DayPlan[] => {
  const lines = csvData.split(/\r?\n/).filter(l => l.trim() !== '');
  if (lines.length < 2) return [];

  // 1. Identify Columns by scanning the first few rows (Headers)
  // Some files have main header in Row 0, subheader in Row 1. Some are mixed.
  // We will look for keywords in the first 2 rows to map column indices.
  
  let chineseCol = -1;
  let englishCol = -1;
  const mathVersionCols: Record<string, number> = {}; // MathVersion enum -> col index

  const headerRows = lines.slice(0, 2); // Check first 2 rows for headers
  
  // Find Chinese and English Columns first
  headerRows.forEach(row => {
    const cols = row.split(',').map(c => c.trim());
    cols.forEach((cell, idx) => {
        if (chineseCol === -1 && cell.includes('语文')) chineseCol = idx;
        if (englishCol === -1 && (cell.includes('英语') || cell.toLowerCase().includes('english'))) englishCol = idx;
    });
  });

  // Find Math Version Columns
  // We scan columns. If a column header matches a math version, we map it.
  // CRITICAL: Skip columns that are already identified as Chinese or English to avoid "人教版语文" being seen as Math
  const maxCols = headerRows[0].split(',').length;
  for (let c = 0; c < maxCols; c++) {
    if (c === chineseCol || c === englishCol) continue;

    // Check row 0 and row 1 for this column
    const headerText0 = headerRows[0].split(',')[c] || '';
    const headerText1 = headerRows[1] ? (headerRows[1].split(',')[c] || '') : '';
    const combinedHeader = headerText0 + ' ' + headerText1;

    const version = getVersionFromHeader(combinedHeader);
    if (version) {
        // Only map if this isn't already mapped (prioritize first occurrence)
        if (mathVersionCols[version] === undefined) {
            mathVersionCols[version] = c;
        }
    }
  }

  // 2. Parse Data Rows
  const dayPlans: DayPlan[] = [];
  let currentDay = '第一天'; // Default start
  // Data usually starts after row 1. But sometimes row 1 is data if row 0 is header. 
  // In the provided CSVs, Row 0 is Main Header, Row 1 is Time Ranges (metadata), Row 2 is Data.
  const dataStartIndex = 2; 

  // Helper to get or create day plan
  const getDayPlan = (name: string) => {
    let plan = dayPlans.find(d => d.dayName === name);
    if (!plan) {
        plan = {
            dayName: name,
            chineseTasks: [],
            englishTasks: [],
            mathTasks: {}
        };
        dayPlans.push(plan);
    }
    return plan;
  };

  for (let i = dataStartIndex; i < lines.length; i++) {
    const line = lines[i];
    // Handle split by comma, but be careful of commas inside quotes (though user data seems simple)
    const cols = line.split(','); 

    // Determine Day for this row
    // Usually Column 0 has the day name: "第一天", "第二天"
    const col0 = cols[0] ? cols[0].trim() : '';
    if (col0 && (col0.includes('第一天') || col0.includes('第二天') || col0.includes('第三天') || col0.includes('第四天'))) {
        currentDay = col0;
    }

    const plan = getDayPlan(currentDay);

    // Parse Chinese (if column exists and has data)
    if (chineseCol !== -1 && cols[chineseCol]) {
        const task = parseTaskContent(cols[chineseCol]);
        if (task.content) plan.chineseTasks.push(task);
    }

    // Parse English (if column exists and has data)
    if (englishCol !== -1 && cols[englishCol]) {
        const task = parseTaskContent(cols[englishCol]);
        if (task.content) plan.englishTasks.push(task);
    }

    // Parse Math Versions
    Object.entries(mathVersionCols).forEach(([ver, colIdx]) => {
        const cellContent = cols[colIdx];
        if (cellContent) {
            // Check if cell is just a day marker (e.g., "第一天") which sometimes repeats in math columns
            // If the cell content is exactly the day name, it's not a task.
            if (cellContent.trim() !== currentDay && cellContent.trim().length > 3) { // Length > 3 filters out short garbage
                 const task = parseTaskContent(cellContent);
                 if (task.content) {
                     const v = ver as MathVersion;
                     if (!plan.mathTasks[v]) plan.mathTasks[v] = [];
                     plan.mathTasks[v]!.push(task);
                 }
            }
        }
    });
  }
  
  // 3. Inject Missing Blank Days (Day 3 to Day 6)
  const extraDays = ['第三天', '第四天', '第五天', '第六天'];
  extraDays.forEach(day => {
      // If the day doesn't exist in the parsed data, add a blank one
      if (!dayPlans.find(d => d.dayName === day)) {
          dayPlans.push(createBlankDay(day));
      }
  });
  
  return dayPlans;
};