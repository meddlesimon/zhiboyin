import React from 'react';

interface IntroPageProps {
  studentName: string;
  grade: string;
  device: string;
}

// 复用 ScheduleCard 的外框+活页孔结构
const PageShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="w-[210mm] max-w-4xl mx-auto bg-[#4a8ad4] p-3 rounded-lg shadow-xl print:shadow-none mb-8">
    <div className="relative bg-[#fdfdfd] rounded-md flex overflow-hidden">
      {/* 左侧活页孔装订条 */}
      <div className="w-12 bg-[#fdfdfd] flex flex-col items-center pt-8 space-y-8 flex-shrink-0 border-r border-dashed border-gray-300 relative z-10">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="w-5 h-5 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 shadow-inner ring-1 ring-gray-400/50"></div>
        ))}
      </div>
      {/* 主内容 */}
      <div className="flex-1 p-6 relative">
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
        {children}
      </div>
    </div>
  </div>
);

// 节标题（与课表科目行一致：左蓝竖线 + 蓝色淡底）
const SectionTitle: React.FC<{ number: string; title: string }> = ({ number, title }) => (
  <div className="flex items-center mb-3 mt-5 bg-blue-50/80 border-l-4 border-l-[#4a8ad4] rounded-r-md px-3 py-2">
    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#4a8ad4] text-white text-base font-bold mr-2 flex-shrink-0">{number}</span>
    <span className="text-[#4a8ad4] font-extrabold text-base">{title}</span>
  </div>
);

