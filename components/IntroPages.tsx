import React from 'react';
import { BookOpen, Target, Clock, Zap, CheckCircle, Smartphone, Video, Monitor, Camera } from 'lucide-react';

export const IntroPages: React.FC = () => {
  // Page 1 Styles (Large & Vivid)
  const ContainerClassPage1 = "w-[210mm] max-w-4xl mx-auto bg-white p-10 mb-8 rounded-lg shadow-xl print:shadow-none text-gray-800 font-sans border-t-8 border-blue-500 relative overflow-hidden";
  const TitleClassPage1 = "text-4xl font-black text-center text-blue-600 mb-8 tracking-wide";
  const SectionTitleClassPage1 = "flex items-center text-2xl font-bold text-gray-800 mb-6 pb-2 border-b-2 border-blue-100";
  
  // Page 2 Styles (Compact to fit one page)
  // Reduced vertical padding (py-4) to accommodate larger image
  const ContainerClassPage2 = "w-[210mm] max-w-4xl mx-auto bg-white px-8 py-8 mb-8 rounded-lg shadow-xl print:shadow-none text-gray-800 font-sans border-t-8 border-blue-500 relative overflow-hidden";
  const TitleClassPage2 = "text-2xl font-black text-center text-blue-600 mb-6 tracking-wide";
  const SectionTitleClassPage2 = "flex items-center text-lg font-bold text-gray-800 mb-4 pb-1 border-b-2 border-blue-100";

  return (
    <>
      {/* ==================== 第一页：入营指南 & 为什么要预习 (保持大字号) ==================== */}
      <div className={ContainerClassPage1}>
        {/* Decorator Background */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-50 rounded-bl-full -z-0 opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-orange-50 rounded-tr-full -z-0 opacity-50"></div>

        <div className="relative z-10">
          <h1 className={TitleClassPage1}>📚 北清领学营·寒假直播营入营指南</h1>
          
          <div className="bg-blue-50 p-6 rounded-xl mb-8 border-l-8 border-blue-400">
            <p className="font-medium text-gray-700 leading-loose text-lg">
              <span className="font-bold text-blue-700 text-xl">亲爱的家长和同学们：</span><br/>
              在这个假期，北大老师将通过 6 天的直播陪伴，带同学们使用学习机走通“语数英预习”的全过程，掌握高效的“限时训练法”。
            </p>
          </div>

          {/* Section 1: 具体教什么 */}
          <div className="mb-10">
            <h2 className={SectionTitleClassPage1}>
              <span className="bg-blue-100 text-blue-600 p-2 rounded-lg mr-3"><BookOpen className="w-6 h-6" /></span>
              一、在直播营里具体教什么？
            </h2>

            {/* 导师介绍 */}
            <div className="flex bg-white border-2 border-blue-100 rounded-2xl p-5 mb-6 shadow-sm items-start">
               <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-xl mb-2">主讲导师：叶子葳老师</h3>
                  <p className="text-base text-gray-600 leading-relaxed">北京大学光华管理学院硕士 / 高考数学满分（150分）/ 专业课成绩全国第一</p>
               </div>
            </div>

            {/* 学习目标 Grid */}
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 shadow-sm">
                <h4 className="font-bold text-orange-700 mb-2 flex items-center text-lg"><Target className="w-5 h-5 mr-2"/> 走通语数英预习</h4>
                <p className="text-base text-gray-700 leading-relaxed">每天2小时，带大家把下学期语数英核心知识点提前过一遍，开学快人一步。</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl border border-green-100 shadow-sm">
                <h4 className="font-bold text-green-700 mb-2 flex items-center text-lg"><Clock className="w-5 h-5 mr-2"/> 学会制定学习计划</h4>
                <p className="text-base text-gray-700 leading-relaxed">手把手教你怎么制定高效学习计划，准备好第一天和第二天的学习内容。</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 shadow-sm">
                <h4 className="font-bold text-purple-700 mb-2 flex items-center text-lg"><Smartphone className="w-5 h-5 mr-2"/> 真正用好学习机</h4>
                <p className="text-base text-gray-700 leading-relaxed">很多同学买了学习机不会用，老师直播带你把工具真正用起来。</p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 shadow-sm">
                <h4 className="font-bold text-blue-700 mb-2 flex items-center text-lg"><Zap className="w-5 h-5 mr-2"/> 亲授“限时训练法”</h4>
                <p className="text-base text-gray-700 leading-relaxed">帮助同学在规定时间内完成任务，改掉拖延习惯。</p>
              </div>
            </div>
          </div>

          {/* Section 2: 为什么要预习 */}
          <div>
            <h2 className={SectionTitleClassPage1}>
              <span className="bg-orange-100 text-orange-600 p-2 rounded-lg mr-3"><CheckCircle className="w-6 h-6" /></span>
              二、为什么非要在寒假做预习？
            </h2>
            <p className="mb-4 text-gray-600 italic text-lg">我们常说“预习准，开学稳”，实实在在的好处有三点：</p>
            
            <ul className="space-y-4">
              <li className="flex items-start p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mt-0.5 mr-4">1</div>
                <div>
                  <span className="font-bold text-gray-800 text-lg">多学一遍，底气更足：</span>
                  <p className="text-gray-600 text-base mt-1">寒假预习一遍，开学老师讲一遍。同样的知识学两遍，孩子在课堂上反应更快，自信心更强。</p>
                </div>
              </li>
              <li className="flex items-start p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mt-0.5 mr-4">2</div>
                <div>
                  <span className="font-bold text-gray-800 text-lg">标记难点，有的放矢：</span>
                  <p className="text-gray-600 text-base mt-1">在直播营预习时，没听懂的地方先记下来。开学后，孩子会带着这些“具体问题”去听课，听课效率翻倍。</p>
                </div>
              </li>
              <li className="flex items-start p-2 hover:bg-gray-50 rounded-lg transition-colors">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-lg mt-0.5 mr-4">3</div>
                <div>
                  <span className="font-bold text-gray-800 text-lg">培养自主学习习惯：</span>
                  <p className="text-gray-600 text-base mt-1">跟着老师练 6 天，孩子就能明白：没有老师盯着的时候，自己该如何利用学习机和课表进行高效自学。</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 强制分页符 */}
      <div className="page-break"></div>

      {/* ==================== 第二页：每日流程 & 硬件准备 (紧凑排版) ==================== */}
      <div className={ContainerClassPage2}>
         {/* Decorator Background */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-green-50 rounded-br-full -z-0 opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-50 rounded-tl-full -z-0 opacity-50"></div>

        <div className="relative z-10">
          <h2 className={TitleClassPage2}>📅 每日流程与准备工作</h2>

          {/* Section 3: 每日流程 */}
          <div className="mb-6">
            <h2 className={SectionTitleClassPage2}>
              <span className="bg-green-100 text-green-600 p-1.5 rounded-md mr-2"><Clock className="w-5 h-5" /></span>
              三、每日流程安排：限时、专注、有复盘
            </h2>
            
            <div className="overflow-hidden border border-gray-200 rounded-lg shadow-sm">
              <table className="min-w-full text-xs sm:text-sm divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-3 py-2 text-left font-bold text-gray-700 w-1/5">时间段</th>
                    <th className="px-3 py-2 text-left font-bold text-gray-700 w-1/4">环节内容</th>
                    <th className="px-3 py-2 text-left font-bold text-gray-700">重点说明</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr className="hover:bg-gray-50">
                    <td className="px-3 py-2 font-mono text-blue-600 font-bold whitespace-nowrap">13:50 - 14:00</td>
                    <td className="px-3 py-2 font-medium">制定当日计划</td>
                    <td className="px-3 py-2 text-gray-600 text-xs">前2天老师示范，第3天起学生自己安排</td>
                  </tr>
                  <tr className="bg-gray-50/50 hover:bg-gray-100">
                    <td className="px-3 py-2 font-mono text-blue-600 font-bold whitespace-nowrap">14:00 - 14:30</td>
                    <td className="px-3 py-2 font-medium">英语预习课</td>
                    <td className="px-3 py-2 text-gray-600 text-xs">
                       30分钟高效预习
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50">
                    <td className="px-3 py-2 font-mono text-blue-600 font-bold whitespace-nowrap">14:40 - 15:10</td>
                    <td className="px-3 py-2 font-medium">语文预习课</td>
                    <td className="px-3 py-2 text-gray-600 text-xs">休息10分钟后开始，保持深度专注</td>
                  </tr>
                  <tr className="bg-gray-50/50 hover:bg-gray-100">
                    <td className="px-3 py-2 font-mono text-blue-600 font-bold whitespace-nowrap">15:20 - 15:50</td>
                    <td className="px-3 py-2 font-medium">数学预习课</td>
                    <td className="px-3 py-2 text-gray-600 text-xs">课间休息10分钟，保持脑力</td>
                  </tr>
                  <tr className="hover:bg-gray-50 bg-orange-50/30">
                    <td className="px-3 py-2 font-mono text-blue-600 font-bold whitespace-nowrap">15:50 - 16:00</td>
                    <td className="px-3 py-2 font-bold text-orange-700">难点登记卡</td>
                    <td className="px-3 py-2 font-bold text-gray-700 text-xs">
                        <span className="text-orange-600 mr-1">必做：</span>
                        记下今天没学透的点，留着开学问老师
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-3 bg-yellow-50 p-3 rounded-lg border border-yellow-200 flex items-center shadow-sm">
               <span className="text-xl mr-3">💡</span>
               <div className="text-sm text-yellow-800">
                 <strong className="text-yellow-900">老师提醒：</strong> 直播间请保持闭麦。遇到操作问题或没听懂的地方，请在微信群留言。
               </div>
            </div>
          </div>

          {/* Section 4: 上课准备 (Modified to Vertical Layout) */}
          <div className="mb-0">
             <h2 className={SectionTitleClassPage2}>
              <span className="bg-blue-100 text-blue-600 p-1.5 rounded-md mr-2"><Monitor className="w-5 h-5" /></span>
              四、上课准备：简单三步
            </h2>
            
            <div className="space-y-4 mt-4">
               {/* Step 1 */}
               <div className="flex items-center p-4 bg-blue-50 rounded-xl border border-blue-100 shadow-sm">
                  <div className="flex-shrink-0 w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 mr-5">
                     <Smartphone className="w-8 h-8" />
                  </div>
                  <div>
                      <h4 className="font-bold text-gray-800 text-lg mb-1">1. 准备学习机</h4>
                      <p className="text-gray-600 text-sm">建议全程插上电源，并连接好触控笔，确保电量充足。</p>
                  </div>
               </div>

               {/* Step 2 */}
               <div className="flex items-center p-4 bg-green-50 rounded-xl border border-green-100 shadow-sm">
                  <div className="flex-shrink-0 w-14 h-14 bg-green-100 rounded-full flex items-center justify-center text-green-600 mr-5">
                     <Video className="w-8 h-8" />
                  </div>
                  <div>
                      <h4 className="font-bold text-gray-800 text-lg mb-1">2. 安装腾讯会议</h4>
                      <p className="text-gray-600 text-sm">请使用<span className="font-bold">另一台设备</span>（手机或平板）安装腾讯会议，用于听老师指令。</p>
                  </div>
               </div>

               {/* Step 3 (Highly Emphasized) */}
               <div className="flex items-start p-5 bg-red-50 rounded-xl border-2 border-red-200 shadow-sm">
                  <div className="flex-shrink-0 w-14 h-14 bg-red-100 rounded-full flex items-center justify-center text-red-600 mr-5 mt-1">
                     <Camera className="w-8 h-8" />
                  </div>
                  <div>
                      <h4 className="font-bold text-red-800 text-lg mb-2">3. 架好摄像头（非常重要！）</h4>
                      <ul className="list-disc pl-4 space-y-1.5 text-red-700 text-sm font-medium leading-relaxed">
                          <li>直播全程<span className="font-bold text-red-900 bg-red-100 px-1 rounded">必须打开摄像头</span>，镜头对准学生和学习机。</li>
                          <li>要让老师能同时看到<span className="font-bold">学生</span>和<span className="font-bold">正在使用的屏幕</span>。</li>
                          <li className="font-black bg-red-200/50 inline-block px-1 rounded text-red-900 mt-1">
                             ⚠️ 如果不打开摄像头，会被直接清退出直播间。
                          </li>
                      </ul>
                  </div>
               </div>
            </div>
          </div>

          {/* Closing */}
          <div className="text-center mt-6 border-t border-gray-100 pt-4">
             <p className="text-sm font-bold text-blue-800 mb-1">期待看到同学们通过这几天的努力，把下学期的基础打牢！</p>
             <p className="text-[10px] font-bold text-gray-500 tracking-widest">— 北清领学营全体教学组 —</p>
          </div>

        </div>
      </div>
      
      {/* 强制分页符 - 分隔说明页和正式课表 */}
      <div className="page-break"></div>
    </>
  );
};