import { ChevronsLeft, ChevronsRight, Info } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { fetchData } from "../store/slices/dataSlice";

const currentDate = new Date(); // Creates a new Date object for the current date and time
const currentMonth = currentDate.getMonth() + 1;
const numberish = v => (v === null || v === undefined || v === "" ? 0 : Number(v));
const fmt = n => {
  if (Number.isNaN(n)) return "";
  return n % 1 === 0 ? n.toString() : n.toFixed(2);
};

const classNames = (...xs) => xs.filter(Boolean).join(" ");

const columnsAll = [
  { key: "ROW_STT", label: "STT", numeric: true, width: "w-12" },
  { key: "TEN", label: "Tên cơ quan", numeric: false, width: "min-w-[320px]" },
  { key: "MA_COQUAN", label: "Mã", numeric: false, width: "w-28" },
  { key: "LOAI_COQUAN", label: "Loại", numeric: true, width: "w-20" },
  { key: "CAPDONVIID", label: "Cấp", numeric: true, width: "w-16" },
  { key: "TDGQ", label: "TDGQ", numeric: true },
  { key: "MDHL", label: "MDHL", numeric: true },
  { key: "MDSH", label: "MDSH", numeric: true },
  { key: "TTTT", label: "TTTT", numeric: true },
  { key: "CLGQ", label: "CLGQ", numeric: true },
  { key: "CKMB", label: "CKMB", numeric: true },
  { key: "TONG_SCORE", label: "Tổng điểm", numeric: true, width: "w-36" },
];

// function PercentBar({ value, max = 100 }) {
//   const pct = Math.max(0, Math.min(100, (value / max) * 100));
//   const isPerfect = pct === 100;
//   const [showCelebration, setShowCelebration] = useState(false);

//   useEffect(() => {
//     if (isPerfect) {
//       setShowCelebration(true);
//       const timer = setTimeout(() => setShowCelebration(false), 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [isPerfect]);

//   const getColor = pct => {
//     if (pct === 100) return "bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600";
//     if (pct >= 90) return "bg-green-500";
//     if (pct >= 80) return "bg-yellow-500";
//     if (pct >= 70) return "bg-yellow-500";
//     if (pct >= 60) return "bg-orange-500";
//     if (pct >= 50) return "bg-red-400";
//     return "bg-red-600";
//   };

//   return (
//     <div className="relative">
//       <div className="w-full h-1 bg-gray-200 rounded-lg overflow-hidden relative">
//         <div className={`h-1 rounded-lg transition-all duration-500 ease-out ${getColor(pct)} ${isPerfect ? "animate-pulse shadow-lg" : ""}`} style={{ width: `${pct}%` }} />
//         {isPerfect && (
//           <div className="absolute inset-0 opacity-30">
//             <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent animate-ping"></div>
//           </div>
//         )}
//       </div>
//       {/* {isPerfect && (
//         <div className="absolute n -top-6 w-full pointer-events-none z-50">
//           {[...Array(8)].map((_, i) => (
//             <div
//               key={i}
//               className="absolute animate-bounce text-yellow-400 text-lg drop-shadow-lg"
//               style={{
//                 left: `${1 + i * 12}%`,
//                 animationDelay: `${i * 0.15}s`,
//                 animationDuration: "1.2s",
//                 animationIterationCount: "infinite",
//               }}
//             >
//               ⭐
//             </div>
//           ))}
//         </div>
//       )} */}

//       {/* {isPerfect && (
//         <div className="absolute -top-2 right-0 transform transition-all duration-500">
//           <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-bounce">🎉 Perfect</div>
//         </div>
//       )} */}
//       {/* {showCelebration && isPerfect && (
//         <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
//           <div className="relative">
//             {[...Array(6)].map((_, i) => (
//               <div
//                 key={i}
//                 className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
//                 style={{
//                   left: `${Math.cos((i * 60 * Math.PI) / 180) * 20}px`,
//                   top: `${Math.sin((i * 60 * Math.PI) / 180) * 20}px`,
//                   animationDelay: `${i * 0.2}s`,
//                   animationDuration: "1s",
//                 }}
//               />
//             ))}
//           </div>
//         </div>
//       )} */}
//     </div>
//   );
// }

