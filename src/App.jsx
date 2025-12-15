import React, { useState, useEffect } from "react";
import {
  User,
  Book,
  Hash,
  Layers,
  Code,
  ChevronRight,
  GraduationCap,
  Calendar,
  ArrowLeft,
  FileText,
  CheckCircle2,
  Terminal,
  Smartphone,
  Globe,
  Cpu,
  Laptop,
  Check,
  Play,
  Settings,
  Download,
  Monitor,
  AlertTriangle,
  Lightbulb,
  Eye,
  Layout,
  GripHorizontal,
  GripVertical,
  Layers as StackIcon,
  MousePointer2,
  Home,
  Star,
  Box,
  Tablet,
  Maximize,
  Cloud,
  ArrowRight,
  CornerDownLeft,
  Palette,
  Move,
  Zap,
  Lock,
  Mail,
  MapPin,
  Phone,
  Server,
  Database,
  Wifi,
  List,
  Grid,
  Sparkles,
} from "lucide-react";

// ==========================================
// 1. HELPER & UI COMPONENTS
// ==========================================

function QCard({ number, question, answer, content }) {
  return (
    <div className="bg-white/80 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-sm border border-white/60 hover:shadow-xl hover:scale-[1.002] transition-all duration-300 group">
      <div className="flex gap-5">
        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-xl flex items-center justify-center font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
          {number}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-3 leading-snug group-hover:text-blue-700 transition-colors">
            {question}
          </h3>
          {answer && (
            <p className="text-slate-600 leading-relaxed text-base md:text-lg mb-4">
              {answer}
            </p>
          )}
          {content && <div className="mt-4 animate-fade-in">{content}</div>}
        </div>
      </div>
    </div>
  );
}

function FeatureItem({ title, desc }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-blue-50/50 transition-colors border border-transparent hover:border-blue-100">
      <div className="mt-1 bg-green-100 text-green-600 p-1 rounded-full">
        <Check size={14} strokeWidth={3} />
      </div>
      <div>
        <strong className="block text-slate-800 text-sm md:text-base mb-0.5">
          {title}
        </strong>
        <span className="text-slate-500 text-xs md:text-sm leading-snug">
          {desc}
        </span>
      </div>
    </div>
  );
}

function Step({ number, title, desc }) {
  return (
    <div className="flex gap-4 items-center p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
      <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center text-xs font-bold shrink-0 border border-slate-200">
        {number}
      </div>
      <div className="text-sm">
        <span className="font-bold text-slate-800 block">{title}</span>
        <span className="text-slate-500 text-xs">{desc}</span>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between group p-3 rounded-xl hover:bg-white/60 border border-transparent hover:border-white/50 transition-all">
      <div className="flex items-center gap-4">
        <div className="p-2.5 bg-white rounded-xl shadow-sm text-slate-600 border border-slate-100 group-hover:scale-110 transition-transform group-hover:text-blue-600">
          {icon}
        </div>
        <span className="text-slate-500 font-semibold text-sm">{label}</span>
      </div>
      <span className="text-slate-900 font-bold font-mono tracking-tight text-right text-base">
        {value}
      </span>
    </div>
  );
}

function Tag({ text }) {
  return (
    <span className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-xs font-bold border border-blue-100 shadow-sm inline-block">
      {text}
    </span>
  );
}

