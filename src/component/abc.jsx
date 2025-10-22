import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";

// Component chính
const DueSoon = ({ duesoon }) => {
  const [expandedSector, setExpandedSector] = useState(null);

  const groupedBySector = duesoon?.reduce((acc, dossier) => {
    const sector = dossier.sectorName;
    if (!acc[sector]) {
      acc[sector] = [];
    }
    acc[sector].push(dossier);
    return acc;
  }, {});

  const getSectorStats = sectorduesoon => {
    const trucTiep = sectorduesoon.filter(d => d.procedureLevel?.includes("Trực tiếp")).length;
    const trucTuyen = sectorduesoon.length - trucTiep;
    const agencies = [...new Set(sectorduesoon.map(d => d.agencyName))];

    return {
      trucTiep,
      trucTuyen,
      total: sectorduesoon.length,
      agencies: agencies.length,
    };
  };

  const toggleSector = sectorName => {
    setExpandedSector(expandedSector === sectorName ? null : sectorName);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">Thông kê hồ sơ sắp đến hạn</h2>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-slate-600">
              Tổng hồ sơ: <span className="font-semibold text-slate-900">{duesoon?.length.toLocaleString()}</span>
            </span>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-500">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-700 w-1/4">Lĩnh vực</th>
              <th className="px-4 py-3 text-center font-semibold text-slate-700">Tổng số</th>
              <th className="px-4 py-3 text-center font-semibold text-slate-700">Trực tiếp</th>
              <th className="px-4 py-3 text-center font-semibold text-slate-700">Trực tuyến</th>
              <th className="px-4 py-3 text-center font-semibold text-slate-700">Số cơ quan</th>
              <th className="px-4 py-3 text-center font-semibold text-slate-700">Trạng thái</th>
              <th className="px-4 py-3 text-center font-semibold text-slate-700">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {duesoon ? (
              Object.entries(groupedBySector).map(([sectorName, sectorduesoon]) => {
                const stats = getSectorStats(sectorduesoon);
                return (
                  <React.Fragment key={sectorName}>
                    <tr className="bg-white  rounded-lg shadow-sm border border-slate-200 overflow-hidden hover:bg-blue-50 cursor-pointer">
                      <td className="px-4 py-2 font-medium text-slate-900">
                        <div className="flex items-center gap-2">{sectorName}</div>
                      </td>
                      <td className="px-4 py-2 text-center">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">{stats.total}</span>
                      </td>
                      <td className="px-4 py-2 text-center">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">{stats.trucTiep}</span>
                      </td>
                      <td className="px-4 py-2 text-center">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">{stats.trucTuyen}</span>
                      </td>
                      <td className="px-4 py-2 text-center text-xs text-slate-700 font-medium">{stats.agencies}</td>
                      <td className="px-4 py-2 text-center">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">Đang xử lý</span>
                      </td>
                      <td className="px-4 text-center">
                        <button onClick={() => toggleSector(sectorName)} className="cursor-pointer px-4 text-xs py-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md font-medium transition-colors">
                          {expandedSector === sectorName ? "Thu gọn" : "Chi tiết"}
                        </button>
                      </td>
                    </tr>
                    {expandedSector === sectorName && (
                      <tr>
                        <td colSpan="7" className="px-0 py-0">
                          <div className="bg-slate-50/50">
                            <table className="w-full text-sm">
                              <thead className="bg-slate-100 border-y border-slate-200">
                                <tr>
                                  <th className="px-4 py-2.5 text-left font-semibold text-slate-600 text-xs">Mã hồ sơ</th>
                                  <th className="px-4 py-2.5 text-left font-semibold text-slate-600 text-xs">Tên thủ tục</th>
                                  <th className="px-4 py-2.5 text-left font-semibold text-slate-600 text-xs">Cơ quan</th>
                                  <th className="px-4 py-2.5 text-center font-semibold text-slate-600 text-xs">Ngày nộp</th>
                                  <th className="px-4 py-2.5 text-center font-semibold text-slate-600 text-xs">Ngày hẹn trả</th>
                                  <th className="px-4 py-2.5 text-center font-semibold text-slate-600 text-xs">Trạng thái</th>
                                </tr>
                              </thead>
                              <tbody>
                                {sectorduesoon.map((dossier, index) => (
                                  <tr key={dossier.code} className={`border-t border-slate-200 hover:bg-white ${index % 2 === 0 ? "bg-slate-50/50" : "bg-white"}`}>
                                    <td className="px-4 py-3 font-medium text-slate-900 text-xs">{dossier.code}</td>
                                    <td className="px-4 py-3 text-slate-700 text-xs">
                                      <div className="max-w-md">
                                        <p className="line-clamp-2" title={dossier.procedureName}>
                                          {dossier.procedureName}
                                        </p>
                                        {dossier.description && <p className="text-xs text-slate-500 mt-1">{dossier.description}</p>}
                                      </div>
                                    </td>
                                    <td className="px-4 py-3 text-slate-600 text-xs">{dossier.agencyName}</td>
                                    <td className="px-4 py-3 text-center text-slate-700 text-xs">{new Date(dossier.appliedDate).toLocaleDateString("vi-VN")}</td>
                                    <td className="px-4 py-3 text-center text-slate-700 text-xs">{new Date(dossier.appointmentDate).toLocaleDateString("vi-VN")}</td>
                                    <td className="px-4 py-3 text-center">
                                      {dossier.dossierTaskStatus ? (
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-700">{dossier.dossierTaskStatus || "Chờ tiếp nhận"}</span>
                                      ) : (
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-700">---</span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })
            ) : (
              <tr>
                <td className="px-4 font-medium text-slate-900">
                  <div className="flex items-center gap-2">nodata</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DueSoon;
