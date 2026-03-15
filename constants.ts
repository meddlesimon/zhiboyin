import { DayPlan, MathVersion, Subject } from './types';
import { parseCurriculumCsv } from './utils/curriculumParser';
import { GRADE_1_CSV, GRADE_2_CSV, GRADE_3_CSV, GRADE_4_CSV, GRADE_5_CSV, GRADE_6_CSV, GRADE_7_CSV, GRADE_8_CSV } from './data/curriculumData';

export const SUBJECT_TIME_RANGES = {
  [Subject.ENGLISH]: "14:00~14:30",
  [Subject.CHINESE]: "14:40~15:10",
  [Subject.MATH]: "15:20~15:50"
};

// Parse the Raw CSV Data immediately
const GRADE_1_DATA = parseCurriculumCsv(GRADE_1_CSV);
const GRADE_2_DATA = parseCurriculumCsv(GRADE_2_CSV);
const GRADE_3_DATA = parseCurriculumCsv(GRADE_3_CSV);
const GRADE_4_DATA = parseCurriculumCsv(GRADE_4_CSV);
const GRADE_5_DATA = parseCurriculumCsv(GRADE_5_CSV);
const GRADE_6_DATA = parseCurriculumCsv(GRADE_6_CSV);
const GRADE_7_DATA = parseCurriculumCsv(GRADE_7_CSV);
const GRADE_8_DATA = parseCurriculumCsv(GRADE_8_CSV);

// Mapping grades to their data
export const STUDY_PLANS_BY_GRADE: Record<string, DayPlan[]> = {
    // Grade 8 Mappings
    '初二': GRADE_8_DATA,
    '八年级': GRADE_8_DATA,
    '8年级': GRADE_8_DATA,
    
    // Grade 7 Mappings
    '初一': GRADE_7_DATA,
    '七年级': GRADE_7_DATA,
    '7年级': GRADE_7_DATA,
    
    // Primary Mappings
    '一年级': GRADE_1_DATA,
    '1年级': GRADE_1_DATA,
    '二年级': GRADE_2_DATA,
    '2年级': GRADE_2_DATA,
    '三年级': GRADE_3_DATA,
    '3年级': GRADE_3_DATA,
    '四年级': GRADE_4_DATA,
    '4年级': GRADE_4_DATA,
    '五年级': GRADE_5_DATA,
    '5年级': GRADE_5_DATA,
    '六年级': GRADE_6_DATA,
    '6年级': GRADE_6_DATA,
};

// Demo data format updated to TSV to match "Excel Copy Paste"
export const DEMO_STUDENT_CSV = `姓名	年级	数学教材版本
张小明	初二	人教版
李华	初一	北师大版
王苏苏	四年级	苏教版
赵沪生	五年级	人教版`;

// Helper arrays for UI Dropdowns
export const AVAILABLE_GRADES = Object.keys(STUDY_PLANS_BY_GRADE);
export const AVAILABLE_MATH_VERSIONS = Object.values(MathVersion).filter(v => v !== MathVersion.OTHER);