export const IntroPages: React.FC<IntroPageProps> = ({ studentName, grade, device }) => {
  return (
    <>
      {/* ==================== 第一页 ==================== */}
      <PageShell>
        {/* 主标题 */}
        <div className="flex flex-col items-center justify-center mb-5 mt-2">
          <div className="relative mb-2 text-center">
            <div className="absolute -bottom-2 left-0 right-0 h-3 bg-orange-300/50 -rotate-1 rounded-full transform scale-x-110"></div>
            <h1 className="text-3xl font-black text-[#4a8ad4] tracking-wide relative z-10 font-sans leading-snug">
              北清领学营 26 年春季学期
            </h1>
          </div>
          <h1 className="text-3xl font-black text-[#4a8ad4] tracking-wide font-sans mt-3">
            周末直播营入营指南
          </h1>
          <div className="mt-3 text-lg font-bold text-gray-600 border-b-2 border-gray-300 px-8 pb-1">
            2026 年春季学期
          </div>
        </div>

        {/* 学生信息条 */}
        <div className="flex justify-end mb-4">
          <div className="inline-flex gap-4 border border-gray-200 rounded-lg px-4 py-2 bg-gray-50 text-sm">
            <span><span className="text-gray-400 text-xs">姓名 </span><span className="font-bold text-gray-700">{studentName}</span></span>
            <span><span className="text-gray-400 text-xs">年级 </span><span className="font-bold text-gray-700">{grade}</span></span>
            <span><span className="text-gray-400 text-xs">学习机 </span><span className="font-bold text-gray-700">{device}</span></span>
          </div>
        </div>

        {/* 开篇段落 */}
        <div className="border-l-4 border-[#4a8ad4] bg-blue-50/60 rounded-r-xl px-4 py-3 mb-4 text-sm text-gray-700 leading-relaxed">
          亲爱的家长和同学们，在这个新的学期里，北大老师将每个周末在直播间陪伴同学们学习，带大家用学习机完成<strong className="text-[#4a8ad4]">预习、复习、查缺补漏、备考冲刺</strong>的全过程，掌握北大老师的独门秘籍——<strong className="text-[#4a8ad4]">限时训练法</strong>。
        </div>

        {/* ── 第一节：在直播营里具体教什么？ ── */}
        <SectionTitle number="1" title="在直播营里具体教什么？" />

        {/* 叶子葳老师简介卡 */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-4 shadow-sm">
          <p className="font-black text-gray-900 text-base">主讲导师：叶子葳老师</p>
          <p className="text-xs text-gray-500 mt-1">北京大学光华管理学院硕士 / 高考数学满分（150分）/ 专业课成绩全国第一</p>
        </div>

        {/* 六个教学内容 —— 2×3 小卡片网格 */}
        <div className="grid grid-cols-2 gap-2 mb-8">
          {[
            { icon: '📖', title: '语数英预习', desc: '提前走通核心知识点，上课快人一步', bg: 'bg-blue-50', border: 'border-blue-200' },
            { icon: '📅', title: '制定学习计划', desc: '手把手教你高效规划每日学习', bg: 'bg-green-50', border: 'border-green-200' },
            { icon: '⏱', title: '限时训练法', desc: '规定时间完成任务，改掉拖延坏习惯', bg: 'bg-orange-50', border: 'border-orange-200' },
            { icon: '🔍', title: '复习查缺补漏', desc: '巩固课内知识，找出并补齐薄弱点', bg: 'bg-purple-50', border: 'border-purple-200' },
            { icon: '🏆', title: '考前冲刺指导', desc: '单元 / 期中 / 期末，针对性训练拿高分', bg: 'bg-red-50', border: 'border-red-200' },
            { icon: '💡', title: '全方位用好学习机', desc: '分享学霸经验，养成科学高效学习习惯', bg: 'bg-cyan-50', border: 'border-cyan-200' },
          ].map((card, i) => (
            <div key={i} className={`${card.bg} border ${card.border} rounded-xl p-3 flex items-start gap-2`}>
              <span className="text-lg flex-shrink-0 mt-0.5">{card.icon}</span>
              <div>
                <p className="font-bold text-gray-800 text-xs leading-snug">{card.title}</p>
                <p className="text-xs text-gray-500 mt-0.5 leading-snug">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ── 第二节：为什么要在直播间带着大家来学习 ── */}
        <SectionTitle number="2" title="为什么我们要在直播间带着大家来学习" />

        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-3">
          {[
            { num: '①', title: '学习机是高效学习利器', text: 'AI 时代的学习工具，借助 AI 技术帮大家学得更快更好。' },
            { num: '②', title: '带大家探索学习机各种高效实用的功能', text: '很多同学不熟悉学习机的正确用法，老师在直播间全程带学，专职班主任全程盯学。' },
            { num: '③', title: '我们要怎么来学习——限时训练法', text: '规定时间内完成任务，告别拖延，提升专注力与效率，北大老师亲授独门秘籍。' },
          ].map((r) => (
            <div key={r.num} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#7fb3e0] text-white text-xs font-bold flex items-center justify-center mt-0.5">{r.num}</span>
              <div>
                <span className="font-bold text-gray-800">{r.title}：</span>
                <span>{r.text}</span>
              </div>
            </div>
          ))}
        </div>
      </PageShell>

      {/* 强制分页符 */}
      <div className="page-break"></div>

      {/* ==================== 第二页 ==================== */}
      <PageShell>
        {/* ── 第三节：每日流程安排 ── */}
        <SectionTitle number="3" title="每日流程安排：限时、专注、有复盘" />

        {/* 提前进入提示 */}
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 mb-3 text-sm text-gray-700">
          <span className="text-[#4a8ad4] font-bold flex-shrink-0">18:40 – 19:00</span>
          <span>新学员或对直播课流程不熟悉的同学可提前进入直播间，老师会手把手教大家怎么操作</span>
        </div>

        {/* 课表 */}
        <div className="border-2 border-[#5b9bd5] rounded-lg overflow-hidden bg-white mb-3">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-[#5b9bd5] text-white">
                <th className="py-2 px-4 text-center font-bold border-r border-white/30 w-[35%]">时间段</th>
                <th className="py-2 px-4 text-center font-bold w-[65%]">安排内容</th>
              </tr>
            </thead>
            <tbody>
              {[
                { time: '19:00 – 19:10', content: '用学习机录入日常作业', accent: false },
                { time: '19:10 – 19:40', content: '英语课', accent: true },
                { time: '19:40 – 19:50', content: '休息', accent: false },
                { time: '19:50 – 20:20', content: '数学课', accent: true },
                { time: '20:20 – 20:30', content: '休息', accent: false },
                { time: '20:30 – 21:00', content: '语文课', accent: true },
              ].map((row, i) => (
                <tr key={i} className={`border-b border-[#5b9bd5]/30 ${row.accent ? 'bg-blue-50/60' : 'bg-white'}`}>
                  <td className="py-2 px-4 font-bold text-[#4a8ad4] border-r border-[#5b9bd5]/30 text-center">{row.time}</td>
                  <td className="py-2 px-4 text-gray-700 font-medium">{row.content}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 浅黄色提醒框 */}
        <div className="bg-yellow-50 border border-yellow-300 rounded-xl p-3 mb-5 flex gap-2 text-sm text-gray-700 leading-relaxed">
          <span className="text-yellow-500 font-bold flex-shrink-0 text-base">⚠</span>
          <span>
            <strong className="text-yellow-700">老师提醒：</strong>
            直播间全程需要闭麦使用学习机，如果学生迟到，或是新学员没提前进来、不了解学习机使用方法，老师会在微信群留言，或在评论区私信告诉你操作方法，不会直接开麦克风，避免影响其他同学学习。
          </span>
        </div>

        {/* ── 第四节：上课准备 ── */}
        <SectionTitle number="4" title="上课准备" />

        <div className="mb-6">
          {/* 步骤1和2：左右并排 */}
          <div className="grid grid-cols-2 gap-3 mb-3">
            {[
              {
                step: '1',
                title: '准备好学习机',
                desc: '提前连好手写笔，保证学习机电量充足，建议插上电源线使用',
              },
              {
                step: '2',
                title: '准备腾讯会议',
                desc: '拿出另外一台手机、平板或者电脑，安装好腾讯会议，按照老师的示意图提前架好设备',
              },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl p-4">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#7fb3e0] text-white font-bold text-sm flex items-center justify-center shadow">{s.step}</span>
                <div>
                  <p className="font-bold text-gray-800 text-sm">{s.title}</p>
                  <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* 第三步：调整摄像头 + 注意事项 */}
          <div className="flex items-start gap-3 bg-gray-50 border border-gray-200 rounded-xl p-4">
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#7fb3e0] text-white font-bold text-sm flex items-center justify-center shadow">3</span>
            <div className="flex-1">
              <p className="font-bold text-gray-800 text-sm">调整摄像头位置</p>
              <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                保证老师可以看到学生的脸，同时露出学习机的一个小角，可以参考下方示意图。
              </p>
              <div className="mt-2 bg-yellow-50 border border-yellow-300 rounded-lg px-3 py-2 flex gap-1.5 text-xs text-gray-700 leading-relaxed">
                <span className="text-yellow-500 font-bold flex-shrink-0">⚠️</span>
                <span><strong className="text-yellow-700">注意事项：</strong>上课必须全程打开摄像头，老师会点名，时刻关注孩子的学习状态，不开摄像头的同学会被老师请出直播间。</span>
              </div>
              {/* 摄像头示意图：放大 */}
              <div className="mt-3 flex justify-center">
                <img
                  src="/camera-guide.png"
                  alt="摄像头架设示意图"
                  className="w-72 rounded-lg border border-gray-200 object-cover"
                />
              </div>
            </div>
          </div>
        </div>

      </PageShell>
    </>
  );
};