function ToolGroup({ title, items, icon }) {
  return (
    <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 hover:border-blue-200 transition-colors">
      <div className="flex items-center gap-2.5 mb-3 text-slate-800 font-bold text-sm uppercase tracking-wide">
        <span className="text-blue-500">{icon}</span> {title}
      </div>
      <ul className="text-sm space-y-1.5 text-slate-600 ml-2">
        {items.map((i) => (
          <li key={i} className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SimpleCard({ icon, text }) {
  return (
    <div className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-100 shadow-sm text-sm text-slate-700 font-medium hover:-translate-y-0.5 transition-transform">
      <span className="p-1.5 bg-slate-50 rounded-lg">{icon}</span>
      <span>{text}</span>
    </div>
  );
}

function CodeBlock({ code }) {
  return (
    <div className="group relative bg-slate-900 text-blue-100 p-5 rounded-2xl font-mono text-xs md:text-sm overflow-x-auto shadow-inner border border-slate-800 my-2">
      <div className="absolute top-3 right-3 flex gap-1.5 opacity-50">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
      </div>
      <pre className="whitespace-pre pt-2">{code}</pre>
    </div>
  );
}

function DartCodeBlock({ code }) {
  return (
    <div className="bg-[#f8f9fa] border border-slate-200 p-5 rounded-2xl font-mono text-xs md:text-sm text-slate-800 overflow-x-auto whitespace-pre shadow-sm my-2 selection:bg-blue-100">
      <div className="text-xs text-slate-400 mb-2 font-sans font-bold uppercase tracking-wider flex items-center gap-2">
        <Code size={12} /> Dart
      </div>
      {code}
    </div>
  );
}

function OutputPreview({ children }) {
  return (
    <div className="mt-6 bg-slate-100/50 rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="bg-slate-100 px-4 py-2 text-[10px] uppercase font-bold text-slate-500 border-b border-slate-200 flex items-center gap-2 tracking-wider">
        <Smartphone size={12} strokeWidth={2.5} /> Live Preview
      </div>
      <div className="p-6 flex justify-center items-center bg-[url('https://www.transparenttextures.com/patterns/graphy.png')] min-h-[120px]">
        {children}
      </div>
    </div>
  );
}

// ==========================================
// 2. INTERACTIVE SIMULATIONS
// ==========================================

function NavigationSimulation({ mode = "basic" }) {
  const [screen, setScreen] = useState("home");
  const ScreenContent = () => {
    if (screen === "home") {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-3 p-4 text-center animate-fade-in">
          <div className="bg-white border border-blue-100 p-3 rounded-xl w-full shadow-sm">
            <div className="font-bold text-sm text-slate-800">
              D Nithish Kumar
            </div>
            <div className="text-[10px] text-slate-500 font-mono mt-1">
              238W1A12D8
            </div>
          </div>
          <button
            onClick={() => setScreen("second")}
            className="bg-blue-600 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all w-full flex items-center justify-center gap-2"
          >
            Next Screen <ArrowRight size={14} />
          </button>
        </div>
      );
    }
    if (screen === "second") {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-3 p-4 text-center animate-slide-in-right">
          <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mb-2">
            <Layers size={24} />
          </div>
          <div className="text-sm font-bold text-slate-800 mb-4">
            Second Screen
          </div>
          {mode === "named" && (
            <button
              onClick={() => setScreen("third")}
              className="bg-teal-600 text-white text-xs font-bold px-4 py-3 rounded-xl shadow-lg shadow-teal-200 hover:bg-teal-700 active:scale-95 transition-all w-full flex items-center justify-center gap-2"
            >
              Next Screen <ArrowRight size={14} />
            </button>
          )}
          <button
            onClick={() => setScreen("home")}
            className="bg-slate-100 text-slate-600 text-xs font-bold px-4 py-3 rounded-xl shadow-sm hover:bg-slate-200 active:scale-95 transition-all w-full flex items-center justify-center gap-2"
          >
            <ArrowLeft size={14} /> Go Back
          </button>
        </div>
      );
    }
    if (screen === "third") {
      return (
        <div className="flex flex-col items-center justify-center h-full gap-3 p-4 text-center animate-slide-in-right">
          <div className="w-12 h-12 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center mb-2">
            <Star size={24} />
          </div>
          <div className="text-sm font-bold text-slate-800 mb-4">
            Third Screen
          </div>
          <button
            onClick={() => setScreen("second")}
            className="bg-slate-100 text-slate-600 text-xs font-bold px-4 py-3 rounded-xl shadow-sm hover:bg-slate-200 active:scale-95 transition-all w-full flex items-center justify-center gap-2"
          >
            <ArrowLeft size={14} /> Back
          </button>
          <button
            onClick={() => setScreen("home")}
            className="bg-red-50 text-red-600 text-xs font-bold px-4 py-3 rounded-xl border border-red-100 hover:bg-red-100 active:scale-95 transition-all w-full flex items-center justify-center gap-2"
          >
            <CornerDownLeft size={14} /> Pop Until Home
          </button>
        </div>
      );
    }
  };

  return (
    <div className="mt-6 flex justify-center">
      <div className="relative border-[6px] border-slate-800 rounded-[2.5rem] h-[400px] w-[220px] bg-slate-50 overflow-hidden shadow-2xl flex flex-col select-none ring-4 ring-slate-200">
        <div className="bg-slate-900 text-white text-[9px] px-4 py-1.5 flex justify-between items-center shrink-0 z-20">
          <span>10:30</span>
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-white/20"></div>
            <div className="w-3 h-3 bg-white/80 rounded-[2px]"></div>
          </div>
        </div>
        <div className="bg-blue-600 text-white p-4 shadow-md shrink-0 flex items-center gap-3 z-10">
          {screen !== "home" && (
            <ArrowLeft
              size={16}
              className="cursor-pointer hover:opacity-80"
              onClick={() => {
                if (screen === "third") setScreen("second");
                if (screen === "second") setScreen("home");
              }}
            />
          )}
          <span className="text-xs font-bold uppercase tracking-wider">
            {screen}
          </span>
        </div>
        <div className="flex-1 bg-white relative overflow-hidden">
          <ScreenContent />
        </div>
        <div className="h-6 bg-white flex justify-center items-center shrink-0 pb-1">
          <div className="w-16 h-1 bg-slate-200 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}

function ResponsivePreview() {
  const [isMobile, setIsMobile] = useState(true);
  return (
    <div className="mt-4 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
      <div className="bg-slate-50 border-b border-slate-200 p-3 flex justify-between items-center">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Device Simulator
        </span>
        <div className="flex gap-1 bg-slate-200 p-1 rounded-lg">
          <button
            onClick={() => setIsMobile(true)}
            className={`p-1.5 rounded-md transition-all ${
              isMobile
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Smartphone size={14} />
          </button>
          <button
            onClick={() => setIsMobile(false)}
            className={`p-1.5 rounded-md transition-all ${
              !isMobile
                ? "bg-white text-blue-600 shadow-sm"
                : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Monitor size={14} />
          </button>
        </div>
      </div>
      <div className="p-8 flex justify-center bg-slate-100/50 transition-all duration-500 ease-in-out">
        <div
          className={`bg-white border-2 border-slate-300 rounded-xl shadow-lg transition-all duration-500 overflow-hidden flex flex-col ${
            isMobile ? "w-[160px] h-[260px]" : "w-[320px] h-[200px]"
          }`}
        >
          <div className="bg-slate-800 h-6 w-full flex items-center px-2 space-x-1">
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
          </div>
          <div
            className={`flex-1 p-3 ${
              isMobile ? "flex-col space-y-2" : "flex-row space-x-2"
            }`}
          >
            <div className="flex-1 bg-blue-50 rounded-lg border border-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-400 animate-pulse">
              Column A
            </div>
            <div className="flex-1 bg-indigo-50 rounded-lg border border-indigo-100 flex items-center justify-center text-[10px] font-bold text-indigo-400 animate-pulse animation-delay-2000">
              Column B
            </div>
          </div>
          <div className="bg-slate-50 text-[9px] font-mono text-center py-1.5 text-slate-400 border-t">
            {isMobile ? "Narrow (Column)" : "Wide (Row)"}
          </div>
        </div>
      </div>
    </div>
  );
}

function CustomButtonSimulation() {
  const [message, setMessage] = useState("");
  return (
    <div className="flex flex-col items-center gap-4 py-4">
      <button
        onClick={() => {
          setMessage("Action Triggered!");
          setTimeout(() => setMessage(""), 2000);
        }}
        className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 active:scale-95 transition-all text-white font-bold px-6 py-2.5 rounded-xl shadow-lg shadow-blue-500/30 flex items-center gap-2"
      >
        <MousePointer2 size={16} /> Click Me
      </button>
      <div
        className={`text-xs font-bold bg-slate-800 text-white px-4 py-1.5 rounded-full transition-all duration-300 ${
          message ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        }`}
      >
        {message || "Waiting..."}
      </div>
    </div>
  );
}

function AnimationPlayground() {
  const [active, setActive] = useState({
    fade: true,
    slide: false,
    scale: 1,
    rotate: 0,
    move: false,
    size: false,
  });

  const toggle = (key) =>
    setActive((p) => {
      if (key === "scale") return { ...p, scale: p.scale === 1 ? 1.5 : 1 };
      if (key === "rotate") return { ...p, rotate: p.rotate + 90 };
      return { ...p, [key]: !p[key] };
    });

  return (
    <div className="mt-4 p-5 border border-slate-200 rounded-2xl bg-white shadow-sm">
      <div className="grid grid-cols-3 gap-y-8 gap-x-4 mb-6 h-[180px] place-items-center">
        {/* Elements */}
        <div className="flex flex-col items-center gap-2">
          <div
            style={{
              opacity: active.fade ? 1 : 0.2,
              transition: "opacity 0.5s",
            }}
            className="w-10 h-10 bg-blue-500 rounded-lg shadow-md"
          ></div>
          <span className="text-[10px] font-mono">Opacity</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div
            style={{
              transform: active.slide
                ? "translateX(10px)"
                : "translateX(-10px)",
              transition: "transform 0.5s",
            }}
            className="w-10 h-10 bg-indigo-500 rounded-lg shadow-md"
          ></div>
          <span className="text-[10px] font-mono">Slide</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div
            style={{
              transform: `scale(${active.scale})`,
              transition: "transform 0.5s",
            }}
            className="w-10 h-10 bg-purple-500 rounded-lg shadow-md flex items-center justify-center"
          >
            <Star className="text-white w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono">Scale</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div
            style={{
              transform: `rotate(${active.rotate}deg)`,
              transition: "transform 0.5s",
            }}
            className="w-10 h-10 bg-pink-500 rounded-lg shadow-md flex items-center justify-center"
          >
            <Zap className="text-white w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono">Rotate</span>
        </div>
        <div className="flex flex-col items-center gap-2 w-full">
          <div className="w-full h-10 bg-slate-100 rounded-lg relative overflow-hidden">
            <div
              style={{
                left: active.move ? "70%" : "10%",
                transition: "left 0.5s",
              }}
              className="w-6 h-6 bg-orange-500 rounded-full absolute top-2 shadow-sm"
            ></div>
          </div>
          <span className="text-[10px] font-mono">Position</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <div
            style={{
              width: active.size ? 48 : 32,
              height: active.size ? 48 : 32,
              borderRadius: active.size ? "50%" : "8px",
              transition: "all 0.5s",
            }}
            className="bg-teal-500 shadow-md"
          ></div>
          <span className="text-[10px] font-mono">Container</span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {Object.keys(active).map((k) => (
          <button
            key={k}
            onClick={() => toggle(k)}
            className="text-[10px] font-bold uppercase bg-slate-50 border border-slate-200 text-slate-600 py-2 rounded-lg hover:bg-slate-100 hover:border-slate-300 active:bg-blue-50 active:text-blue-600 transition-colors"
          >
            {k}
          </button>
        ))}
      </div>
    </div>
  );
}

function LoginSimulation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState({ type: "", msg: "" });

  const handleLogin = () => {
    if (!email.includes("@")) {
      setStatus({ type: "error", msg: "Invalid Email (@ required)" });
      return;
    }
    if (password.length < 6) {
      setStatus({ type: "error", msg: "Password too short (< 6)" });
      return;
    }
    setStatus({ type: "success", msg: "Login Successful!" });
    setTimeout(() => setStatus({ type: "", msg: "" }), 3000);
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 w-full max-w-[300px] shadow-lg">
      <div className="space-y-4">
        <div className="relative group">
          <Mail
            size={14}
            className="absolute left-3 top-3 text-slate-400 group-focus-within:text-blue-500"
          />
          <input
            type="text"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
            placeholder="user@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="relative group">
          <Lock
            size={14}
            className="absolute left-3 top-3 text-slate-400 group-focus-within:text-blue-500"
          />
          <input
            type="password"
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-300 transition-all"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {status.msg && (
          <div
            className={`text-[10px] font-bold flex items-center justify-center p-2 rounded-lg animate-fade-in ${
              status.type === "error"
                ? "bg-red-50 text-red-500"
                : "bg-green-50 text-green-600"
            }`}
          >
            {status.type === "error" ? (
              <AlertTriangle size={12} className="mr-1.5" />
            ) : (
              <CheckCircle2 size={12} className="mr-1.5" />
            )}
            {status.msg}
          </div>
        )}

        <button
          onClick={handleLogin}
          className="w-full bg-blue-600 text-white py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-200"
        >
          Login
        </button>
      </div>
    </div>
  );
}

function ProfileCardPreview() {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-6 w-full max-w-[280px] flex flex-col items-center text-center border border-slate-100 relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
      <div className="absolute top-0 w-full h-24 bg-gradient-to-r from-teal-400 to-emerald-500"></div>
      <div className="w-[88px] h-[88px] rounded-full bg-white p-1 z-10 shadow-md mt-8">
        <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center text-teal-600 font-black text-2xl border-2 border-slate-50">
          DN
        </div>
      </div>
      <div className="mt-3">
        <h3 className="text-lg font-bold text-slate-800">D Nithish Kumar</h3>
        <p className="text-xs text-slate-500 font-mono bg-slate-100 px-2 py-0.5 rounded-md inline-block mt-1">
          238W1A12D8
        </p>
      </div>

      <div className="w-full mt-6 space-y-3 text-xs text-slate-600 font-medium">
        <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-lg">
          <Mail size={14} className="text-teal-500" />{" "}
          <span className="truncate">nithish@example.com</span>
        </div>
        <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-lg">
          <Phone size={14} className="text-teal-500" />{" "}
          <span>+91 98765 43210</span>
        </div>
      </div>

      <div className="flex gap-2 mt-6 w-full">
        <button className="flex-1 bg-teal-500 text-white py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-md shadow-teal-200 hover:bg-teal-600 transition-colors">
          Message
        </button>
        <button className="flex-1 bg-white text-slate-700 border border-slate-200 py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 hover:bg-slate-50 transition-colors">
          Profile
        </button>
      </div>
    </div>
  );
}

function HttpSimulation() {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const fetchData = () => {
    setLoading(true);
    setData(null);
    setTimeout(() => {
      setData({
        title: "User Data Fetched",
        name: "D Nithish Kumar",
        rollNo: "238W1A12D8",
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 w-full max-w-[320px] shadow-lg flex flex-col items-center text-center">
      <div className="mb-6 w-full min-h-[100px] flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100 relative overflow-hidden">
        {loading ? (
          <div className="flex flex-col items-center animate-pulse text-slate-400 gap-2">
            <div className="w-8 h-8 border-4 border-sky-200 border-t-sky-500 rounded-full animate-spin"></div>
            <span className="text-[10px] font-bold uppercase">
              Connecting...
            </span>
          </div>
        ) : data ? (
          <div className="animate-fade-in-up w-full p-4 text-left">
            <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-200">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-[10px] font-bold text-green-600 uppercase">
                200 OK
              </span>
            </div>
            <div className="space-y-1">
              <div className="text-xs font-bold text-slate-800">
                {data.title}
              </div>
              <div className="text-[10px] text-slate-500">
                Student: {data.name}
              </div>
              <div className="text-[10px] font-mono bg-slate-200 text-slate-600 px-1 rounded inline-block">
                {data.rollNo}
              </div>
            </div>
          </div>
        ) : (
          <div className="text-xs text-slate-400 font-medium">
            Ready to fetch data
          </div>
        )}
      </div>

      <button
        onClick={fetchData}
        disabled={loading}
        className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg
               ${
                 loading
                   ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                   : "bg-sky-500 text-white hover:bg-sky-600 hover:shadow-sky-200 active:scale-95"
               }`}
      >
        {loading ? (
          "Requesting..."
        ) : (
          <>
            <Cloud size={14} /> GET Request
          </>
        )}
      </button>
    </div>
  );
}

function RestApiLayoutSimulation() {
  const [layout, setLayout] = useState("list");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setUsers([
        { id: 1, name: "Leanne Graham", email: "Sincere@april.biz" },
        { id: 2, name: "Ervin Howell", email: "Shanna@melissa.tv" },
        { id: 3, name: "Clementine Bauch", email: "Nathan@yesenia.net" },
        { id: 4, name: "Patricia Lebsack", email: "Julianne.OConner@kory.org" },
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <div className="w-full max-w-[320px] bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xl flex flex-col">
      <div className="bg-emerald-600 text-white p-3 flex justify-between items-center z-10 shadow-md">
        <span className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
          <Database size={12} /> API Data
        </span>
        <div className="flex bg-black/20 rounded-lg p-0.5 backdrop-blur-sm">
          <button
            onClick={() => setLayout("list")}
            className={`p-1.5 rounded-md transition-all ${
              layout === "list"
                ? "bg-white text-emerald-700 shadow-sm"
                : "text-white/70 hover:text-white"
            }`}
          >
            <List size={12} />
          </button>
          <button
            onClick={() => setLayout("grid")}
            className={`p-1.5 rounded-md transition-all ${
              layout === "grid"
                ? "bg-white text-emerald-700 shadow-sm"
                : "text-white/70 hover:text-white"
            }`}
          >
            <Grid size={12} />
          </button>
        </div>
      </div>

      <div className="h-[250px] bg-slate-50/50 p-2 overflow-y-auto custom-scrollbar relative">
        {loading ? (
          <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm z-10">
            <div className="w-8 h-8 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin"></div>
          </div>
        ) : layout === "list" ? (
          <div className="space-y-2 animate-fade-in">
            {users.map((u) => (
              <div
                key={u.id}
                className="bg-white p-2.5 rounded-xl shadow-sm flex items-center gap-3 border border-slate-100 hover:border-emerald-200 transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700 rounded-full flex items-center justify-center text-xs font-bold">
                  {u.name[0]}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 truncate">
                    {u.name}
                  </div>
                  <div className="text-[10px] text-slate-500 truncate">
                    {u.email}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2 animate-fade-in">
            {users.map((u) => (
              <div
                key={u.id}
                className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center hover:border-emerald-200 transition-colors"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-emerald-100 to-teal-100 text-emerald-700 rounded-full flex items-center justify-center text-xs font-bold mb-2">
                  {u.name[0]}
                </div>
                <div className="text-[10px] font-bold text-slate-800 truncate w-full">
                  {u.name}
                </div>
                <div className="text-[8px] text-slate-400 truncate w-full">
                  {u.email}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="bg-white p-2 text-[9px] font-bold uppercase text-center text-slate-400 border-t border-slate-100 tracking-widest">
        D Nithish Kumar • 238W1A12D8
      </div>
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentView] = useState("cover");

  const navigateTo = (view) => {
    setCurrentView(view);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 relative overflow-x-hidden">
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
        {currentView === "cover" && (
          <CoverPage onEnter={() => navigateTo("index")} />
        )}

        {currentView === "index" && (
          <IndexPage
            onBack={() => navigateTo("cover")}
            onWeekSelect={(weekId) => {
              if (weekId >= 1 && weekId <= 10) navigateTo(`week-${weekId}`);
              else alert(`Week ${weekId} content is coming soon!`);
            }}
          />
        )}

        {currentView === "week-1" && (
          <Week1Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-2" && (
          <Week2Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-3" && (
          <Week3Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-4" && (
          <Week4Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-5" && (
          <Week5Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-6" && (
          <Week6Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-7" && (
          <Week7Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-8" && (
          <Week8Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-9" && (
          <Week9Page onBack={() => navigateTo("index")} />
        )}
        {currentView === "week-10" && (
          <Week10Page onBack={() => navigateTo("index")} />
        )}
      </div>
      <div className="fixed bottom-4 text-center w-full text-slate-400 text-xs pointer-events-none">
        Generated Digital Record System v2.6 (Fixed Weeks 8 & 9)
      </div>
    </div>
  );
}

// --- COVER PAGE ---
function CoverPage({ onEnter }) {
  return (
    <div className="w-full max-w-md bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 overflow-hidden transform transition-all hover:scale-[1.01] duration-500 animate-fade-in-up">
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <h1 className="text-2xl font-bold text-white mb-2 tracking-wide uppercase relative z-10">
          Flutter Academic Record
        </h1>
        <div className="h-1 w-20 bg-white/30 mx-auto rounded-full relative z-10"></div>
      </div>

      <div className="relative px-8 pt-0 pb-8 text-center">
        <div className="relative -mt-12 mb-6 mx-auto w-32 h-32">
          <div className="w-full h-full rounded-full border-4 border-white shadow-lg bg-gray-200 overflow-hidden flex items-center justify-center group">
            <img
              src="/api/placeholder/150/150"
              alt="Student Profile"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.style.display = "none";
                e.target.nextSibling.style.display = "flex";
              }}
            />
            <div className="hidden w-full h-full bg-slate-100 items-center justify-center text-slate-400">
              <User size={48} />
            </div>
          </div>
          <div className="absolute bottom-2 right-2 bg-green-500 text-white p-1.5 rounded-full shadow-md border-2 border-white">
            <Code size={14} strokeWidth={3} />
          </div>
        </div>

        <h2 className="text-3xl font-bold text-slate-800 mb-1">
          D Nithish Kumar
        </h2>
        <p className="text-blue-600 font-medium bg-blue-50 inline-block px-3 py-1 rounded-full text-sm">
          Student Profile
        </p>

        <div className="mt-8 space-y-4 text-left">
          <InfoRow
            icon={<Hash className="text-blue-500" size={20} />}
            label="Roll Number"
            value="238W1A12D8"
          />
          <InfoRow
            icon={<Layers className="text-purple-500" size={20} />}
            label="Department"
            value="Information Technology"
          />
          <InfoRow
            icon={<GraduationCap className="text-indigo-500" size={20} />}
            label="Section"
            value="C"
          />
          <div className="pt-4 border-t border-slate-100">
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-start gap-3">
                <Book className="text-cyan-600 mt-1 flex-shrink-0" size={20} />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">
                    Subject
                  </p>
                  <p className="text-slate-800 font-semibold leading-tight">
                    User Interface Design using Flutter
                  </p>
                  <p className="text-sm text-slate-500 mt-1 font-mono">
                    Code: 23ES5155
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={onEnter}
          className="mt-8 w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-4 px-6 rounded-xl shadow-lg shadow-slate-200 transition-all active:scale-95 flex items-center justify-center group"
        >
          <span>Open Record</span>
          <ChevronRight
            className="ml-2 group-hover:translate-x-1 transition-transform"
            size={20}
          />
        </button>
      </div>
      <div className="h-2 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500"></div>
    </div>
  );
}

// --- INDEX PAGE ---
function IndexPage({ onBack, onWeekSelect }) {
  const weeks = [
    { id: 1, title: "Flutter Basic Concepts", date: "27-06-2025" },
    {
      id: 2,
      title: "Installations & Basic Programming Concepts",
      date: "25-07-2025",
    },
    {
      id: 3,
      title: "Android Studio Setup & Flutter Widgets",
      date: "01-08-2025",
    },
    {
      id: 4,
      title: "Flutter Layouts: Row, Column & Stack",
      date: "22-08-2025",
    },
    { id: 5, title: "Emulator, APK & App Deployment", date: "29-08-2025" },
    { id: 6, title: "Flutter Navigation", date: "05-09-2025" },
    { id: 7, title: "Creating and Styling Custom Widgets", date: "12-09-2025" },
    { id: 8, title: "Login Screen with Validations", date: "10-10-2025" },
    { id: 9, title: "Fetch Data from REST API", date: "24-10-2025" },
    { id: 10, title: "Working with REST APIs", date: "31-10-2025" },
  ];

  return (
    <div className="w-full max-w-2xl bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 flex flex-col h-[85vh] animate-fade-in-up">
      <div className="bg-slate-900 text-white p-6 rounded-t-3xl flex items-center gap-4 shadow-lg z-10 shrink-0">
        <button
          onClick={onBack}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <h2 className="text-xl font-bold">Lab Index</h2>
          <p className="text-slate-400 text-sm">Course Progress • 10 Weeks</p>
        </div>
        <div className="ml-auto bg-white/10 px-3 py-1 rounded-full text-xs font-mono border border-white/20">
          23ES5155
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
        {weeks.map((week) => (
          <div
            key={week.id}
            onClick={() => onWeekSelect(week.id)}
            className="group relative bg-white border border-slate-100 rounded-xl p-4 hover:shadow-md transition-all hover:border-blue-200 cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-lg flex flex-col items-center justify-center border transition-colors duration-300 ${
                  week.id <= 10
                    ? "bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white"
                    : "bg-slate-50 text-slate-400 border-slate-100"
                }`}
              >
                <span className="text-[10px] font-bold uppercase tracking-wider">
                  Week
                </span>
                <span className="text-lg font-bold leading-none">
                  {week.id}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-slate-800 font-semibold truncate group-hover:text-blue-700 transition-colors">
                  {week.title}
                </h3>
                <div className="flex items-center gap-4 mt-2 text-sm text-slate-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={14} />
                    <span>{week.date}</span>
                  </div>
                  {week.id <= 10 && (
                    <div className="flex items-center gap-1.5 text-green-600 bg-green-50 px-2 py-0.5 rounded text-xs font-medium">
                      <CheckCircle2 size={12} />
                      <span>Completed</span>
                    </div>
                  )}
                </div>
              </div>
              <div className="self-center opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300 text-slate-400">
                <ChevronRight size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="h-3 bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-500 rounded-b-3xl shrink-0"></div>
    </div>
  );
}

// ==========================================
// 4. WEEK PAGE WRAPPERS
// ==========================================

function WeekPageTemplate({ week, date, title, onBack, children }) {
  return (
    <div className="w-full max-w-4xl bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 flex flex-col h-[90dvh] animate-fade-in-up">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 rounded-t-3xl flex items-center gap-4 shadow-lg shrink-0">
        <button
          onClick={onBack}
          className="p-2 hover:bg-white/10 rounded-full transition-colors touch-manipulation"
        >
          <ArrowLeft size={24} />
        </button>
        <div>
          <div className="flex items-center gap-2 opacity-80 text-sm font-medium tracking-wider mb-1">
            <span className="bg-white/20 px-2 py-0.5 rounded text-xs">
              WEEK {week}
            </span>
            <span>{date}</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar bg-slate-50/50">
        {children}
      </div>
    </div>
  );
}

// --- WEEK 1 ---
function Week1Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={1}
      date="27-06-2025"
      title="Flutter Basic Concepts"
      onBack={onBack}
    >
      <Week1Content />
    </WeekPageTemplate>
  );
}
function Week1Content() {
  return (
    <>
      <QCard
        number="1"
        question="What is Flutter?"
        answer="Flutter is an open-source UI software development kit (SDK) created by Google. It enables developers to build natively compiled applications for mobile (Android & iOS), web, and desktop platforms from a single codebase."
      />
      <QCard
        number="2"
        question="Key Features"
        content={
          <div className="grid md:grid-cols-2 gap-3 mt-3">
            <FeatureItem title="Cross-Platform" desc="Single codebase" />
            <FeatureItem title="Hot Reload" desc="Instant changes" />
            <FeatureItem
              title="Rich Widgets"
              desc="Extensive customizable widgets"
            />
            <FeatureItem title="Native Speed" desc="Compiles to native ARM" />
          </div>
        }
      />
      <QCard
        number="3"
        question="What is Dart?"
        answer="Dart is an object-oriented, class-based language by Google used for Flutter."
        content={
          <ul className="mt-2 text-sm text-slate-600 list-disc list-inside">
            <li>AOT Compilation</li>
            <li>JIT for Hot Reload</li>
            <li>Strong Typing</li>
          </ul>
        }
      />
      <QCard
        number="4"
        question="Advantages"
        content={
          <div className="flex flex-wrap gap-2 mt-3">
            <Tag text="Faster Time to Market" />
            <Tag text="Cost-Effective" />
            <Tag text="Consistent UI" />
            <Tag text="High Performance" />
          </div>
        }
      />
      <QCard
        number="10"
        question="Common Tools"
        content={
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <ToolGroup
              title="IDEs"
              items={["Android Studio", "VS Code"]}
              icon={<Laptop size={16} />}
            />
            <ToolGroup
              title="SDKs"
              items={["Flutter SDK", "Dart SDK"]}
              icon={<Layers size={16} />}
            />
          </div>
        }
      />
    </>
  );
}

// --- WEEK 2 ---
function Week2Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={2}
      date="25-07-2025"
      title="Installations & Basics"
      onBack={onBack}
    >
      <Week2Content />
    </WeekPageTemplate>
  );
}
function Week2Content() {
  return (
    <>
      <QCard
        number="1"
        question="System Setup"
        content={
          <div className="space-y-4 mt-3">
            <Step number="1" title="Install SDKs" desc="Flutter & Dart SDK" />
            <Step
              number="2"
              title="Env Variables"
              desc="Update PATH with flutter/bin"
            />
            <Step number="3" title="Verify" desc="Run flutter doctor" />
            <CodeBlock code="flutter doctor" />
          </div>
        }
      />
      <QCard
        number="2"
        question="IDE Installation"
        content={
          <div className="grid md:grid-cols-2 gap-4 mt-3">
            <SimpleCard
              icon={<Code size={16} />}
              text="VS Code + Flutter Ext"
            />
            <SimpleCard
              icon={<Laptop size={16} />}
              text="Android Studio + Plugin"
            />
          </div>
        }
      />
      <QCard
        number="3"
        question="Write & Run"
        content={
          <div className="mt-3">
            <p className="text-sm text-slate-600 mb-2">CLI Command:</p>
            <CodeBlock code="dart run main.dart" />
          </div>
        }
      />
      <QCard
        number="4"
        question="Simple Dart Program (Full Code)"
        content={
          <div className="mt-4">
            <DartCodeBlock
              code={`void main() {\n  // Variable Declaration\n  String name = "D Nithish Kumar";\n  String rollNo = "238W1A12D8";\n\n  // Output\n  print("--- Student Record ---");\n  print("Name: $name");\n  print("Roll No: $rollNo");\n}`}
            />
            <OutputPreview>
              <div className="font-mono text-[10px] text-slate-500 w-full text-left leading-tight">
                <div>$ dart run main.dart</div>
                <div className="text-slate-700">--- Student Record ---</div>
                <div className="text-slate-700">Name: D Nithish Kumar</div>
                <div className="text-slate-700">Roll No: 238W1A12D8</div>
              </div>
            </OutputPreview>
          </div>
        }
      />
    </>
  );
}

// --- WEEK 3 ---
function Week3Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={3}
      date="01-08-2025"
      title="Android Studio & Widgets"
      onBack={onBack}
    >
      <Week3Content />
    </WeekPageTemplate>
  );
}
function Week3Content() {
  return (
    <>
      <div className="bg-green-50 border border-green-100 p-4 rounded-xl mb-4">
        <h3 className="text-green-800 font-bold mb-2 flex items-center gap-2">
          <Lightbulb size={18} /> Learning Objectives
        </h3>
        <ul className="list-disc list-inside text-sm text-green-900 space-y-1">
          <li>Install Android Studio (Ubuntu)</li>
          <li>Run Dart Programs</li>
          <li>Widgets: Text, Image, Container</li>
        </ul>
      </div>
      <QCard
        number="1"
        question="Installing Android Studio"
        content={
          <div className="space-y-2 mt-2">
            <div className="text-sm">Method 1: Snap</div>
            <CodeBlock code="sudo snap install android-studio --classic" />
            <div className="text-sm mt-2">Method 2: Manual</div>
            <CodeBlock code="tar -xvzf android-studio-*.tar.gz\nsudo mv android-studio /opt/\n/opt/android-studio/bin/studio.sh" />
          </div>
        }
      />
      <QCard
        number="4"
        question="Combined Widgets App (Full Code)"
        content={
          <div className="mt-4">
            <DartCodeBlock
              code={`import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: Scaffold(
        appBar: AppBar(title: const Text("Widgets Demo")),
        body: Center(
          child: Container(
            width: 200,
            height: 200,
            color: Colors.blue[50],
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                const Text("D Nithish Kumar", style: TextStyle(fontWeight: FontWeight.bold)),
                const SizedBox(height: 10),
                Image.network('https://picsum.photos/100'),
              ],
            ),
          ),
        ),
      ),
    );
  }
}`}
            />
            <OutputPreview>
              <div className="w-[200px] h-[200px] bg-blue-50 flex flex-col items-center justify-center p-4 border border-blue-100">
                <span className="font-bold text-slate-800 mb-2">
                  D Nithish Kumar
                </span>
                <div className="w-[100px] h-[100px] bg-slate-300 rounded"></div>
              </div>
            </OutputPreview>
          </div>
        }
      />
    </>
  );
}

