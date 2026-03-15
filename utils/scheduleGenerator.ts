import { STUDY_PLANS_BY_GRADE, SUBJECT_TIME_RANGES } from '../constants';
import { StudentInfo, ScheduleCardData, Subject, MathVersion, ScheduleSection } from '../types';

export const generateSchedulesForStudent = (student: StudentInfo): ScheduleCardData[] => {
  // Find the correct plan for the grade, default to '初二' if not found or if grade is empty
  const gradeKey = student.grade || '初二';
  // Check if we have data for this grade, otherwise fallback to '初二' or empty
  const planData = STUDY_PLANS_BY_GRADE[gradeKey] || STUDY_PLANS_BY_GRADE['初二'];

  return planData.map(dayPlan => {
    const sections: ScheduleSection[] = [];

    // Order: English -> Chinese -> Math (as requested)

    // 1. English Section
    if (dayPlan.englishTasks.length > 0) {
      sections.push({
        subject: Subject.ENGLISH,
        header: `${SUBJECT_TIME_RANGES[Subject.ENGLISH]} ${Subject.ENGLISH}`,
        tasks: dayPlan.englishTasks
      });
    }

    // 2. Chinese Section
    if (dayPlan.chineseTasks.length > 0) {
      sections.push({
        subject: Subject.CHINESE,
        header: `${SUBJECT_TIME_RANGES[Subject.CHINESE]} ${Subject.CHINESE}`,
        tasks: dayPlan.chineseTasks
      });
    }

    // 3. Math Section
    const version = student.mathVersion || MathVersion.RENJIA;
    const mathTasks = dayPlan.mathTasks[version] || dayPlan.mathTasks[MathVersion.RENJIA] || [];

    if (mathTasks.length > 0) {
      sections.push({
        subject: Subject.MATH,
        header: `${SUBJECT_TIME_RANGES[Subject.MATH]} ${Subject.MATH} (${version})`,
        tasks: mathTasks
      });
    }

    return {
      studentName: student.name,
      dayName: dayPlan.dayName,
      sections: sections
    };
  });
};