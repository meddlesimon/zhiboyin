import React, { useState } from 'react';
import { FileText, Download, Package, Loader2, Trash2, ClipboardPaste, User } from 'lucide-react';
import { generateSchedulesForStudent } from './utils/scheduleGenerator';
import { ScheduleCard } from './components/ScheduleCard';
import { IntroPages } from './components/IntroPages';
import { ScheduleCardData } from './types';
import { DEMO_STUDENT_CSV } from './constants';
import { parseStudentCSV } from './utils/csvParser';

// Declare global variables for libraries loaded via script tags
declare var html2pdf: any;
declare var JSZip: any;
declare var saveAs: any;

// Group schedules by student for easier management
interface StudentGroup {
    studentName: string;
    schedules: ScheduleCardData[];
}

const App: React.FC = () => {
  const [studentGroups, setStudentGroups] = useState<StudentGroup[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState<string>('');

  // Form State
  const [pasteContent, setPasteContent] = useState('');

  const handleParseAndGenerate = () => {
    if (!pasteContent.trim()) {
      setError("请先粘贴内容");
      return;
    }
    setError(null);

    const students = parseStudentCSV(pasteContent);
    if (students.length === 0) {
        setError("未能识别学生数据，请确保格式正确（建议包含：姓名、年级、数学版本）");
        return;
    }

    const newGroups = students.map(student => {
        return {
            studentName: student.name,
            schedules: generateSchedulesForStudent(student)
        };
    });

    setStudentGroups(prev => [...newGroups, ...prev]);
    setPasteContent('');
  };

  const loadDemoData = () => {
      setPasteContent(DEMO_STUDENT_CSV);
  };

  const clearData = () => {
    setStudentGroups([]);
    setError(null);
  };

  const removeStudent = (index: number) => {
    setStudentGroups(prev => prev.filter((_, i) => i !== index));
  };

  // Shared config for PDF generation
  const getPdfOptions = (filename: string) => ({
    margin: 0,
    filename: filename,
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, scrollX: 0, scrollY: 0 },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['avoid-all', 'css', 'legacy'] }
  });

  const generatePdfFromClone = async (elementId: string, filename: string, isZipMode: boolean = false): Promise<any> => {
    const originalElement = document.getElementById(elementId);
    if (!originalElement) throw new Error("Element not found");

    if (typeof html2pdf === 'undefined') {
        throw new Error("PDF Library not loaded");
    }

    // 1. Create a container to hold the clone at the top of the page
    const container = document.createElement('div');
    container.style.position = 'absolute';
    container.style.top = '0';
    container.style.left = '0';
    container.style.width = '100%';
    container.style.zIndex = '-9999'; 
    container.style.background = '#f3f4f6'; 
    
    // 2. Clone the element
    const clone = originalElement.cloneNode(true) as HTMLElement;
    
    // START CHANGE: Reveal hidden elements (Day 2-8) in the clone so they appear in PDF
    const hiddenElements = clone.querySelectorAll('.ui-hidden-allow-pdf');
    hiddenElements.forEach((el) => {
        (el as HTMLElement).style.display = 'block';
        el.classList.remove('ui-hidden-allow-pdf');
    });
    // END CHANGE

    clone.style.margin = '0 auto'; 
    clone.style.display = 'block';
    
    container.appendChild(clone);
    document.body.appendChild(container);

    try {
        const opt = getPdfOptions(filename);
        const worker = html2pdf().set(opt).from(clone);
        
        if (isZipMode) {
            return await worker.output('blob');
        } else {
            await worker.save();
        }
    } finally {
        document.body.removeChild(container);
    }
  };

  const generateStudentPDF = async (student: StudentGroup, index: number) => {
    try {
        setIsDownloading(true);
        await generatePdfFromClone(
            `student-group-${index}`, 
            `${student.studentName}的寒假学习计划.pdf`
        );
    } catch (e) {
        alert("生成PDF失败，请重试");
        console.error(e);
    } finally {
        setIsDownloading(false);
    }
  };

  const handleDownloadAll = async () => {
    if (typeof JSZip === 'undefined' || typeof html2pdf === 'undefined') {
        setError("组件库尚未加载完成，请刷新页面重试");
        return;
    }

    setIsDownloading(true);
    setDownloadProgress('准备开始打包...');

    try {
        const zip = new JSZip();
        const folder = zip.folder("学生寒假计划PDF");

        for (let i = 0; i < studentGroups.length; i++) {
            const group = studentGroups[i];
            setDownloadProgress(`正在生成 ${group.studentName} 的计划表 (${i + 1}/${studentGroups.length})...`);
            
            const pdfBlob = await generatePdfFromClone(
                `student-group-${i}`, 
                `${group.studentName}的寒假学习计划.pdf`,
                true
            );
            
            folder.file(`${group.studentName}的寒假学习计划.pdf`, pdfBlob);
        }

        setDownloadProgress('正在压缩文件...');
        const content = await zip.generateAsync({ type: "blob" });
        saveAs(content, "所有学生寒假计划打包.zip");
        setDownloadProgress('');
    } catch (err) {
        console.error(err);
        setError("批量生成过程中发生错误，请重试");
    } finally {
        setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header & Input Panel */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          
          {/* Title Row */}
          <div className="flex justify-between items-center mb-4">
             <div className="flex items-center space-x-2">
                <div className="bg-blue-600 p-2 rounded-lg">
                    <FileText className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-gray-900">寒假限时训练生成器</h1>
              </div>
              <div className="flex items-center space-x-4">
                  <div className="text-sm text-gray-500 hidden sm:block">
                      已添加 {studentGroups.length} 位学生
                  </div>
                  {studentGroups.length > 0 && (
                    <div className="flex space-x-2">
                        <button
                            onClick={handleDownloadAll}
                            disabled={isDownloading}
                            className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium transition-colors shadow-sm disabled:opacity-50 text-sm"
                        >
                            {isDownloading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Package className="h-4 w-4 mr-2" />}
                            打包下载
                        </button>
                        <button
                            onClick={clearData}
                            disabled={isDownloading}
                            className="flex items-center justify-center px-3 py-2 bg-white text-gray-500 border border-gray-300 rounded-md hover:bg-red-50 hover:text-red-600 transition-colors shadow-sm disabled:opacity-50"
                            title="清空列表"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                  )}
              </div>
          </div>

          {/* Input Form */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
             <div className="mb-2 flex justify-between items-center">
                 <label className="block text-xs font-semibold text-gray-500 uppercase">粘贴学生名单 (Excel 格式)</label>
                 <button onClick={loadDemoData} className="text-xs text-blue-600 hover:text-blue-800 hover:underline">
                     填写演示数据
                 </button>
             </div>
             
             <textarea
                value={pasteContent}
                onChange={(e) => setPasteContent(e.target.value)}
                placeholder={'请直接粘贴 Excel 表格内容...\n格式示例：\n姓名\t年级\t数学版本\n张三\t初二\t人教版\n李四\t四年级\t苏教版'}
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border p-3 h-32 font-mono text-sm whitespace-pre"
                disabled={isDownloading}
             />

             <div className="mt-3">
                <button
                    onClick={handleParseAndGenerate}
                    disabled={isDownloading || !pasteContent.trim()}
                    className="w-full sm:w-auto flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium transition-colors shadow-sm disabled:opacity-50"
                >
                    <ClipboardPaste className="h-4 w-4 mr-2" />
                    解析并生成课表
                </button>
             </div>
          </div>
        </div>
        
        {/* Error Message */}
        {error && (
            <div className="max-w-7xl mx-auto px-4 py-2">
                <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-r-md flex justify-between items-center">
                    <p className="text-sm text-red-700">{error}</p>
                    <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600">×</button>
                </div>
            </div>
        )}

        {/* Progress Bar */}
        {isDownloading && (
             <div className="max-w-7xl mx-auto px-4 py-2">
                <div className="bg-blue-50 border border-blue-200 rounded-md p-3 flex items-center justify-between">
                    <span className="text-sm text-blue-800 font-medium">{downloadProgress}</span>
                    <Loader2 className="h-4 w-4 text-blue-600 animate-spin" />
                </div>
             </div>
        )}
      </div>

      {/* Main Content List */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {studentGroups.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-300">
            <div className="mx-auto h-20 w-20 text-blue-100 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                <User className="h-10 w-10 text-blue-400" />
            </div>
            <h3 className="mt-2 text-lg font-medium text-gray-900">暂无数据</h3>
            <p className="mt-1 text-sm text-gray-500 max-w-sm mx-auto">
              请在上方粘贴学生信息表格，我们将为您自动生成对应的学习计划。
            </p>
          </div>
        ) : (
          <div className="space-y-12">
            {studentGroups.map((group, index) => (
              <div key={`${group.studentName}-${index}`} className="bg-gray-50 p-4 rounded-xl border border-gray-200 relative group">
                 
                 {/* Remove Button (Visible on Hover/Focus) */}
                 <button 
                    onClick={() => removeStudent(index)}
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-500 hover:bg-white rounded-full transition-all opacity-100 sm:opacity-0 sm:group-hover:opacity-100 z-10 no-print"
                    title="移除此学生"
                 >
                    <Trash2 className="h-5 w-5" />
                 </button>

                 {/* Student Header & Actions */}
                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 no-print bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center mb-4 sm:mb-0">
                        <span className="w-1.5 h-6 bg-blue-500 rounded-full mr-3"></span>
                        {group.studentName} 的学习计划
                    </h2>
                    <button
                        onClick={() => generateStudentPDF(group, index)}
                        disabled={isDownloading}
                        className="flex items-center px-4 py-2 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md shadow-sm transition-colors disabled:opacity-50 w-full sm:w-auto justify-center"
                    >
                        <Download className="h-4 w-4 mr-2" />
                        下载PDF
                    </button>
                 </div>

                 {/* Printable Area for this Student */}
                 <div id={`student-group-${index}`}>
                    {/* 1. Intro Pages (Visible in PDF and UI) */}
                    <IntroPages />

                    {/* 2. Schedule Cards */}
                    {group.schedules.map((schedule, sIdx) => (
                        <div 
                            key={`${group.studentName}-${schedule.dayName}-${sIdx}`} 
                            // Only show Day 1 (sIdx === 0) in the UI to save space. 
                            // Hide Day 2-8 using 'ui-hidden-allow-pdf', which will be revealed during PDF generation.
                            className={`schedule-card-container ${sIdx > 0 ? 'ui-hidden-allow-pdf' : ''}`}
                        >
                            <ScheduleCard 
                                data={schedule} 
                                isLast={sIdx === group.schedules.length - 1} 
                            />
                        </div>
                    ))}
                 </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default App;