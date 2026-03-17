import React from 'react';
import { ScheduleCardData } from '../types';

interface ScheduleCardProps {
  data: ScheduleCardData;
  isLast: boolean;
}

export const ScheduleCard: React.FC<ScheduleCardProps> = ({ data, isLast }) => {
  const formatContent = (text: string) => {
    if (!text) return text;
    return text
      .replace(/([\u4e00-\u9fa5])(\d)/g, '$1 $2')
      .replace(/(\d)([\u4e00-\u9fa5])/g, '$1 $2');
  };

  // 将 "功能名：说明" 格式拆分渲染，前半部分加粗大字，后半部分小灰斜体
  const renderTaskContent = (text: string) => {
    if (!text) return null;
    const colonIdx = text.indexOf('：');
    if (colonIdx === -1) return <span>{formatContent(text)}</span>;
    const name = text.slice(0, colonIdx);
    const desc = text.slice(colonIdx + 1);
    return (
      <>
        <span className="font-bold text-gray-800 text-sm">{formatContent(name)}：</span>
        <span className="text-xs text-gray-400 italic">{formatContent(desc)}</span>
      </>
    );
  };

  const containerClasses = `w-[210mm] max-w-4xl mx-auto bg-[#4a8ad4] p-3 rounded-lg shadow-xl print:shadow-none print:break-inside-avoid mb-8 ${isLast ? '' : 'page-break'}`;

  return (
    <div className={containerClasses}>
      {/* 活页孔装饰 */}
      <div className="relative bg-[#fdfdfd] rounded-md min-h-[140mm] flex overflow-hidden">
        
        {/* 左侧装订条 */}
        <div className="w-12 bg-[#fdfdfd] flex flex-col items-center pt-8 space-y-8 flex-shrink-0 border-r border-dashed border-gray-300 relative z-10">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="w-5 h-5 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 shadow-inner ring-1 ring-gray-400/50 relative z-10"></div>
          ))}
        </div>

        {/* 主内容区 */}
        <div className="flex-1 bg-grid-paper px-6 py-10 relative">
          {/* 3条斜排水印，覆盖整页，若有若无 */}
          <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" style={{ zIndex: 0 }}>
            {(['18%', '50%', '82%'] as const).map((top, i) => (
              <div key={i} className="absolute left-0 right-0 flex justify-center" style={{ top }}>
                <span
                  className="text-2xl font-bold text-gray-400 tracking-widest whitespace-nowrap"
                  style={{ opacity: 0.07, transform: 'rotate(-15deg)' }}
                >
                  北大孙叶夫妇直播间
                </span>
              </div>
            ))}
          </div>

          {/* 标题区 */}
          <div className="flex flex-col items-center justify-center mb-4">
            <div className="relative mb-2">
              <div className="absolute -bottom-2 left-0 right-0 h-3 bg-orange-300/50 -rotate-1 rounded-full transform scale-x-110"></div>
              <h1 className="text-3xl font-black text-[#4a8ad4] tracking-wide relative z-10 font-sans">
                {data.studentName}的2026年春季学期课表
              </h1>
            </div>
            <div className="text-xl font-bold text-gray-600 mt-2 border-b-2 border-gray-300 px-8 pb-1">
              周末直播营·{data.dayName}
            </div>
          </div>

          {/* 表格 */}
          <div className="border-2 border-[#5b9bd5] rounded-lg overflow-hidden bg-white mt-4">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-[#5b9bd5] text-white">
                  <th className="py-2 px-4 text-center font-bold text-base w-[50%] border-r border-white/30">学习任务</th>
                  <th className="py-2 px-2 text-center font-bold text-base w-[15%] border-r border-white/30">预估时长</th>
                  <th className="py-2 px-2 text-center font-bold text-base w-[20%] border-r border-white/30">实际完成时间</th>
                  <th className="py-2 px-2 text-center font-bold text-base w-[15%]">提前/超时</th>
                </tr>
              </thead>
              <tbody>
                {data.sections.map((section, secIndex) => (
                  <React.Fragment key={secIndex}>
                    {/* 科目标题行 */}
                    <tr className="bg-blue-50/80 border-b border-[#5b9bd5]/30 break-inside-avoid">
                      <td colSpan={4} className="py-2 px-4 text-[#4a8ad4] font-extrabold text-base text-left border-l-4 border-l-[#4a8ad4]">
                        {formatContent(section.header)}
                      </td>
                    </tr>
                    {/* 任务行 */}
                    {section.tasks.map((task, taskIndex) => {
                      const isBlankRow = !task.content && !task.duration;
                      return (
                        <tr
                          key={`${secIndex}-${taskIndex}`}
                          className={`border-b border-[#5b9bd5]/30 hover:bg-gray-50 break-inside-avoid ${isBlankRow ? 'h-[36px]' : 'min-h-[36px]'}`}
                        >
                          <td className="py-2 px-4 text-gray-700 border-r border-[#5b9bd5]/30 pl-8 relative tracking-wide align-middle">
                            {task.content && (
                              <span className="absolute left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#5b9bd5] rounded-full"></span>
                            )}
                            {renderTaskContent(task.content)}
                          </td>
                          <td className="py-2 px-2 text-center text-gray-600 border-r border-[#5b9bd5]/30 font-medium align-middle">
                            {formatContent(task.duration)}
                          </td>
                          <td className="py-2 px-2 border-r border-[#5b9bd5]/30">
                            {/* 手填 */}
                          </td>
                          <td className="py-2 px-2">
                            {/* 手填 */}
                          </td>
                        </tr>
                      );
                    })}
                  </React.Fragment>
                ))}

                {/* 空行补足 */}
                {[...Array(Math.max(0, 3 - data.sections.length))].map((_, i) => (
                  <tr key={`empty-${i}`} className="border-b border-[#5b9bd5]/30 h-[38px] break-inside-avoid">
                    <td className="border-r border-[#5b9bd5]/30"></td>
                    <td className="border-r border-[#5b9bd5]/30"></td>
                    <td className="border-r border-[#5b9bd5]/30"></td>
                    <td></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </div>
  );
};
