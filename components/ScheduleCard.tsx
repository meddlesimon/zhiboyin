import React from 'react';
import { ScheduleCardData } from '../types';

interface ScheduleCardProps {
  data: ScheduleCardData;
  isLast: boolean; // New prop to check if this is the last card for the student
}

export const ScheduleCard: React.FC<ScheduleCardProps> = ({ data, isLast }) => {
  // Helper function to insert spaces between Chinese characters and Numbers
  // This prevents text overlapping in PDF generation
  const formatContent = (text: string) => {
    if (!text) return text;
    return text
      .replace(/([\u4e00-\u9fa5])(\d)/g, '$1 $2') // Chinese followed by Digit
      .replace(/(\d)([\u4e00-\u9fa5])/g, '$1 $2'); // Digit followed by Chinese
  };

  // Only apply page-break if it is NOT the last card
  const containerClasses = `w-[210mm] max-w-4xl mx-auto bg-[#4a8ad4] p-3 rounded-lg shadow-xl print:shadow-none print:break-inside-avoid mb-8 ${isLast ? '' : 'page-break'}`;

  return (
    <div className={containerClasses}>
      {/* Notebook Binding Holes (Left side decoration) */}
      <div className="relative bg-[#fdfdfd] rounded-md min-h-[140mm] flex overflow-hidden">
        
        {/* Left binding strip */}
        <div className="w-12 bg-[#fdfdfd] flex flex-col items-center pt-8 space-y-8 flex-shrink-0 border-r border-dashed border-gray-300 relative z-10">
            {[...Array(8)].map((_, i) => (
                <div key={i} className="w-5 h-5 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 shadow-inner ring-1 ring-gray-400/50"></div>
            ))}
        </div>

        {/* Main Content Area - Grid Background */}
        <div className="flex-1 bg-grid-paper p-6 relative">
            
            {/* Header Section */}
            <div className="flex flex-col items-center justify-center mb-4">
                 {/* Title Badge */}
                <div className="relative mb-2">
                     {/* Orange highlight effect */}
                    <div className="absolute -bottom-2 left-0 right-0 h-3 bg-orange-300/50 -rotate-1 rounded-full transform scale-x-110"></div>
                    <h1 className="text-3xl font-black text-[#4a8ad4] tracking-wide relative z-10 font-sans">
                        {data.studentName}的寒假直播营课表
                    </h1>
                </div>
                {/* Subtitle: Day Name */}
                <div className="text-xl font-bold text-gray-600 mt-2 border-b-2 border-gray-300 px-8 pb-1">
                    北清领学营·{data.dayName}
                </div>
            </div>

            {/* Table */}
            <div className="border-2 border-[#5b9bd5] rounded-lg overflow-hidden bg-white mt-4">
                <table className="w-full text-sm border-collapse">
                    <thead>
                        <tr className="bg-[#5b9bd5] text-white">
                            <th className="py-2 px-4 text-center font-bold text-base w-[50%] border-r border-white/30">作业任务</th>
                            <th className="py-2 px-2 text-center font-bold text-base w-[15%] border-r border-white/30">预估时长</th>
                            <th className="py-2 px-2 text-center font-bold text-base w-[20%] border-r border-white/30">实际完成时间</th>
                            <th className="py-2 px-2 text-center font-bold text-base w-[15%]">提前/超时</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.sections.map((section, secIndex) => (
                            <React.Fragment key={secIndex}>
                                {/* Section Header Row */}
                                <tr className="bg-blue-50/80 border-b border-[#5b9bd5]/30 break-inside-avoid">
                                    <td colSpan={4} className="py-2 px-4 text-[#4a8ad4] font-extrabold text-base text-left border-l-4 border-l-[#4a8ad4]">
                                        {formatContent(section.header)}
                                    </td>
                                </tr>
                                {/* Tasks */}
                                {section.tasks.map((task, taskIndex) => {
                                    const isBlankRow = !task.content && !task.duration;
                                    return (
                                        <tr 
                                            key={`${secIndex}-${taskIndex}`} 
                                            className={`border-b border-[#5b9bd5]/30 hover:bg-gray-50 break-inside-avoid ${isBlankRow ? 'h-[36px]' : 'min-h-[36px]'}`}
                                        >
                                            <td className="py-2 px-4 text-gray-700 font-medium border-r border-[#5b9bd5]/30 pl-8 relative tracking-wide align-middle">
                                                {task.content && (
                                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#5b9bd5] rounded-full"></span>
                                                )}
                                                {formatContent(task.content)}
                                            </td>
                                            <td className="py-2 px-2 text-center text-gray-600 border-r border-[#5b9bd5]/30 font-medium align-middle">
                                                {formatContent(task.duration)}
                                            </td>
                                            <td className="py-2 px-2 border-r border-[#5b9bd5]/30">
                                                {/* Empty for manual entry */}
                                            </td>
                                            <td className="py-2 px-2">
                                                {/* Empty for manual entry */}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </React.Fragment>
                        ))}
                        
                        {/* Empty filler rows if needed */}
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