function PercentBar({ value, max = 100 }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const isPerfect = pct === 100;
  const [showCelebration, setShowCelebration] = useState(false);

  useEffect(() => {
    if (isPerfect) {
      setShowCelebration(true);
      const timer = setTimeout(() => setShowCelebration(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isPerfect]);

  const getColor = pct => {
    if (pct === 100) return "bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600";
    if (pct >= 90) return "bg-green-500";
    if (pct >= 80) return "bg-lime-500";
    if (pct >= 70) return "bg-yellow-500";
    if (pct >= 60) return "bg-orange-500";
    if (pct >= 50) return "bg-red-400";
    return "bg-red-600";
  };

  return (
    <div className="relative">
      <style>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0px);
            opacity: 0.7;
          }
          50% {
            transform: translateY(-10px);
            opacity: 1;
          }
          100% {
            transform: translateY(0px);
            opacity: 0.7;
          }
        }
      `}</style>
      {/* Main Progress Bar */}
      <div className="w-full h-1 bg-gray-200 rounded-lg overflow-hidden relative">
        <div className={`h-1 rounded-lg transition-all duration-500 ease-out ${getColor(pct)} ${isPerfect ? "animate-pulse shadow-lg" : ""}`} style={{ width: `${pct}%` }} />

        {/* Sparkle overlay for perfect score */}
        {isPerfect && (
          <div className="absolute inset-0 opacity-30">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent animate-ping"></div>
          </div>
        )}
      </div>

      {/* Celebration Stars - Continuous bouncing */}
      {isPerfect && (
        <div className="absolute -top-3 left-0 w-full pointer-events-none z-50">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce text-yellow-400 text-lg drop-shadow-lg"
              style={{
                left: `${i * 12}%`,
                animationDelay: `${i * 0.15}s`,
                animationDuration: ".8s",
                animationIterationCount: "infinite",
              }}
            >
              ⭐
            </div>
          ))}
        </div>
      )}

      {/* Additional floating stars for more effect */}
      {isPerfect && (
        <div className="absolute -top-8 left-0 w-full pointer-events-none z-40">
          {[...Array(6)].map((_, i) => (
            <div
              key={`float-${i}`}
              className="absolute text-yellow-300 opacity-70 drop-shadow-md"
              style={{
                left: `${1 + i * 18}%`,
                animation: `floatUp 2s ease-in-out infinite`,
                animationDelay: `${i * 0.4}s`,
              }}
            >
              ✨
            </div>
          ))}
        </div>
      )}

      {/* Perfect Score Badge - Always show when perfect */}
      {/* {isPerfect && (
        <div className="absolute -top-4 -right-10 transform transition-all duration-500">
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-pulse">🎉 Perfect!</div>
        </div>
      )} */}

      {/* Continuous fireworks effect */}
      {isPerfect && (
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-30">
          <div className="relative">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full animate-ping drop-shadow-sm"
                style={{
                  left: `${Math.cos((i * 60 * Math.PI) / 180) * 25}px`,
                  top: `${Math.sin((i * 60 * Math.PI) / 180) * 25}px`,
                  animationDelay: `${i * 0.2}s`,
                  animationDuration: "1s",
                  animationIterationCount: "infinite",
                }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Badge({ children, tone = "default" }) {
  const toneMap = {
    default: "bg-gray-100 text-gray-800",
    green: "bg-green-100 text-green-800",
    amber: "bg-amber-100 text-red-800",
    blue: "bg-blue-100 text-blue-800",
  };
  return <span className={classNames("px-2 py-0.5 rounded-full text-xs font-medium", toneMap[tone])}>{children}</span>;
}

function ToolbarButton({ children, active = false, ...props }) {
  return (
    <button className={classNames("px-3 py-2 rounded-lg border text-sm cursor-pointer hover:bg-gray-300", active ? "bg-gray-900 text-white border-gray-900" : "bg-white hover:bg-gray-5000 border-gray-200")} {...props}>
      {children}
    </button>
  );
}

function ExportCSV({ rows, filename = "bang-xep-hang.csv" }) {
  const handleExport = () => {
    const cols = columnsAll.map(c => c.key);
    const header = cols.join(",");
    const body = rows
      .map(r =>
        cols
          .map(k => {
            const val = r[k] ?? "";
            const needsQuote = /[",\n]/.test(String(val));
            return needsQuote ? `"${String(val).replace(/"/g, '""')}"` : val;
          })
          .join(",")
      )
      .join("\n");
    const csv = header + "\n" + body;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };
  return (
    <ToolbarButton onClick={handleExport} title="Xuất CSV">
      📥 Xuất CSV
    </ToolbarButton>
  );
}

