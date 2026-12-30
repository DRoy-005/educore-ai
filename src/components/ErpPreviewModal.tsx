'use client';

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import {
  MODULES,
  ModuleId,
  ROLE_PORTAL_DETAILS,
} from '@/data/landingData';

interface ErpPreviewModalProps {
  initialModule: ModuleId;
  onClose: () => void;
}

function computeHaversineMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export const ErpPreviewModal: React.FC<ErpPreviewModalProps> = ({
  initialModule,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<ModuleId>(initialModule);
  const [radiusMeters, setRadiusMeters] = useState<number>(250);
  const [simulatedOffset, setSimulatedOffset] = useState<number>(0.001);
  const [activeRole, setActiveRole] = useState<string>('Dean');
  const [activeChild, setActiveChild] = useState<'aarav' | 'diya'>('aarav');
  const [aiQuery, setAiQuery] = useState<string>(
    'Students below 75% attendance with overdue term fees'
  );

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const campusLat = 12.9716;
  const campusLon = 77.5946;
  const distanceMeters = computeHaversineMeters(
    campusLat,
    campusLon,
    campusLat + simulatedOffset,
    campusLon + simulatedOffset * 0.8
  );
  const withinGeofence = distanceMeters <= radiusMeters;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#141016]/65 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="erp-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl rounded-xl bg-[#FAF8F5] dark:bg-[#1C1720] border border-[#E4DDD2] dark:border-[#372D3C] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-white dark:bg-[#221C26] border-b border-[#E4DDD2] dark:border-[#372D3C]">
          <div>
            <p className="text-xs font-medium text-[#6B6170] dark:text-[#AC9FB0]">
              Oakridge College · Live Interactive Console Preview
            </p>
            <h2
              id="erp-modal-title"
              className="text-xl font-bold tracking-tight text-[#1C1720] dark:text-[#F5F0E8]"
            >
              EduCore AI Workspace
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ERP console preview"
            className="w-9 h-9 rounded-md flex items-center justify-center border border-[#D6CEC2] dark:border-[#4A3E50] text-[#504656] dark:text-[#AC9FB0] hover:bg-[#F3EBF2] dark:hover:bg-[#2E2231] cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Module Navigation Tabs */}
        <div className="flex items-center gap-1.5 px-6 py-3 overflow-x-auto bg-[#F2ECE3] dark:bg-[#141016] border-b border-[#E4DDD2] dark:border-[#372D3C]">
          {MODULES.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveTab(m.id)}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === m.id
                  ? 'bg-[#5B2A55] dark:bg-[#7A3B71] text-[#FAF8F5]'
                  : 'text-[#504656] dark:text-[#AC9FB0] hover:bg-white dark:hover:bg-[#221C26]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Console Content Body */}
        <div className="p-6 sm:p-8 max-h-[72vh] overflow-y-auto space-y-6">
          {activeTab === 'attendance' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1720] dark:text-[#F5F0E8]">
                  <MapPin className="w-4 h-4 text-[#5B2A55] dark:text-[#D8BC7A]" />
                  <span>Geofence Radius Simulator</span>
                </div>
                <div className="space-y-3">
                  <label className="block text-xs text-[#504656] dark:text-[#AC9FB0]">
                    Campus Radius:{' '}
                    <span className="font-mono font-semibold tabular-nums text-[#1C1720] dark:text-[#F5F0E8]">
                      {radiusMeters}m
                    </span>
                    <input
                      type="range"
                      min={25}
                      max={1500}
                      step={25}
                      value={radiusMeters}
                      onChange={(e) => setRadiusMeters(Number(e.target.value))}
                      className="mt-2 w-full accent-[#5B2A55] dark:accent-[#D8BC7A]"
                    />
                  </label>
                  <label className="block text-xs text-[#504656] dark:text-[#AC9FB0]">
                    Simulated Device Distance:{' '}
                    <span className="font-mono font-semibold tabular-nums text-[#1C1720] dark:text-[#F5F0E8]">
                      {distanceMeters}m from center
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={0.01}
                      step={0.0005}
                      value={simulatedOffset}
                      onChange={(e) => setSimulatedOffset(Number(e.target.value))}
                      className="mt-2 w-full accent-[#7C6024] dark:accent-[#E2B4DC]"
                    />
                  </label>
                </div>
              </div>

              <div className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#504656] dark:text-[#AC9FB0]">
                    Haversine Check Result
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    {withinGeofence ? (
                      <CheckCircle2 className="w-6 h-6 text-[#7C6024] dark:text-[#D8BC7A] shrink-0" />
                    ) : (
                      <XCircle className="w-6 h-6 text-[#5B2A55] dark:text-[#E2B4DC] shrink-0" />
                    )}
                    <div>
                      <p className="text-base font-semibold text-[#1C1720] dark:text-[#F5F0E8]">
                        {withinGeofence
                          ? 'Check-in Verified Inside Campus'
                          : 'Check-in Blocked Outside Boundary'}
                      </p>
                      <p className="font-mono text-xs tabular-nums text-[#504656] dark:text-[#AC9FB0]">
                        Computed {distanceMeters}m vs allowed {radiusMeters}m
                      </p>
                    </div>
                  </div>
                </div>
                <p className="mt-4 pt-3 border-t border-[#EFE9E0] dark:border-[#372D3C] font-mono text-[11px] text-[#6B6170] dark:text-[#AC9FB0]">
                  Anchor: {campusLat.toFixed(4)}° N, {campusLon.toFixed(4)}° E
                </p>
              </div>
            </div>
          )}

          {activeTab === 'fee-billing' && (
            <div className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] overflow-hidden">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F2EC] dark:bg-[#2A222E] text-xs text-[#504656] dark:text-[#AC9FB0]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Student</th>
                    <th className="px-4 py-3 font-semibold">Fee Head</th>
                    <th className="px-4 py-3 font-semibold text-right">Amount</th>
                    <th className="px-4 py-3 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE9E0] dark:divide-[#372D3C]">
                  <tr>
                    <td className="px-4 py-3 font-medium">Aarav Sharma</td>
                    <td className="px-4 py-3 text-[#504656] dark:text-[#B9AEB9]">
                      Engineering Semester IV
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">
                      ₹2,85,000
                    </td>
                    <td className="px-4 py-3 text-right text-xs font-semibold text-[#7C6024] dark:text-[#D8BC7A]">
                      Paid · #EC-418
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Riya Nair</td>
                    <td className="px-4 py-3 text-[#504656] dark:text-[#B9AEB9]">
                      Term II Tuition
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">
                      ₹24,500
                    </td>
                    <td className="px-4 py-3 text-right text-xs font-semibold text-[#5B2A55] dark:text-[#E2B4DC]">
                      Overdue · 9 days
                    </td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-medium">Diya Sharma</td>
                    <td className="px-4 py-3 text-[#504656] dark:text-[#B9AEB9]">
                      Senior Secondary Term II
                    </td>
                    <td className="px-4 py-3 text-right font-mono tabular-nums">
                      ₹1,35,850
                    </td>
                    <td className="px-4 py-3 text-right text-xs font-semibold text-[#7C6024] dark:text-[#D8BC7A]">
                      Reconciled
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'exam-results' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  subject: 'Applied Physics',
                  score: '94 / 100',
                  grade: 'A+',
                  cohort: '84.2% avg',
                },
                {
                  subject: 'Calculus II',
                  score: '88 / 100',
                  grade: 'A',
                  cohort: '81.6% avg',
                },
                {
                  subject: 'Computer Science',
                  score: '96 / 100',
                  grade: 'A+',
                  cohort: '88.9% avg',
                },
              ].map((row) => (
                <div
                  key={row.subject}
                  className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-5 space-y-2"
                >
                  <p className="text-sm font-semibold text-[#1C1720] dark:text-[#F5F0E8]">
                    {row.subject}
                  </p>
                  <p className="font-mono text-2xl font-bold tabular-nums text-[#5B2A55] dark:text-[#E2B4DC]">
                    {row.grade}
                  </p>
                  <p className="font-mono text-xs tabular-nums text-[#504656] dark:text-[#AC9FB0]">
                    {row.score} · {row.cohort}
                  </p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'role-portals' && (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {Object.keys(ROLE_PORTAL_DETAILS).map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setActiveRole(role)}
                    className={`px-4 py-2 rounded-md text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                      activeRole === role
                        ? 'bg-[#5B2A55] dark:bg-[#7A3B71] text-[#FAF8F5]'
                        : 'bg-white dark:bg-[#221C26] text-[#504656] dark:text-[#AC9FB0] border border-[#E4DDD2] dark:border-[#372D3C]'
                    }`}
                  >
                    {role} Portal
                  </button>
                ))}
              </div>
              <div className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-5 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1C1720] dark:text-[#F5F0E8]">
                  <ShieldCheck className="w-4 h-4 text-[#7C6024] dark:text-[#D8BC7A]" />
                  <span>{activeRole} Access Boundary</span>
                </div>
                <p className="text-sm text-[#504656] dark:text-[#D4C9D6]">
                  {ROLE_PORTAL_DETAILS[activeRole].scope}
                </p>
                <p className="text-xs text-[#6B6170] dark:text-[#AC9FB0]">
                  {ROLE_PORTAL_DETAILS[activeRole].capabilities}
                </p>
              </div>
            </div>
          )}

          {activeTab === 'parent-portal' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveChild('aarav')}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeChild === 'aarav'
                      ? 'bg-[#5B2A55] dark:bg-[#7A3B71] text-[#FAF8F5]'
                      : 'bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C]'
                  }`}
                >
                  Aarav Sharma (Grade 12)
                </button>
                <button
                  type="button"
                  onClick={() => setActiveChild('diya')}
                  className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeChild === 'diya'
                      ? 'bg-[#5B2A55] dark:bg-[#7A3B71] text-[#FAF8F5]'
                      : 'bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C]'
                  }`}
                >
                  Diya Sharma (Grade 8)
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-4">
                  <p className="text-xs text-[#504656] dark:text-[#AC9FB0]">
                    Attendance
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold tabular-nums">
                    {activeChild === 'aarav' ? '92.4%' : '95.0%'}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-4">
                  <p className="text-xs text-[#504656] dark:text-[#AC9FB0]">
                    Cumulative GPA
                  </p>
                  <p className="mt-1 font-mono text-xl font-bold tabular-nums">
                    {activeChild === 'aarav' ? '9.2' : '9.5'}
                  </p>
                </div>
                <div className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-4">
                  <p className="text-xs text-[#504656] dark:text-[#AC9FB0]">
                    Fee Balance
                  </p>
                  <p
                    className={`mt-1 font-mono text-xl font-bold tabular-nums ${
                      activeChild === 'aarav'
                        ? 'text-[#7C6024] dark:text-[#D8BC7A]'
                        : 'text-[#5B2A55] dark:text-[#E2B4DC]'
                    }`}
                  >
                    {activeChild === 'aarav' ? '₹0 Paid' : '₹3,200 Due'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai-insights' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 rounded-lg bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] px-4 py-2.5">
                <Search className="w-4 h-4 text-[#6B6170] shrink-0" />
                <input
                  type="text"
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  aria-label="Query campus data"
                  className="w-full bg-transparent text-sm text-[#1C1720] dark:text-[#F5F0E8] focus:outline-none"
                />
              </div>
              <div className="rounded-xl bg-white dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-5 space-y-2">
                <p className="text-xs font-semibold text-[#7C6024] dark:text-[#D8BC7A]">
                  Live Operational Match · 3 Students Flagged
                </p>
                <p className="text-sm text-[#504656] dark:text-[#D4C9D6]">
                  Riya Nair (68.4% attendance · ₹24,500 overdue), Kabir Patel
                  (71.0% · ₹12,000 overdue), and Meera Rao (73.5% · ₹10,000
                  overdue) meet your current threshold.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
