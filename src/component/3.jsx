import React from "react";
import { Building2, FileText, CheckCircle, Clock, Users } from "lucide-react";

const AgencyStatsTable = () => {
  const agencyData = {
    agency: {
      id: "6850e7e70b4fed5ab9d6b4ee",
      code: "H42.246",
      name: "Trung tâm Phục vụ hành chính công - Xã Giao Thủy",
    },
    dossiercode: "",
    procedureLevel4: 0,
    procedureLevel3: 0,
    procedureLevel2: 0,
    procedureLevelUnknown: 645,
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

  const completionRate = agencyData.received > 0 ? ((agencyData.resolved / agencyData.received) * 100).toFixed(1) : 0;
  const earlyRate = agencyData.resolved > 0 ? ((agencyData.resolvedEarly / agencyData.resolved) * 100).toFixed(1) : 0;
  const onlineRate = agencyData.received > 0 ? ((agencyData.receivedOnline / agencyData.received) * 100).toFixed(1) : 0;

  return (
    <div className="flex items-center justify-center p-4">
      <div className="max-w-7xl w-full">
        <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Building2 className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Thống kê Cơ quan</h1>
              <p className="text-gray-600">{agencyData.agency.name}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-300 to-purple-400 px-6 py-4">
            <h2 className="text-lg font-semibold text-black">Thống kê chi tiết</h2>
          </div>

          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Thống kê tiếp nhận
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-gray-700">Tổng tiếp nhận</span>
                  <span className="text-lg font-bold text-blue-600">{agencyData.received}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-700">Trực tuyến</span>
                  <span className="text-lg font-bold text-green-600">{agencyData.receivedOnline}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Trực tiếp</span>
                  <span className="text-lg font-bold text-gray-600">{agencyData.receivedDirect}</span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Thống kê giải quyết
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm text-gray-700">Trước hạn</span>
                  <div className="text-right">
                    <span className="text-lg font-bold text-green-600 block">{agencyData.resolvedEarly}</span>
                    <span className="text-xs text-green-700">{earlyRate}%</span>
                  </div>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-gray-700">Đúng hạn</span>
                  <span className="text-lg font-bold text-blue-600">{agencyData.resolvedOnTime}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-sm text-gray-700">Quá hạn</span>
                  <span className="text-lg font-bold text-red-600">{agencyData.resolvedOverdue}</span>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Hồ sơ chưa giải quyết
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <span className="text-sm text-gray-700">Đang xử lý</span>
                  <span className="text-lg font-bold text-yellow-600">{agencyData.unresolved}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="text-sm text-gray-700">Còn thời hạn</span>
                  <span className="text-lg font-bold text-blue-600">{agencyData.unresolvedOnTime}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-sm text-gray-700">Quá hạn</span>
                  <span className="text-lg font-bold text-red-600">{agencyData.unresolvedOverdue}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Thống kê khác
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Tạm dừng</span>
                  <span className="text-lg font-bold text-gray-600">{agencyData.paused}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Tạm ngưng</span>
                  <span className="text-lg font-bold text-gray-600">{agencyData.suspended}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Đã hủy</span>
                  <span className="text-lg font-bold text-gray-600">{agencyData.cancelled}</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <span className="text-sm text-gray-700">Hồ sơ cũ</span>
                  <span className="text-lg font-bold text-gray-600">{agencyData.receivedOld}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-600">Tỷ lệ hoàn thành</span>
                  <span className="text-xs font-bold text-gray-900">{completionRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-500 h-2 rounded-full transition-all" style={{ width: `${completionRate}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-600">Tỷ lệ trực tuyến</span>
                  <span className="text-xs font-bold text-gray-900">{onlineRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full transition-all" style={{ width: `${onlineRate}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-medium text-gray-600">Tỷ lệ giải quyết trước hạn</span>
                  <span className="text-xs font-bold text-gray-900">{earlyRate}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-purple-500 h-2 rounded-full transition-all" style={{ width: `${earlyRate}%` }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgencyStatsTable;