// --- WEEK 4 ---
function Week4Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={4}
      date="22-08-2025"
      title="Layouts: Row, Column, Stack"
      onBack={onBack}
    >
      <Week4Content />
    </WeekPageTemplate>
  );
}
function Week4Content() {
  return (
    <>
      <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl mb-4">
        <h3 className="text-indigo-800 font-bold mb-2 flex items-center gap-2">
          <Lightbulb size={18} /> Learning Objectives
        </h3>
        <ul className="list-disc list-inside text-sm text-indigo-900 space-y-1">
          <li>Row & Column Layouts</li>
          <li>Stack Layout</li>
          <li>Navigation basics</li>
        </ul>
      </div>
      <QCard
        number="1"
        question="Full Layouts Demo App (Full Code)"
        content={
          <div className="mt-4">
            <p className="text-sm text-slate-600 mb-2">
              A complete app demonstrating Row, Column, and Stack.
            </p>
            <DartCodeBlock
              code={`import 'package:flutter/material.dart';

void main() {
  runApp(const MaterialApp(home: LayoutsDemo()));
}

class LayoutsDemo extends StatelessWidget {
  const LayoutsDemo({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Layouts: Row, Column, Stack")),
      body: SingleChildScrollView(
        child: Column(
          children: [
            // Row Example
            const Padding(padding: EdgeInsets.all(8.0), child: Text("Row:")),
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceAround,
              children: const [
                Icon(Icons.star, color: Colors.orange),
                Icon(Icons.star, color: Colors.orange),
                Icon(Icons.star, color: Colors.orange),
              ],
            ),
            const Divider(),
            // Column Example
            const Padding(padding: EdgeInsets.all(8.0), child: Text("Column:")),
            Column(
              children: const [
                Text("D Nithish Kumar", style: TextStyle(fontWeight: FontWeight.bold)),
                Text("Roll No: 238W1A12D8"),
              ],
            ),
            const Divider(),
            // Stack Example
            const Padding(padding: EdgeInsets.all(8.0), child: Text("Stack:")),
            Stack(
              alignment: Alignment.center,
              children: [
                Container(width: 100, height: 100, color: Colors.blue),
                Container(width: 50, height: 50, color: Colors.yellow),
                const Text("Top"),
              ],
            ),
          ],
        ),
      ),
    );
  }
}`}
            />
            <OutputPreview>
              <div className="flex flex-col items-center gap-4 w-full">
                <div className="flex justify-around w-full border p-2">
                  <Star className="text-orange-500" />
                  <Star className="text-orange-500" />
                  <Star className="text-orange-500" />
                </div>
                <div className="flex flex-col items-center border p-2">
                  <span className="font-bold">D Nithish Kumar</span>
                  <span className="text-xs">238W1A12D8</span>
                </div>
                <div className="relative w-[100px] h-[100px] bg-blue-500 flex items-center justify-center">
                  <div className="w-[50px] h-[50px] bg-yellow-400 absolute"></div>
                  <span className="relative z-10 text-xs font-bold">Top</span>
                </div>
              </div>
            </OutputPreview>
          </div>
        }
      />
    </>
  );
}

