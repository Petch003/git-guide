import {
  GitBranch,
  Terminal,
  Download,
  CheckCircle,
  Monitor,
  Apple,
  Package,
  GitCommit,
  GitMerge,
  GitPullRequest,
  Zap,
  Settings,
  BookOpen,
  ChevronRight,
  AlertCircle,
} from "lucide-react";

const installSteps = {
  windows: [
    {
      step: 1,
      title: "ดาวน์โหลด Git Installer",
      desc: 'ไปที่ git-scm.com แล้วคลิก "Download for Windows"',
      tip: "เลือกเวอร์ชัน 64-bit สำหรับเครื่องที่ใช้งานทั่วไป",
    },
    {
      step: 2,
      title: "รัน Installer",
      desc: "ดับเบิ้ลคลิกไฟล์ .exe แล้วกด Next ไปเรื่อยๆ",
      tip: 'ตัวเลือก "Git Bash" และ "Git GUI" ไว้ tick ทั้งคู่',
    },
    {
      step: 3,
      title: "เลือก Default Editor",
      desc: "แนะนำให้เลือก VS Code เป็น Default Editor",
      tip: 'เลือก "Use Visual Studio Code as Git\'s default editor"',
    },
    {
      step: 4,
      title: "ตรวจสอบการติดตั้ง",
      desc: 'เปิด Command Prompt แล้วพิมพ์ "git --version"',
      tip: "ถ้าขึ้น version number แสดงว่าติดตั้งสำเร็จแล้ว!",
    },
  ],
  mac: [
    {
      step: 1,
      title: "ติดตั้งผ่าน Homebrew (แนะนำ)",
      desc: 'เปิด Terminal แล้วพิมพ์: brew install git',
      tip: "ถ้ายังไม่มี Homebrew ติดตั้งที่ brew.sh ก่อน",
    },
    {
      step: 2,
      title: "หรือใช้ Xcode Command Line Tools",
      desc: 'พิมพ์: xcode-select --install แล้วรอดาวน์โหลด',
      tip: "วิธีนี้ไม่ต้องลง Homebrew แต่ได้ Git เวอร์ชันเก่ากว่า",
    },
    {
      step: 3,
      title: "ตรวจสอบการติดตั้ง",
      desc: 'พิมพ์ใน Terminal: git --version',
      tip: "ควรขึ้น git version 2.x.x ขึ้นไป",
    },
  ],
  linux: [
    {
      step: 1,
      title: "Ubuntu / Debian",
      desc: "sudo apt update && sudo apt install git",
      tip: "ใช้คำสั่งนี้บน Ubuntu, Debian, Linux Mint",
    },
    {
      step: 2,
      title: "Fedora / RHEL / CentOS",
      desc: "sudo dnf install git",
      tip: "สำหรับ CentOS 7 ให้ใช้ sudo yum install git",
    },
    {
      step: 3,
      title: "ตรวจสอบการติดตั้ง",
      desc: "git --version",
      tip: "ถ้าขึ้น version แสดงว่าพร้อมใช้งานแล้ว",
    },
  ],
};

const commands = [
  {
    cmd: "git init",
    desc: "สร้าง Git repository ใหม่ในโฟลเดอร์ปัจจุบัน",
    category: "เริ่มต้น",
  },
  {
    cmd: "git clone [url]",
    desc: "โคลน repository จาก remote มาที่เครื่อง",
    category: "เริ่มต้น",
  },
  {
    cmd: "git status",
    desc: "ดูสถานะไฟล์ที่เปลี่ยนแปลงใน working directory",
    category: "ตรวจสอบ",
  },
  {
    cmd: "git add .",
    desc: "เพิ่มไฟล์ทั้งหมดเข้า Staging Area",
    category: "บันทึก",
  },
  {
    cmd: "git commit -m 'message'",
    desc: "บันทึก snapshot พร้อมข้อความอธิบาย",
    category: "บันทึก",
  },
  {
    cmd: "git push origin main",
    desc: "อัปโหลดการเปลี่ยนแปลงไปยัง remote repository",
    category: "sync",
  },
  {
    cmd: "git pull",
    desc: "ดึงการเปลี่ยนแปลงล่าสุดจาก remote มาที่เครื่อง",
    category: "sync",
  },
  {
    cmd: "git branch [name]",
    desc: "สร้าง branch ใหม่สำหรับพัฒนา feature แยก",
    category: "branch",
  },
];