export default function Statistical() {
  const [raw, setRaw] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const { info } = useSelector(s => s.auth);
  const navigate = useNavigate();
  const months = [
    { value: "0", label: "Tất cả" },
    { value: "12", label: "12" },
    { value: "11", label: "11" },
    { value: "10", label: "10" },
    { value: "9", label: "9" },
    { value: "8", label: "8" },
    { value: "7", label: "7" },
    { value: "6", label: "6" },
    { value: "5", label: "5" },
    { value: "4", label: "4" },
    { value: "3", label: "3" },
    { value: "2", label: "2" },
    { value: "1", label: "1" },
  ];
  // Controls
  const [query, setQuery] = useState("");
  const [loai, setLoai] = useState("all");
  const [cap, setCap] = useState("all");
  const [scoreMin, setScoreMin] = useState(0);
  const [scoreMax, setScoreMax] = useState(100);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortKey, setSortKey] = useState("ROW_STT");
  const [sortDir, setSortDir] = useState("asc");
  const [visibleCols, setVisibleCols] = useState(columnsAll.map(c => c.key));

  const { data, loading, error } = useSelector(state => state.statistics);
  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(fetchData(selectedMonth));
  }, [dispatch, selectedMonth]);

  useEffect(() => {
    if (data && Array.isArray(data)) {
      setRaw(data);
    }
  }, [data]);

  const loaiOptions = useMemo(() => {
    const s = new Set();
    raw.forEach(r => s.add(String(r.LOAICOQUAN ?? r.LOAI_COQUAN)));
    // Dữ liệu dùng "LOAI_COQUAN"
    const s2 = new Set();
    raw.forEach(r => s2.add(String(r.LOAI_COQUAN)));
    return Array.from(s2).filter(Boolean).sort();
  }, [raw]);

  const capOptions = useMemo(() => {
    const s = new Set();
    raw.forEach(r => s.add(String(r.CAPDONVIID)));
    return Array.from(s).filter(Boolean).sort();
  }, [raw]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return raw
      .filter(r => (loai === "all" ? true : String(r.LOAI_COQUAN) === loai))
      .filter(r => (cap === "all" ? true : String(r.CAPDONVIID) === cap))
      .filter(r => {
        const sc = numberish(r.TONG_SCORE);
        return sc >= scoreMin && sc <= scoreMax;
      })
      .filter(r => {
        if (!q) return true;
        return String(r.TEN).toLowerCase().includes(q) || String(r.TEN_COQUAN).toLowerCase().includes(q) || String(r.MA_COQUAN).toLowerCase().includes(q);
      });
  }, [raw, loai, cap, scoreMin, scoreMax, query]);

  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      const A = a[sortKey];
      const B = b[sortKey];
      const nA = Number(A);
      const nB = Number(B);
      const isNumber = !Number.isNaN(nA) && !Number.isNaN(nB);
      let cmp = 0;
      if (isNumber) cmp = nA - nB;
      else cmp = String(A).localeCompare(String(B), "vi");
      return sortDir === "asc" ? cmp : -cmp;
    });
    return arr;
  }, [filtered, sortKey, sortDir]);

  const getRankById = id => {
    const sorted = [...raw].sort((a, b) => Number(b.TONG_SCORE) - Number(a.TONG_SCORE));
    const index = sorted.findIndex(item => item.ID === id);
    return index !== -1 ? index + 1 : null;
  };

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sorted.slice(start, start + pageSize);
  }, [sorted, currentPage, pageSize]);

  useEffect(() => {
    setPage(1);
  }, [query, loai, cap, scoreMin, scoreMax, pageSize]);

  const toggleSort = key => {
    if (sortKey === key) {
      setSortDir(d => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const toggleCol = key => {
    setVisibleCols(cols => (cols.includes(key) ? cols.filter(c => c !== key) : [...cols, key]));
  };

  const visibleColumns = columnsAll.filter(c => visibleCols.includes(c.key));
  // KPIs
  const kpi = useMemo(() => {
    if (!raw.length) return null;
    const scores = raw.map(r => numberish(r.TONG_SCORE));
    const max = Math.max(...scores);
    const min = Math.min(...scores);
    const avg = scores.reduce((s, n) => s + n, 0) / scores.length;
    const top = [...raw].sort((a, b) => numberish(b.TONG_SCORE) - numberish(a.TONG_SCORE)).slice(0, 3);
    return { max, min, avg, top };
  }, [raw]);

  const checkProvider = (id, ab) => e => {
    e.preventDefault();
    if (info.length === 0) return navigate("/signin");
    if (id === info?.data?.code) {
      navigate(`/statistical/${ab}`);
    } else {
      Swal.fire({
        icon: "error",
        title: "Không có quyền truy cập",
        html: `Bạn không có quyền xem dữ liệu của cơ quan này!<br/>Tìm xã mình để xem.<br/>Liên hệ Admin để được xem`,
        confirmButtonText: "Đóng",
      });
    }
  };

  return (
    <div className=" rounded-2xl bg-gray-50 text-gray-900">
      {/* Header */}
      <header className=" rounded-2xl top-0 z-30 backdrop-blur bg-white/80 border-b">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3">
          <div className="size-9 rounded-2xl bg-gray-900 text-white grid place-items-center font-bold">NB</div>
          <div>
            <h1 className="text-lg  font-semibold">Bảng xếp hạng cơ quan – Tỉnh Ninh Bình</h1>
            <p className="text-xs text-gray-500">Nguồn: https://dichvucong.gov.vn – hỗ trợ tìm kiếm, lọc, sắp xếp, CSV</p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <ExportCSV rows={sorted} />
            <ToolbarButton onClick={() => window.location.reload()}>↻ Tải lại</ToolbarButton>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl shadow-sm p-4 border">
            <div className="text-sm text-gray-500">Số đơn vị</div>
            <div className="mt-1 text-2xl font-semibold">{raw.length || 0}</div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-4 border">
            <div className="text-sm text-gray-500">Điểm trung bình</div>
            <div className="mt-1 text-2xl font-semibold">{kpi ? fmt(kpi.avg) : "—"}</div>
            {kpi && (
              <div className="mt-2">
                <PercentBar value={kpi.avg} />
              </div>
            )}
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-4 border">
            <div className="text-sm text-gray-500">Cao nhất</div>
            <div className="mt-1 text-2xl font-semibold">{kpi ? fmt(kpi.max) : "—"}</div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-4 border">
            <div className="text-sm text-gray-500">Thấp nhất</div>
            <div className="mt-1 text-2xl font-semibold">{kpi ? fmt(kpi.min) : "—"}</div>
          </div>
        </section>
        <section className="mt-6 mb-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-2">Top 3 theo tổng điểm</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 cursor-pointer">
            {/* Skeleton Items */}
            {kpi?.top ? (
              kpi?.top?.map((r, i) => (
                <div key={r.ID} className="relative group">
                  <div
                    className={`
          relative bg-white rounded-xl shadow-sm p-4 border
          transition-all duration-300 hover:shadow-md hover:-translate-y-0.5
          ${i === 0 ? "border-green-200 bg-gradient-to-br from-amber-50/30 to-white" : ""}
          ${i === 1 ? "border-blue-200 bg-gradient-to-br from-slate-50/30 to-white" : ""}
          ${i === 2 ? "border-orange-200 bg-gradient-to-br from-orange-50/30 to-white" : ""}
        `}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        {/* Medal với style nhẹ nhàng */}
                        <div
                          className={`
                flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-lg
                transform transition-all duration-200 group-hover:scale-105
                ${i === 0 ? "bg-gradient-to-br from-amber-100 to-amber-200 text-amber-700" : ""}
                ${i === 1 ? "bg-gradient-to-br from-slate-100 to-slate-200 text-slate-600" : ""}
                ${i === 2 ? "bg-gradient-to-br from-orange-100 to-orange-200 text-orange-700" : ""}
              `}
                        >
                          {i === 0 && "👑"}
                          {i === 1 && "🥈"}
                          {i === 2 && "🥉"}
                        </div>

                        <div>
                          <div className={`text-xs font-medium mb-0.5 ${i === 0 ? "text-amber-600" : i === 1 ? "text-slate-500" : "text-orange-600"}`}>Top #{i + 1}</div>
                          <div className="font-semibold leading-snug text-gray-800">{r.TEN}</div>
                          <div className="text-xs text-gray-500 mt-0.5">{r.MA_COQUAN}</div>
                        </div>
                      </div>

                      <Badge tone={i === 0 ? "green" : i === 1 ? "blue" : "amber"}>{fmt(numberish(r.TONG_SCORE))}</Badge>
                    </div>
                    <div className="mt-3">
                      <PercentBar value={numberish(r.TONG_SCORE)} />
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <>
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-white rounded-2xl shadow-sm p-4 border animate-pulse">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        {/* Rank number */}
                        <div className="h-3 w-6 bg-gray-200 rounded mb-2"></div>
                        {/* Name */}
                        <div className="h-5 bg-gray-300 rounded w-3/4 mb-2"></div>
                        {/* Code */}
                        <div className="h-3 w-20 bg-gray-200 rounded"></div>
                      </div>
                      {/* Badge skeleton */}
                      <div className="h-6 w-16 bg-gray-200 rounded-full"></div>
                    </div>
                    {/* Progress bar skeleton */}
                    <div className="mt-2">
                      <div className="h-2 bg-gray-200 rounded-full w-full"></div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        </section>
        {/* Controls */}
        <section className="bg-white rounded-2xl shadow-sm p-4 border mb-6">
          <div className="flex flex-col lg:flex-row gap-3 lg:items-end">
            <div className="flex-1">
              <label className="text-sm  text-gray-600">Tìm kiếm</label>
              <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Tên cơ quan / Mã cơ quan..." className="mt-1 text-sm w-full opacity-90 rounded-xl p-2  border-1 outline-none box-border" />
            </div>
            <div>
              <label className="text-sm text-gray-600">Tháng: </label>
              <select value={selectedMonth} onChange={e => setSelectedMonth(e.target.value)} className="text-sm outline-none cursor-pointer ">
                {months.map(month => (
                  <option key={month.value} value={month.value}>
                    {month.label}
                  </option>
                ))}
              </select>
              <label className="pl-1 text-sm text-gray-600">Loại cơ quan: </label>
              <select value={loai} onChange={e => setLoai(e.target.value)} className="w-16 outline-none text-sm cursor-pointer">
                <option value="all">Tất cả</option>
                {loaiOptions.map(o => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-sm text-gray-600">Cấp đơn vị: </label>
              <select value={cap} onChange={e => setCap(e.target.value)} className="w-16 outline-none text-sm cursor-pointer">
                <option value="all">Tất cả</option>
                {capOptions.map(o => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm text-gray-600">Điểm Min: </label>
                <input type="number" value={scoreMin} onChange={e => setScoreMin(Number(e.target.value))} className="w-12 outline-none text-sm cursor-pointer" />
              </div>
              <div>
                <label className="text-sm text-gray-600">Điểm Max: </label>
                <input type="number" value={scoreMax} onChange={e => setScoreMax(Number(e.target.value))} className="w-12 outline-none text-sm cursor-pointer" />
              </div>
            </div>
            <div>
              <label className="text-sm text-gray-600">Kích thước trang: </label>
              <select value={pageSize} onChange={e => setPageSize(Number(e.target.value))} className="w-12 text-sm outline-none cursor-pointer">
                {[10, 20, 30, 50, 100, 199].map(n => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Error/Status */}
          <div className="mt-3 flex items-center gap-2 text-sm">
            {/* {loading && <span className="text-gray-500">Đang tải dữ liệu…</span>} */}
            {!loading && error && <span className="text-amber-600">{error}</span>}
            {!loading && !error && query && (
              <span className="text-gray-500">
                Đang hiển thị <b>{total}</b> kết quả.
              </span>
            )}
          </div>
        </section>
        <div className="rounded-lg border bg-white mb-4 p-3 text-xs text-blue-500 flex flex-wrap gap-4 items-center">
          <Info className="w-4 h-4 text-blue-600" />
          <span>
            <b>TDGQ</b>: Tiến độ giải quyết
          </span>
          <span>
            <b>MDHL</b>: Mức độ hài lòng
          </span>
          <span>
            <b>MDSH</b>: Mức độ số hóa
          </span>
          <span>
            <b>TTTT</b>: Thanh toán trực tuyến
          </span>
          <span>
            <b>CLGQ</b>: Chất lượng giải quyết = Dịch vụ công trực tuyến
          </span>
          <span>
            <b>CKMB</b>: Công khai minh bạch
          </span>
        </div>
        {/* Column Picker */}
        <details className="mb-4">
          <summary className="cursor-pointer text-sm text-gray-600">Chọn cột hiển thị</summary>
          <div className="mt-2 bg-white rounded-2xl shadow-sm p-3 border grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {columnsAll.map(c => (
              <label key={c.key} className="flex items-center gap-2 text-sm">
                <input type="checkbox" className="rounded" checked={visibleCols.includes(c.key)} onChange={() => toggleCol(c.key)} />
                {c.label}
              </label>
            ))}
          </div>
        </details>

        {/* Table */}
        <section className="bg-white rounded-2xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-100 border-b">
                <tr>
                  {visibleColumns.map(c => {
                    let a = false;
                    if (c.key == "TEN" || c.key == "MA_COQUAN") {
                      a = true;
                    }
                    return (
                      <th key={c.key} className={classNames(`px-3 py-2  ${a ? "text-left" : "text-center"} text-center font-semibold select-none`, c.width)}>
                        <button className="inline-flex items-center gap-1 cursor-pointer hover:underline" onClick={() => toggleSort(c.key)} title="Sắp xếp">
                          {c.label}
                          {sortKey === c.key && <span className="text-xs">{sortDir === "asc" ? "▲" : "▼"}</span>}
                          {/* <ArrowUpDown className={`w-4 h-4 ${sortKey === c.key ? "text-blue-600" : "text-gray-400"}`} /> */}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={visibleColumns.length} className="p-0">
                      <div className="flex items-center justify-center min-h-[120px]">
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-10 h-10 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
                          <p className="text-sm text-gray-500">Đang tải dữ liệu...</p>
                        </div>
                      </div>
                    </td>
                  </tr>
                ) : (
                  paged.map((r, idx) => {
                    const score = numberish(r.TONG_SCORE);
                    const tone = score >= 92 ? "green" : score >= 88 ? "blue" : "amber";
                    const displayIndex = (currentPage - 1) * pageSize + idx + 1;
                    return (
                      <tr key={r.ID} className="border-b last:border-0 hover:bg-gray-200">
                        {visibleColumns.map(c => {
                          const val = r[c.key];
                          const isScore = c.key === "TONG_SCORE";
                          const isTen = c.key === "TEN";
                          const isStt = c.key === "ROW_STT";
                          return (
                            <td key={c.key} className={classNames("cursor-pointer px-3 py-2 align-middle ", c.numeric && "text-center")}>
                              {isStt ? (
                                <span>{displayIndex}</span>
                              ) : isTen ? (
                                <div onClick={checkProvider(r.MA_COQUAN, r.ID)}>
                                  <div className="font-medium">{r.TEN}</div>
                                  <div className="text-xs text-gray-500">
                                    {r.TEN_COQUAN}
                                    {query && query.trim() !== "" && <span className="inline-flex items-center justify-center min-w-2 h-4 px-1 ml-1 rounded-full bg-gray-200 text-gray-700 text-[9px] font-semibold">{getRankById(r.ID)}</span>}
                                  </div>
                                </div>
                              ) : isScore ? (
                                <div className="min-w-32">
                                  <div className="flex items-center justify-between gap-2">
                                    <Badge tone={tone}>{fmt(score)}</Badge>
                                    <span className="text-xs text-gray-500">/100</span>
                                  </div>
                                  <div className="mt-1">
                                    <PercentBar value={score} />
                                  </div>
                                </div>
                              ) : (
                                <span>{c.numeric ? fmt(numberish(val)) : String(val)}</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-3 py-3">
            <div className="text-sm text-gray-600">
              Trang <b>{currentPage}</b>/<b>{totalPages}</b>
            </div>
            <div className="flex items-center gap-2">
              <ToolbarButton onClick={() => setPage(1)} disabled={currentPage === 1}>
                <ChevronsLeft className="text-gray-600" size={16} strokeWidth={1} />
              </ToolbarButton>
              <ToolbarButton onClick={() => setPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>
                ‹ Trước
              </ToolbarButton>
              <ToolbarButton onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>
                Sau ›
              </ToolbarButton>
              <ToolbarButton onClick={() => setPage(totalPages)} disabled={currentPage === totalPages}>
                <ChevronsRight className="text-gray-600" size={16} strokeWidth={1} />
              </ToolbarButton>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