// --- WEEK 5 ---
function Week5Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={5}
      date="29-08-2025"
      title="Emulator & APK Deployment"
      onBack={onBack}
    >
      <Week5Content />
    </WeekPageTemplate>
  );
}
function Week5Content() {
  return (
    <>
      <div className="bg-orange-50 border border-orange-100 p-4 rounded-xl mb-4">
        <h3 className="text-orange-800 font-bold mb-2 flex items-center gap-2">
          <Lightbulb size={18} /> Learning Objectives
        </h3>
        <ul className="list-disc list-inside text-sm text-orange-900 space-y-1">
          <li>Run on Emulator/Device</li>
          <li>Build APK</li>
          <li>Responsive UI</li>
        </ul>
      </div>
      <QCard
        number="1"
        question="Run on Emulator"
        content={
          <>
            <CodeBlock code="flutter emulators --launch <id>" />
            <OutputPreview>
              <div className="text-center text-xs text-slate-500">
                Running on Pixel 6 Pro API 33
              </div>
            </OutputPreview>
          </>
        }
      />
      <QCard
        number="2"
        question="Build APK"
        content={
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-sm text-slate-600">Release build:</p>
              <CodeBlock code="flutter build apk --release" />
            </div>
            <OutputPreview>
              <div className="font-mono text-[10px] text-slate-500 w-full text-left leading-tight">
                <div>$ flutter build apk --release</div>
                <div className="text-slate-400">
                  Compiling lib/main.dart for the Android arm64...
                </div>
                <div className="text-slate-400">
                  Running Gradle task 'assembleRelease'...
                </div>
                <div className="text-green-600 font-bold mt-1">
                  ✓ Built build/app/outputs/flutter-apk/app-release.apk (16.2MB)
                </div>
              </div>
            </OutputPreview>
          </div>
        }
      />
      <QCard
        number="4"
        question="Full Responsive App (Full Code)"
        content={
          <div className="mt-4">
            <DartCodeBlock
              code={`import 'package:flutter/material.dart';

void main() {
  runApp(const MaterialApp(home: ResponsiveHome()));
}

class ResponsiveHome extends StatelessWidget {
  const ResponsiveHome({super.key});

  @override
  Widget build(BuildContext context) {
    // Get screen width
    var width = MediaQuery.of(context).size.width;

    return Scaffold(
      appBar: AppBar(title: const Text("Responsive Layout")),
      body: width > 600 
        ? Row( // Tablet/Desktop Layout
            children: [
              Expanded(child: Container(color: Colors.blue, child: const Center(child: Text("Menu")))),
              Expanded(child: Container(color: Colors.white, child: const Center(child: Text("Content")))),
            ],
          )
        : Column( // Mobile Layout
            children: [
              Expanded(child: Container(color: Colors.blue, child: const Center(child: Text("Menu")))),
              Expanded(child: Container(color: Colors.white, child: const Center(child: Text("Content")))),
            ],
          ),
    );
  }
}`}
            />
            <ResponsivePreview />
          </div>
        }
      />
    </>
  );
}