const categoryColors: Record<string, string> = {
  เริ่มต้น: "bg-blue-100 text-blue-700",
  ตรวจสอบ: "bg-amber-100 text-amber-700",
  บันทึก: "bg-emerald-100 text-emerald-700",
  sync: "bg-purple-100 text-purple-700",
  branch: "bg-rose-100 text-rose-700",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-5xl mx-auto text-center mb-12">
        <div className="inline-flex items-center justify-center p-3 bg-orange-500 rounded-2xl mb-4 shadow-lg shadow-orange-200">
          <GitBranch className="text-white w-10 h-10" />
        </div>
        <h1 className="text-4xl font-bold text-slate-900 mb-2">
          คู่มือการติดตั้งโปรแกรม Git
        </h1>
        <p className="text-lg text-slate-600">
          ระบบควบคุมเวอร์ชัน (Version Control) ที่นักพัฒนาทั่วโลกใช้งาน
        </p>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Section 1: What is Git */}
        <section className="md:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-orange-500" /> Git คืออะไร?
            </h2>
          </div>
          <div className="p-6">
            {/* Git workflow diagram */}
            <div className="bg-slate-900 rounded-xl p-6 shadow-2xl border-4 border-slate-800 mb-6">
              <div className="flex items-center justify-between gap-2 text-xs text-white">
                {/* Working Directory */}
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 bg-slate-700 rounded-xl flex items-center justify-center">
                    <Terminal className="w-6 h-6 text-slate-300" />
                  </div>
                  <span className="text-slate-400 text-center leading-tight">Working<br />Directory</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-emerald-400">
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-[10px] text-slate-500">git add</span>
                </div>
                {/* Staging Area */}
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 bg-amber-600/30 rounded-xl flex items-center justify-center border border-amber-500/30">
                    <Package className="w-6 h-6 text-amber-400" />
                  </div>
                  <span className="text-slate-400 text-center leading-tight">Staging<br />Area</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-emerald-400">
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-[10px] text-slate-500">git commit</span>
                </div>
                {/* Local Repo */}
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 bg-orange-600/30 rounded-xl flex items-center justify-center border border-orange-500/30">
                    <GitCommit className="w-6 h-6 text-orange-400" />
                  </div>
                  <span className="text-slate-400 text-center leading-tight">Local<br />Repository</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-emerald-400">
                  <ChevronRight className="w-4 h-4" />
                  <span className="text-[10px] text-slate-500">git push</span>
                </div>
                {/* Remote Repo */}
                <div className="flex flex-col items-center gap-2 flex-1">
                  <div className="w-12 h-12 bg-purple-600/30 rounded-xl flex items-center justify-center border border-purple-500/30">
                    <GitMerge className="w-6 h-6 text-purple-400" />
                  </div>
                  <span className="text-slate-400 text-center leading-tight">Remote<br />(GitHub)</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-sm text-orange-600 mb-1">1. Working Directory</h3>
                <p className="text-xs text-slate-500">โฟลเดอร์ที่เราทำงาน — แก้ไขไฟล์ได้ตามปกติ</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-sm text-orange-600 mb-1">2. Staging Area</h3>
                <p className="text-xs text-slate-500">พื้นที่ชั่วคราวก่อน commit — เลือกไฟล์ที่จะบันทึก</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-sm text-orange-600 mb-1">3. Local Repository</h3>
                <p className="text-xs text-slate-500">ฐานข้อมูลประวัติทั้งหมดที่อยู่ในเครื่องเรา</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <h3 className="font-bold text-sm text-orange-600 mb-1">4. Remote Repository</h3>
                <p className="text-xs text-slate-500">เซิร์ฟเวอร์กลาง เช่น GitHub, GitLab สำหรับทีม</p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: First Setup */}
        <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 flex flex-col">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <Settings className="w-5 h-5 text-purple-500" /> ตั้งค่าครั้งแรก
          </h2>
          <div className="space-y-5 flex-grow">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">ตั้งชื่อผู้ใช้</p>
              <div className="bg-slate-900 rounded-xl p-3 font-mono text-xs text-emerald-400">
                git config --global user.name &quot;Your Name&quot;
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">ตั้งอีเมล</p>
              <div className="bg-slate-900 rounded-xl p-3 font-mono text-xs text-emerald-400">
                git config --global user.email &quot;you@example.com&quot;
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">ตรวจสอบการตั้งค่า</p>
              <div className="bg-slate-900 rounded-xl p-3 font-mono text-xs text-emerald-400">
                git config --list
              </div>
            </div>
          </div>
          <div className="mt-6 p-4 bg-amber-50 rounded-2xl border border-amber-100">
            <p className="text-xs text-amber-700 italic font-medium flex gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              ต้องตั้งค่านี้ก่อนทุกครั้งที่ใช้ Git เครื่องใหม่ — ชื่อและอีเมลจะปรากฏใน commit history
            </p>
          </div>
        </section>

        {/* Section 3: Install Steps — Windows */}
        <section className="md:col-span-3 bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <Download className="w-5 h-5 text-blue-600" /> ขั้นตอนการติดตั้ง
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Windows */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Monitor className="w-5 h-5 text-blue-500" />
                <h3 className="font-bold text-slate-800">Windows</h3>
              </div>
              <div className="space-y-3">
                {installSteps.windows.map((s) => (
                  <div key={s.step} className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold">
                      {s.step}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{s.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{s.desc}</p>
                      <p className="text-xs text-blue-600 mt-1 flex items-start gap-1">
                        <Zap className="w-3 h-3 flex-shrink-0 mt-0.5" /> {s.tip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* macOS */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Apple className="w-5 h-5 text-slate-600" />
                <h3 className="font-bold text-slate-800">macOS</h3>
              </div>
              <div className="space-y-3">
                {installSteps.mac.map((s) => (
                  <div key={s.step} className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-slate-100 text-slate-600 rounded-full flex items-center justify-center text-xs font-bold">
                      {s.step}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{s.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{s.desc}</p>
                      <p className="text-xs text-slate-500 mt-1 flex items-start gap-1">
                        <Zap className="w-3 h-3 flex-shrink-0 mt-0.5 text-slate-400" /> {s.tip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Linux */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-800">Linux</h3>
              </div>
              <div className="space-y-3">
                {installSteps.linux.map((s) => (
                  <div key={s.step} className="flex gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-xs font-bold">
                      {s.step}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{s.title}</p>
                      <div className="bg-slate-900 rounded-lg px-2 py-1 font-mono text-xs text-emerald-400 mt-1">
                        {s.desc}
                      </div>
                      <p className="text-xs text-emerald-600 mt-1 flex items-start gap-1">
                        <Zap className="w-3 h-3 flex-shrink-0 mt-0.5" /> {s.tip}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Commands Table */}
        <section className="md:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <Terminal className="w-5 h-5 text-emerald-600" /> คำสั่งพื้นฐานที่ควรรู้
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-400 text-sm uppercase tracking-wider">
                  <th className="pb-4 font-semibold">คำสั่ง</th>
                  <th className="pb-4 font-semibold">ความหมาย</th>
                  <th className="pb-4 font-semibold">หมวด</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {commands.map((c, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="py-3">
                      <kbd className="px-2 py-1 bg-slate-900 text-emerald-400 rounded text-xs font-mono border border-slate-700 shadow-sm">
                        {c.cmd}
                      </kbd>
                    </td>
                    <td className="py-3 text-sm text-slate-600">{c.desc}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[c.category]}`}>
                        {c.category}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Section 5: Checklist */}
        <section className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
            <CheckCircle className="w-5 h-5 text-emerald-500" /> Checklist ก่อนเริ่มงาน
          </h2>
          <div className="space-y-3">
            {[
              "ติดตั้ง Git สำเร็จ (git --version)",
              "ตั้งชื่อและอีเมลแล้ว",
              "สร้าง GitHub Account แล้ว",
              "เชื่อม SSH Key หรือ HTTPS Token แล้ว",
              "git init หรือ git clone repo แรกแล้ว",
              "ทดลอง commit ครั้งแรกสำเร็จ",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50 transition-colors cursor-default">
                <div className="w-5 h-5 rounded border-2 border-slate-300 flex-shrink-0" />
                <p className="text-sm text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Footer / Pro Tip */}
        <section className="md:col-span-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-3xl p-8 text-white shadow-xl shadow-orange-100">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="space-y-4 md:max-w-xl">
              <h2 className="text-2xl font-bold flex items-center gap-3">
                <GitPullRequest className="w-8 h-8" /> เคล็ดลับจากมือโปร: Commit Message ที่ดี
              </h2>
              <p className="text-orange-100 leading-relaxed">
                เขียน commit message ให้ชัดเจน เช่น{" "}
                <span className="bg-white/20 px-2 py-1 rounded font-mono text-white">
                  feat: add login page
                </span>{" "}
                หรือ{" "}
                <span className="bg-white/20 px-2 py-1 rounded font-mono text-white">
                  fix: correct password validation
                </span>{" "}
                — อ่านแล้วต้องรู้ทันทีว่าทำอะไรไป อย่าเขียนแค่{" "}
                <span className="bg-black/20 px-2 py-1 rounded font-mono text-orange-200">
                  update
                </span>{" "}
                หรือ{" "}
                <span className="bg-black/20 px-2 py-1 rounded font-mono text-orange-200">
                  fix bug
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20"># git-tips</span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20"># version-control</span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs border border-white/20"># best-practices</span>
              </div>
            </div>
            <div className="bg-white/10 p-4 rounded-3xl border border-white/20 backdrop-blur-sm">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-inner">
                  <GitBranch className="text-orange-500 w-10 h-10 animate-spin-slow" />
                </div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-orange-200">Git Ready</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-5xl mx-auto text-center mt-12 text-slate-400 text-sm">
        <p>© 2026 คู่มือ Git • จัดทำด้วย Next.js + Tailwind CSS</p>
      </footer>
    </div>
  );
}
