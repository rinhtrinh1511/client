import React, { useEffect, useMemo, useState, useCallback, memo } from "react";
import { FileText, Clock, CheckCircle, AlertCircle, RefreshCw, FileCheck, Building2, Users } from "lucide-react";
import "./4.css";

// Constants moved outside component to prevent recreation
const WORK_META = [
  { key: "new", name: "Hồ sơ mới", icon: FileText, color: "text-blue-600", bar: "bg-blue-600" },
  { key: "processing", name: "Đang xử lý", icon: Clock, color: "text-amber-600", bar: "bg-amber-600" },
  { key: "approval", name: "Chờ phê duyệt", icon: FileCheck, color: "text-purple-600", bar: "bg-purple-600" },
  { key: "review", name: "Cần xem xét", icon: AlertCircle, color: "text-orange-600", bar: "bg-orange-600" },
  { key: "withdrawn", name: "Đã rút hồ sơ", icon: RefreshCw, color: "text-red-600", bar: "bg-red-600" },
  { key: "mcdt", name: "Một cửa điện tử", icon: CheckCircle, color: "text-green-600", bar: "bg-green-600" },
];

const AGENCY_DATA = {
  agency: {
    id: "6850e7e70b4fed5ab9d6b4ee",
    code: "H42.246",
    name: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
  },
  received: 635,
  receivedOnline: 635,
  receivedDirect: 0,
  receivedOld: 10,
  resolved: 635,
  resolvedEarly: 634,
  resolvedOnTime: 1,
  resolvedOverdue: 0,
  unresolved: 10,
  unresolvedOnTime: 10,
  unresolvedOverdue: 0,
  paused: 0,
  suspended: 0,
  cancelled: 0,
};

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);