// --- WEEK 6 ---
function Week6Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={6}
      date="05-09-2025"
      title="Flutter Navigation"
      onBack={onBack}
    >
      <Week6Content />
    </WeekPageTemplate>
  );
}
function Week6Content() {
  return (
    <>
      <div className="bg-teal-50 border border-teal-100 p-4 rounded-xl mb-4">
        <h3 className="text-teal-800 font-bold mb-2 flex items-center gap-2">
          <Lightbulb size={18} /> Learning Objectives
        </h3>
        <ul className="list-disc list-inside text-sm text-teal-900 space-y-1">
          <li>Navigator Push/Pop</li>
          <li>Named Routes</li>
        </ul>
      </div>

      <QCard
        number="1"
        question="1. Basic Navigation (Full Code)"
        content={
          <div className="space-y-4">
            <div className="max-h-[300px] overflow-y-auto rounded-lg border border-slate-200">
              <DartCodeBlock
                code={`import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Home Screen")),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text("D Nithish Kumar", style: TextStyle(fontWeight: FontWeight.bold)),
            const Text("Roll No: 238W1A12D8"),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () {
                Navigator.push(
                  context,
                  MaterialPageRoute(builder: (context) => const SecondScreen()),
                );
              },
              child: const Text("Go to Second Screen"),
            ),
          ],
        ),
      ),
    );
  }
}

class SecondScreen extends StatelessWidget {
  const SecondScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Second Screen")),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            Navigator.pop(context);
          },
          child: const Text("Back to Home Screen"),
        ),
      ),
    );
  }
}`}
              />
            </div>
            <NavigationSimulation mode="basic" />
          </div>
        }
      />

      <QCard
        number="2"
        question="2. Navigation Using Named Routes (Full Code)"
        content={
          <div className="space-y-4">
            <div className="max-h-[300px] overflow-y-auto rounded-lg border border-slate-200">
              <DartCodeBlock
                code={`import 'package:flutter/material.dart';

void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      initialRoute: '/',
      routes: {
        '/': (context) => const HomeScreen(),
        '/second': (context) => const SecondScreen(),
      },
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Home Screen")),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            Navigator.pushNamed(context, '/second');
          },
          child: const Text("Go to Second Screen"),
        ),
      ),
    );
  }
}

class SecondScreen extends StatelessWidget {
  const SecondScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Second Screen")),
      body: Center(
        child: ElevatedButton(
          onPressed: () {
            Navigator.pop(context);
          },
          child: const Text("Back to Home"),
        ),
      ),
    );
  }
}`}
              />
            </div>
            <NavigationSimulation mode="named" />
          </div>
        }
      />
    </>
  );
}

