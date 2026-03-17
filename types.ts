export enum Subject {
  CHINESE = '语文',
  MATH = '数学',
  ENGLISH = '英语'
}

export interface Scores {
  chinese: number;
  math: number;
  english: number;
}

export interface StudentInfo {
  name: string;
  grade: string;
  device: string; // 学习机品牌，e.g. "学而思"
  scores: Scores;
}

export interface TaskItem {
  content: string;
  duration: string; // e.g., "10分钟"
}

export interface ScheduleSection {
  header: string; // e.g., "19:10~19:40 英语"
  subject: Subject | 'warmup';
  tasks: TaskItem[];
}

export interface ScheduleCardData {
  studentName: string;
  grade: string;
  device: string;
  dayName: string; // "周六·正常学习" 或 "周日·备考冲刺"
  sections: ScheduleSection[];
}
