import { StudentInfo, ScheduleCardData, ScheduleSection, Subject, TaskItem } from '../types';

// 判断是否为小学生
const isPrimary = (grade: string): boolean => {
  return ['一年级', '二年级', '三年级', '四年级', '五年级', '六年级'].includes(grade);
};

// 课前准备（所有课表通用）
const warmupSection = (): ScheduleSection => ({
  header: '19:00~19:10  课前准备',
  subject: 'warmup',
  tasks: [
    {
      content: '拍作业 + 录入错题本：将日常作业拍照上传，手动点选题目录入错题本',
      duration: '10分钟'
    }
  ]
});

// ==================== 周六：正常学习 ====================

const saturdayEnglish = (score: number): ScheduleSection => ({
  header: '19:10~19:40  英语',
  subject: Subject.ENGLISH,
  tasks: [
    { content: '天天背单词：新单词学习 + 已学单词复习', duration: '10分钟' },
    score >= 80
      ? { content: '必考专项练：选择最薄弱专题进行专项练习', duration: '20分钟' }
      : { content: '校内同步练：完成本周校内同步练习题', duration: '20分钟' }
  ]
});

const saturdayMath = (): ScheduleSection => ({
  header: '19:50~20:20  数学',
  subject: Subject.MATH,
  tasks: [
    { content: 'AI精准学：进行知识点检测', duration: '10分钟' },
    { content: 'AI专属练：根据检测结果完成专属练习', duration: '15分钟' },
    { content: '错题练：复习本周错题', duration: '5分钟' }
  ]
});

const saturdayChinese = (score: number): ScheduleSection => ({
  header: '20:30~21:00  语文',
  subject: Subject.CHINESE,
  tasks: [
    { content: 'AI听写 / AI背诵：完成听写或背诵任务', duration: '10分钟' },
    score >= 80
      ? { content: '必考专项练：按薄弱项选择阅读、作文或基础知识练习', duration: '20分钟' }
      : { content: '校内同步练：完成本周校内同步练习题', duration: '20分钟' }
  ]
});

// ==================== 周日：备考冲刺 ====================

const examSection = (
  header: string,
  subject: Subject,
  aiMode: string,
  lastTask: TaskItem
): ScheduleSection => ({
  header,
  subject,
  tasks: [
    { content: `AI精准学（${aiMode}）：检测本单元知识点，识别薄弱项`, duration: '15分钟' },
    {
      content: '重难点提分课：针对严重/中度薄弱知识点，课后进行专项学习',
      duration: '5分钟'
    },
    lastTask
  ]
});

const sundayEnglish = (grade: string): ScheduleSection =>
  examSection(
    '19:10~19:40  英语',
    Subject.ENGLISH,
    '标准模式',
    isPrimary(grade)
      ? { content: '趣味分级练：闯关游戏形式巩固本单元知识点', duration: '10分钟' }
      : { content: '名校真题练：选择本市重点中学期中考卷限时练习', duration: '10分钟' }
  );

const sundayMath = (grade: string): ScheduleSection =>
  examSection(
    '19:50~20:20  数学',
    Subject.MATH,
    '备考模式',
    isPrimary(grade)
      ? { content: '趣味分级练：闯关游戏形式巩固本单元知识点', duration: '10分钟' }
      : { content: '名校真题练：选择本市重点中学期中考卷限时练习', duration: '10分钟' }
  );

const sundayChinese = (grade: string): ScheduleSection =>
  examSection(
    '20:30~21:00  语文',
    Subject.CHINESE,
    '备考模式',
    isPrimary(grade)
      ? { content: '趣味分级练：闯关游戏形式巩固本单元知识点', duration: '10分钟' }
      : { content: '名校真题练：选择本市重点中学期中考卷限时练习', duration: '10分钟' }
  );

// ==================== 主入口 ====================

export const generateSchedulesForStudent = (student: StudentInfo): ScheduleCardData[] => {
  const { name, grade, device, scores } = student;

  // 周六：正常学习
  const saturday: ScheduleCardData = {
    studentName: name,
    grade,
    device,
    dayName: '周六·常规的预习复习',
    sections: [
      warmupSection(),
      saturdayEnglish(scores.english),
      saturdayMath(),
      saturdayChinese(scores.chinese)
    ]
  };

  // 周日：备考冲刺
  const sunday: ScheduleCardData = {
    studentName: name,
    grade,
    device,
    dayName: '周日·备考冲刺专项',
    sections: [
      warmupSection(),
      sundayEnglish(grade),
      sundayMath(grade),
      sundayChinese(grade)
    ]
  };

  return [saturday, sunday];
};