// --- WEEK 7 ---
function Week7Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={7}
      date="12-09-2025"
      title="Custom Widgets & Themes"
      onBack={onBack}
    >
      <Week7Content />
    </WeekPageTemplate>
  );
}
function Week7Content() {
  return (
    <>
      <div className="bg-pink-50 border border-pink-100 p-4 rounded-xl mb-4">
        <h3 className="text-pink-800 font-bold mb-2 flex items-center gap-2">
          <Lightbulb size={18} /> Learning Objectives
        </h3>
        <ul className="list-disc list-inside text-sm text-pink-900 space-y-1">
          <li>Custom Widgets</li>
          <li>Themes</li>
          <li>Animations</li>
        </ul>
      </div>

      <QCard
        number="1"
        question="Full Custom Widget App (Full Code)"
        content={
          <div className="mt-4">
            <div className="max-h-[300px] overflow-y-auto rounded-lg border border-slate-200">
              <DartCodeBlock
                code={`import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      theme: ThemeData(primarySwatch: Colors.blue), // Theme
      home: const HomeScreen(),
    );
  }
}

// Custom Widget
class CustomButton extends StatelessWidget {
  final String text;
  final VoidCallback onPressed;

  const CustomButton({super.key, required this.text, required this.onPressed});

  @override
  Widget build(BuildContext context) {
    return ElevatedButton(
      onPressed: onPressed,
      child: Text(text),
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Custom Widgets")),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text("D Nithish Kumar (238W1A12D8)"),
            const SizedBox(height: 20),
            CustomButton(
              text: "Click Me",
              onPressed: () {
                print("Button Clicked!");
              },
            ),
          ],
        ),
      ),
    );
  }
}`}
              />
            </div>
            <div className="flex justify-center pt-4">
              <CustomButtonSimulation />
            </div>
          </div>
        }
      />

      <QCard
        number="3"
        question="Animations (Full Code)"
        content={
          <div className="mt-4">
            <div className="max-h-[300px] overflow-y-auto rounded-lg border border-slate-200">
              <DartCodeBlock
                code={`import 'package:flutter/material.dart';

void main() => runApp(const MyApp());

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return const MaterialApp(home: AnimationDemo());
  }
}

class AnimationDemo extends StatefulWidget {
  const AnimationDemo({super.key});
  @override
  _AnimationDemoState createState() => _AnimationDemoState();
}

class _AnimationDemoState extends State<AnimationDemo> {
  bool _visible = true;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Animations")),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text("D Nithish Kumar (238W1A12D8)"),
            const SizedBox(height: 20),
            AnimatedOpacity(
              opacity: _visible ? 1.0 : 0.0,
              duration: const Duration(seconds: 1),
              child: const Icon(Icons.star, size: 100, color: Colors.orange),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              onPressed: () {
                setState(() {
                  _visible = !_visible;
                });
              },
              child: const Text("Toggle Fade"),
            ),
          ],
        ),
      ),
    );
  }
}`}
              />
            </div>
            <AnimationPlayground />
          </div>
        }
      />
    </>
  );
}

