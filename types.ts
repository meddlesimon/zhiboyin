export enum Subject {
  CHINESE = '语文',
  MATH = '数学',
  ENGLISH = '英语'
}

export enum MathVersion {
  RENJIA = '人教版',
  BEISHIDA = '北师大版',
  JIJIAO = '冀教版',
  SUJIAO = '苏教版',
  QINGDAO = '青岛六三', // 对应 CSV 中的 青岛六三
  QINGDAO_WUSI = '青岛五四', // 对应 CSV 中的 青岛五四
  HUJIAO = '沪教版',
  XIANGJIAO = '湘教版',
  HUKE = '沪科版',
  HUADONG = '华东师大版',
  BEIJING = '北京版',
  XINAN = '西南师大版', // 对应 西南大学版
  LUJIAO = '鲁教版', // 对应 鲁教版五四制
  SUKE = '苏科版', // 对应 苏科版
  ZHEJIAO = '浙教版', // 对应 浙教版
  OTHER = '其他'
}

export interface TaskItem {
  content: string;
  duration: string; // e.g., "10分钟"
}

export interface DayPlan {
  dayName: string; // "第一天", "第二天"
  chineseTasks: TaskItem[];
  englishTasks: TaskItem[];
  mathTasks: {
    [key in MathVersion]?: TaskItem[];
  };
}

export interface StudentInfo {
  name: string;
  grade: string;
  mathVersion: MathVersion;
}

export interface ScheduleSection {
  header: string; // e.g., "14:00 - 14:50 英语"
  subject: Subject;
  tasks: TaskItem[];
}

export interface ScheduleCardData {
  studentName: string;
  dayName: string;
  sections: ScheduleSection[];
}