export default function StatisticsButtons() {
  const [activeView, setActiveView] = useState(null);
  const [workData, setWorkData] = useState({
    processing: null,
    withdrawn: null,
    approval: null,
    new: null,
    review: null,
    mcdt: null,
  });
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);

  // Memoized fetch function to prevent recreation
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setWorkData({
        processing: { count: 45, list: [] },
        withdrawn: { count: 12, list: [] },
        approval: { count: 28, list: [] },
        new: { count: 63, list: [] },
        review: { count: 19, list: [] },
        mcdt: { count: 34, list: [] },
      });
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [selectedMonth, fetchData]);

  // Memoized calculations to prevent recalculation on every render
  const totalWork = useMemo(
    () =>
      Object.values(workData).reduce((sum, item) => {
        return sum + (item?.count || 0);
      }, 0),
    [workData]
  );

  const rates = useMemo(() => {
    const { received, resolved, resolvedEarly, receivedOnline } = AGENCY_DATA;
    return {
      completionRate: received > 0 ? ((resolved / received) * 100).toFixed(1) : "0",
      earlyRate: resolved > 0 ? ((resolvedEarly / resolved) * 100).toFixed(1) : "0",
      onlineRate: received > 0 ? ((receivedOnline / received) * 100).toFixed(1) : "0",
    };
  }, []);

  const processingKpi = useMemo(() => (workData.processing?.count || 0) + (workData.approval?.count || 0), [workData.processing?.count, workData.approval?.count]);

  // Memoized event handlers
  const handleViewToggle = useCallback(
    view => {
      setActiveView(activeView === view ? null : view);
    },
    [activeView]
  );

  const handleMonthChange = useCallback(e => {
    setSelectedMonth(Number(e.target.value));
  }, []);

  return (
    <div className="max-w-7xl mx-auto">
      {/* Toggle Buttons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <ToggleCardButton
          title="Danh sách công việc"
          subtitle="Xem chi tiết các công việc"
          icon={<FileText className={`w-8 h-8 ${activeView === "worklist" ? "text-white" : "text-blue-600"}`} />}
          badgeText={!loading ? `${totalWork} công việc` : undefined}
          active={activeView === "worklist"}
          activeColor="blue"
          onClick={() => handleViewToggle("worklist")}
        />

        <ToggleCardButton
          title="Thống kê Cơ quan"
          subtitle="Xem báo cáo tổng hợp"
          icon={<Building2 className={`w-8 h-8 ${activeView === "agency" ? "text-white" : "text-green-600"}`} />}
          badgeText={`${AGENCY_DATA.received} hồ sơ`}
          active={activeView === "agency"}
          activeColor="green"
          onClick={() => handleViewToggle("agency")}
        />
      </div>

      {/* Worklist View */}
      {activeView === "worklist" && (
        <div className="animate-slideDown">
          <div className="relative bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 bg-gradient-to-r from-slate-50 to-slate-100">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Danh sách công việc</h2>
                  <p className="text-xs text-slate-500">Tháng {selectedMonth} • Cập nhật gần đây</p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    aria-label="Chọn tháng"
                    value={selectedMonth}
                    onChange={handleMonthChange}
                    className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white shadow-sm hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    {MONTHS.map(month => (
                      <option key={month} value={month}>
                        Tháng {month}
                      </option>
                    ))}
                  </select>

                  <div className="px-3 py-2 bg-blue-50 border border-blue-200 rounded-lg shadow-sm">
                    <span className="text-sm font-medium text-blue-900">
                      Tổng: <span className="text-lg font-bold">{totalWork}</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="px-6 py-12" aria-live="polite">
                <SkeletonTable />
              </div>
            ) : totalWork === 0 ? (
              <div className="px-6 py-12 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center">
                  <FileText className="text-slate-400" />
                </div>
                <p className="mt-3 text-sm text-slate-600">Không có công việc nào trong tháng này.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 border-b border-slate-200 sticky top-0 z-10">
                    <tr>
                      <th className="px-6 py-3 text-left font-semibold text-slate-700">Tên công việc</th>
                      <th className="px-6 py-3 text-center font-semibold text-slate-700">Số lượng</th>
                      <th className="px-6 py-3 text-center font-semibold text-slate-700">Tỷ lệ</th>
                      <th className="px-6 py-3 text-center font-semibold text-slate-700">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {WORK_META.map(meta => {
                      const Icon = meta.icon;
                      const count = workData[meta.key]?.count || 0;
                      const percentage = totalWork > 0 ? ((count / totalWork) * 100).toFixed(1) : "0";
                      const statusClass = count > 50 ? "bg-red-100 text-red-700" : count > 30 ? "bg-amber-100 text-amber-700" : count > 0 ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600";
                      const statusText = count > 50 ? "Cao" : count > 30 ? "Trung bình" : count > 0 ? "Bình thường" : "Không có";

                      return (
                        <tr key={meta.key} className="hover:bg-slate-50 transition-colors cursor-pointer">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className={`p-2 rounded-lg bg-slate-50 ${meta.color}`}>
                                <Icon size={20} />
                              </div>
                              <span className="font-medium text-slate-900">{meta.name}</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className="inline-flex items-center justify-center min-w-[60px] px-3 py-1 bg-slate-100 text-slate-900 font-semibold rounded-full shadow-sm">{count}</span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <div className="w-36 bg-slate-200 rounded-full h-2 overflow-hidden">
                                <div className={`h-full ${meta.bar}`} style={{ width: `${percentage}%` }} />
                              </div>
                              <span className="text-xs font-medium text-slate-600 min-w-[45px] text-right">{percentage}%</span>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium shadow-sm ${statusClass}`}>{statusText}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot className="bg-slate-50 border-t-2 border-slate-300">
                    <tr>
                      <td className="px-6 py-4 font-bold text-slate-900">Tổng cộng</td>
                      <td className="px-6 py-4 text-center">
                        <span className="inline-flex items-center justify-center min-w-[60px] px-3 py-1.5 bg-blue-600 text-white font-bold rounded-full shadow-sm">{totalWork}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className="text-sm font-semibold text-slate-600">100%</span>
                      </td>
                      <td className="px-6 py-4" />
                    </tr>
                  </tfoot>
                </table>
              </div>
            )}
          </div>

          {/* Quick KPIs */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <KpiCard title="Hồ sơ đang xử lý" value={processingKpi} accent="blue" icon={<Clock className="text-blue-600" size={32} />} />
            <KpiCard title="Hồ sơ mới" value={workData.new?.count || 0} accent="green" icon={<FileText className="text-green-600" size={32} />} />
            <KpiCard title="Cần xem xét" value={workData.review?.count || 0} accent="amber" icon={<AlertCircle className="text-amber-600" size={32} />} />
          </div>
        </div>
      )}

      {/* Agency View */}
      {activeView === "agency" && (
        <div className="animate-slideDown">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
            <div className="bg-gradient-to-r from-green-300 to-purple-400 px-6 py-4">
              <h2 className="text-lg font-semibold text-black">Thống kê chi tiết</h2>
              <p className="text-xs text-black/70">
                {AGENCY_DATA.agency.name} • Mã {AGENCY_DATA.agency.code}
              </p>
            </div>

            <div className="p-6 space-y-8">
              {/* Received */}
              <Section title="Thống kê tiếp nhận" icon={<FileText className="w-4 h-4" />}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatPill label="Tổng tiếp nhận" value={AGENCY_DATA.received} tone="blue" />
                  <StatPill label="Trực tuyến" value={AGENCY_DATA.receivedOnline} tone="green" />
                  <StatPill label="Trực tiếp" value={AGENCY_DATA.receivedDirect} tone="slate" />
                </div>
              </Section>

              {/* Resolved */}
              <Section title="Thống kê giải quyết" icon={<CheckCircle className="w-4 h-4" />}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatPill label="Trước hạn" value={AGENCY_DATA.resolvedEarly} tone="green" suffix={`${rates.earlyRate}%`} />
                  <StatPill label="Đúng hạn" value={AGENCY_DATA.resolvedOnTime} tone="blue" />
                  <StatPill label="Quá hạn" value={AGENCY_DATA.resolvedOverdue} tone="red" />
                </div>
              </Section>

              {/* Unresolved */}
              <Section title="Hồ sơ chưa giải quyết" icon={<Clock className="w-4 h-4" />}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <StatPill label="Đang xử lý" value={AGENCY_DATA.unresolved} tone="amber" />
                  <StatPill label="Còn thời hạn" value={AGENCY_DATA.unresolvedOnTime} tone="blue" />
                  <StatPill label="Quá hạn" value={AGENCY_DATA.unresolvedOverdue} tone="red" />
                </div>
              </Section>

              {/* Others */}
              <Section title="Thống kê khác" icon={<Users className="w-4 h-4" />}>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <StatPill label="Tạm dừng" value={AGENCY_DATA.paused} tone="slate" />
                  <StatPill label="Tạm ngưng" value={AGENCY_DATA.suspended} tone="slate" />
                  <StatPill label="Đã hủy" value={AGENCY_DATA.cancelled} tone="slate" />
                  <StatPill label="Hồ sơ cũ" value={AGENCY_DATA.receivedOld} tone="slate" />
                </div>
              </Section>
            </div>

            {/* Progress bars */}
            <div className="bg-gray-50 px-6 py-5 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <ProgressStat label="Tỷ lệ hoàn thành" value={Number(rates.completionRate)} color="bg-green-500" />
                <ProgressStat label="Tỷ lệ trực tuyến" value={Number(rates.onlineRate)} color="bg-blue-500" />
                <ProgressStat label="Tỷ lệ giải quyết trước hạn" value={Number(rates.earlyRate)} color="bg-purple-500" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------------------- UI Subcomponents ---------------------------- */

const ToggleCardButton = memo(function ToggleCardButton({ title, subtitle, icon, badgeText, active, activeColor, onClick }) {
  const activeStyles = activeColor === "blue" ? "border-blue-500 bg-blue-50" : "border-green-500 bg-green-50";
  const iconBg = activeColor === "blue" ? (active ? "bg-blue-500" : "bg-blue-100 group-hover:bg-blue-200") : active ? "bg-green-500" : "bg-green-100 group-hover:bg-green-200";
  const ringColor = activeColor === "blue" ? "hover:ring-blue-300" : "hover:ring-green-300";

  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`group relative p-6 rounded-xl border-2 transition-all duration-300 text-left 
        ${active ? `${activeStyles} shadow-lg scale-[1.02]` : "border-slate-200 bg-white hover:shadow-md"}
        ring-0 hover:ring-4 ${ringColor} hover:ring-opacity-30`}
    >
      <div className="flex items-center gap-4">
        <div className={`p-4 rounded-lg transition-colors ${iconBg}`}>{icon}</div>
        <div>
          <h3 className="text-xl font-bold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-600 mt-1">{subtitle}</p>
          {badgeText && (
            <div className="mt-2">
              <span className={`inline-block px-3 py-1 ${activeColor === "blue" ? "bg-blue-100 text-blue-700" : "bg-green-100 text-green-700"} text-xs font-semibold rounded-full shadow-sm`}>{badgeText}</span>
            </div>
          )}
        </div>
      </div>

      {active && (
        <div className="absolute top-2 right-2">
          <CheckCircle className={activeColor === "blue" ? "text-blue-500" : "text-green-500"} size={24} />
        </div>
      )}
    </button>
  );
});

const KpiCard = memo(function KpiCard({ title, value, accent, icon }) {
  const accentMap = {
    blue: { bg: "bg-blue-50 border-blue-200", text: "text-blue-700", value: "text-blue-900" },
    green: { bg: "bg-green-50 border-green-200", text: "text-green-700", value: "text-green-900" },
    amber: { bg: "bg-amber-50 border-amber-200", text: "text-amber-700", value: "text-amber-900" },
  }[accent];

  return (
    <div className={`${accentMap.bg} border rounded-lg p-4 shadow-sm`}>
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-sm font-medium ${accentMap.text}`}>{title}</p>
          <p className={`text-2xl font-bold mt-1 ${accentMap.value}`}>{value}</p>
        </div>
        {icon}
      </div>
    </div>
  );
});

const Section = memo(function Section({ title, icon, children }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
        {icon}
        {title}
      </h3>
      {children}
    </div>
  );
});

const StatPill = memo(function StatPill({ label, value, tone, suffix }) {
  const toneMap = {
    blue: "bg-blue-50 text-blue-600",
    green: "bg-green-50 text-green-600",
    red: "bg-red-50 text-red-600",
    amber: "bg-amber-50 text-amber-600",
    slate: "bg-gray-50 text-gray-600",
  }[tone];

  return (
    <div className={`flex items-center justify-between p-3 rounded-lg ${toneMap}`}>
      <span className="text-sm font-medium">{label}</span>
      <div className="text-right">
        <span className="text-lg font-bold block">{value}</span>
        {suffix && <span className="text-xs opacity-80">{suffix}</span>}
      </div>
    </div>
  );
});

const ProgressStat = memo(function ProgressStat({ label, value, color }) {
  const pct = Math.max(0, Math.min(100, value || 0));
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-gray-600">{label}</span>
        <span className="text-xs font-bold text-gray-900">{pct}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
        <div className={`${color} h-2 rounded-full transition-all`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
});

const SkeletonTable = memo(function SkeletonTable() {
  return (
    <div className="space-y-3 animate-pulse">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-10 bg-slate-100 rounded" />
      ))}
      <p className="mt-3 text-sm text-slate-600 text-center">Đang tải dữ liệu...</p>
    </div>
  );
});