// --- WEEK 8 ---
function Week8Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={8}
      date="10-10-2025"
      title="Login & Validations"
      onBack={onBack}
    >
      <Week8Content />
    </WeekPageTemplate>
  );
}
function Week8Content() {
  return (
    <>
      <div className="bg-violet-50 border border-violet-100 p-4 rounded-xl mb-4">
        <h3 className="text-violet-800 font-bold mb-2 flex items-center gap-2">
          <Lightbulb size={18} /> Learning Objectives
        </h3>
        <ul className="list-disc list-inside text-sm text-violet-900 space-y-1">
          <li>Login & Validation</li>
          <li>TextFormField</li>
          <li>Profile UI</li>
        </ul>
      </div>

      <QCard
        number="1"
        question="Full Login App with Validation (Full Code)"
        content={
          <div className="mt-4">
            <div className="max-h-[300px] overflow-y-auto rounded-lg border border-slate-200">
              <DartCodeBlock
                code={`import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: LoginScreen()));

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});
  @override
  _LoginScreenState createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _formKey = GlobalKey<FormState>();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Login")),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Form(
          key: _formKey,
          child: Column(
            children: [
              const Text("D Nithish Kumar - 238W1A12D8"),
              TextFormField(
                decoration: const InputDecoration(labelText: "Email"),
                validator: (value) {
                  if (value == null || !value.contains('@')) return 'Invalid Email';
                  return null;
                },
              ),
              TextFormField(
                decoration: const InputDecoration(labelText: "Password"),
                obscureText: true,
                validator: (value) {
                  if (value == null || value.length < 6) return 'Password too short';
                  return null;
                },
              ),
              const SizedBox(height: 20),
              ElevatedButton(
                onPressed: () {
                  if (_formKey.currentState!.validate()) {
                    ScaffoldMessenger.of(context).showSnackBar(
                      const SnackBar(content: Text('Login Successful')),
                    );
                  }
                },
                child: const Text("Login"),
              ),
            ],
          ),
        ),
      ),
    );
  }
}`}
              />
            </div>
            <div className="flex justify-center pt-4">
              <LoginSimulation />
            </div>
          </div>
        }
      />
      <QCard
        number="2"
        question="Profile Card"
        content={
          <>
            <DartCodeBlock
              code={`Card(child: ListTile(leading: CircleAvatar(...)))`}
            />
            <div className="flex justify-center pt-2">
              <ProfileCardPreview />
            </div>
          </>
        }
      />
    </>
  );
}

// --- WEEK 9 ---
function Week9Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={9}
      date="24-10-2025"
      title="Fetch Data from REST API"
      onBack={onBack}
    >
      <Week9Content />
    </WeekPageTemplate>
  );
}
function Week9Content() {
  return (
    <>
      <div className="bg-sky-50 border border-sky-100 p-4 rounded-xl mb-4">
        <h3 className="text-sky-800 font-bold mb-2 flex items-center gap-2">
          <Lightbulb size={18} /> Learning Objectives
        </h3>
        <ul className="list-disc list-inside text-sm text-sky-900 space-y-1">
          <li>Fetch Data (http)</li>
          <li>Parse JSON</li>
          <li>Error Handling</li>
        </ul>
      </div>

      <QCard
        number="1"
        question="Step 1: Add HTTP Dependency"
        content={
          <div className="mt-4 space-y-4">
            <p className="text-sm text-slate-600">
              Add to <code>pubspec.yaml</code>.
            </p>
            <CodeBlock code={`dependencies:\n  http: ^1.2.0`} />
            <OutputPreview>
              <div className="font-mono text-[10px] text-green-600 w-full text-left leading-tight">
                <div>$ flutter pub get</div>
                <div>Resolving dependencies...</div>
                <div>+ http 1.2.0</div>
                <div>Changed 1 dependency!</div>
              </div>
            </OutputPreview>
          </div>
        }
      />

      <QCard
        number="2"
        question="Fetch API Full Example (Full Code)"
        content={
          <div className="mt-4">
            <div className="max-h-[300px] overflow-y-auto rounded-lg border border-slate-200">
              <DartCodeBlock
                code={`import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

void main() => runApp(const MaterialApp(home: HomePage()));

class HomePage extends StatefulWidget {
  const HomePage({super.key});
  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  String message = "Loading...";

  @override
  void initState() {
    super.initState();
    fetchData();
  }

  Future<void> fetchData() async {
    final url = Uri.parse('https://jsonplaceholder.typicode.com/posts/1');
    try {
      final response = await http.get(url);
      if (response.statusCode == 200) {
        final jsonData = jsonDecode(response.body);
        setState(() {
          message = "Title: \${jsonData['title']}\\n\\nStudent: D Nithish Kumar\\nRoll No: 238W1A12D8";
        });
      } else {
        setState(() => message = "Error: \${response.statusCode}");
      }
    } catch (e) {
      setState(() => message = "Failed to load: \$e");
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('HTTP Example')),
      body: Center(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Text(message, textAlign: TextAlign.center),
        ),
      ),
    );
  }
}`}
              />
            </div>
            <div className="flex justify-center pt-4">
              <HttpSimulation />
            </div>
          </div>
        }
      />
    </>
  );
}

// --- WEEK 10 ---
function Week10Page({ onBack }) {
  return (
    <WeekPageTemplate
      week={10}
      date="31-10-2025"
      title="Working with REST APIs"
      onBack={onBack}
    >
      <Week10Content />
    </WeekPageTemplate>
  );
}
function Week10Content() {
  return (
    <>
      <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl mb-4">
        <h3 className="text-emerald-800 font-bold mb-2 flex items-center gap-2">
          <Lightbulb size={18} /> Learning Objectives
        </h3>
        <ul className="list-disc list-inside text-sm text-emerald-900 space-y-1">
          <li>
            Fetch API data using <b>ListView</b>.
          </li>
          <li>
            Display data in <b>GridView</b>.
          </li>
          <li>
            Implement <b>loading states</b>.
          </li>
        </ul>
      </div>

      <QCard
        number="1"
        question="Step 1: Add HTTP Dependency"
        content={
          <div className="mt-4 space-y-4">
            <CodeBlock code={`dependencies:\n  http: ^1.2.0`} />
          </div>
        }
      />

      <QCard
        number="2"
        question="Fetch Data with ListView (Full Code)"
        content={
          <div className="mt-4 space-y-4">
            <div className="max-h-[350px] overflow-y-auto rounded-lg border border-slate-200">
              <DartCodeBlock
                code={`import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

void main() => runApp(const MaterialApp(home: FetchApiDemo()));

class FetchApiDemo extends StatefulWidget {
  const FetchApiDemo({super.key});
  @override
  State<FetchApiDemo> createState() => _FetchApiDemoState();
}

class _FetchApiDemoState extends State<FetchApiDemo> {
  List users = [];

  @override
  void initState() {
    super.initState();
    fetchUsers();
  }

  Future fetchUsers() async {
    final response = await http.get(Uri.parse('https://jsonplaceholder.typicode.com/users'));
    if (response.statusCode == 200) {
      setState(() { users = jsonDecode(response.body); });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Fetch Data (ListView)")),
      body: users.isEmpty
          ? const Center(child: CircularProgressIndicator())
          : Column(
              children: [
                const Padding(padding: EdgeInsets.all(8), child: Text("D Nithish Kumar (238W1A12D8)")),
                Expanded(
                  child: ListView.builder(
                    itemCount: users.length,
                    itemBuilder: (context, index) {
                      final user = users[index];
                      return ListTile(
                        leading: CircleAvatar(child: Text(user['name'][0])),
                        title: Text(user['name']),
                        subtitle: Text(user['email']),
                      );
                    },
                  ),
                ),
              ],
            ),
    );
  }
}`}
              />
            </div>
            <OutputPreview>
              <div className="w-full h-[120px] border border-slate-200 rounded bg-white overflow-hidden flex flex-col">
                <div className="bg-emerald-600 h-6 w-full flex items-center px-2">
                  <span className="text-[10px] text-white font-bold">App</span>
                </div>
                <div className="flex-1 p-2 space-y-2 overflow-hidden">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="flex items-center gap-2 p-1.5 border border-slate-100 rounded shadow-sm"
                    >
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center text-[10px] text-emerald-700 font-bold">
                        U{i}
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="h-1.5 w-20 bg-slate-200 rounded"></div>
                        <div className="h-1 w-24 bg-slate-100 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </OutputPreview>
          </div>
        }
      />

      <QCard
        number="3"
        question="Display Data with GridView (Full Code)"
        content={
          <div className="mt-4 space-y-4">
            <div className="max-h-[350px] overflow-y-auto rounded-lg border border-slate-200">
              <DartCodeBlock
                code={`import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

void main() => runApp(const MaterialApp(home: GridViewApiDemo()));

class GridViewApiDemo extends StatefulWidget {
  const GridViewApiDemo({super.key});
  @override
  State<GridViewApiDemo> createState() => _GridViewApiDemoState();
}

class _GridViewApiDemoState extends State<GridViewApiDemo> {
  List users = [];

  @override
  void initState() {
    super.initState();
    fetchUsers();
  }

  Future fetchUsers() async {
    final response = await http.get(Uri.parse('https://jsonplaceholder.typicode.com/users'));
    if (response.statusCode == 200) {
      setState(() { users = jsonDecode(response.body); });
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text("Fetch Data (GridView)")),
      body: users.isEmpty
          ? const Center(child: CircularProgressIndicator())
          : GridView.builder(
              gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
                crossAxisCount: 2, // 2 Columns
                childAspectRatio: 3 / 2,
              ),
              itemCount: users.length,
              itemBuilder: (context, index) {
                return Card(
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      Text(users[index]['name']),
                      Text(users[index]['email']),
                    ],
                  ),
                );
              },
            ),
    );
  }
}`}
              />
            </div>
            <OutputPreview>
              <div className="w-full h-[120px] border border-slate-200 rounded bg-white overflow-hidden flex flex-col">
                <div className="bg-emerald-600 h-6 w-full flex items-center px-2">
                  <span className="text-[10px] text-white font-bold">App</span>
                </div>
                <div className="flex-1 p-2 grid grid-cols-2 gap-2 overflow-hidden">
                  {[1, 2].map((i) => (
                    <div
                      key={i}
                      className="border border-slate-100 rounded shadow-sm flex flex-col items-center justify-center p-2 gap-1 bg-emerald-50/50"
                    >
                      <div className="h-1.5 w-10 bg-slate-200 rounded"></div>
                      <div className="h-1 w-16 bg-slate-100 rounded"></div>
                    </div>
                  ))}
                </div>
              </div>
            </OutputPreview>
          </div>
        }
      />

      <QCard
        number="4"
        question="Interactive Layout Demo"
        content={
          <div className="mt-4 flex flex-col items-center gap-3">
            <p className="text-sm text-slate-600 text-center">
              Toggle between List and Grid layouts to see how data is rendered.
            </p>
            <RestApiLayoutSimulation />
          </div>
        }
      />
    </>
  );
}
