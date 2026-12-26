export const modules = [
  { key: 'candidates', name: 'Candidates', table: 'candidates', singular: 'candidate', description: 'Every candidate, every step of the journey.' },
  { key: 'agencies', name: 'Agencies', table: 'agencies', singular: 'agency', description: 'Manage the organizations you work with.' },
  { key: 'brokers', name: 'Brokers', table: 'brokers', singular: 'broker', description: 'Keep your referral network connected.' },
  { key: 'training', name: 'Training batches', table: 'training_batches', singular: 'batch', description: 'Organize Arabic training and teacher assignments.' },
  { key: 'teachers', name: 'Teachers', table: 'profiles', singular: 'teacher', description: 'Your Arabic teaching team and assignments.' },
  { key: 'attendance', name: 'Attendance', table: 'attendance', singular: 'attendance record', description: 'A clear view of daily participation.' },
  { key: 'progress', name: 'Learning progress', table: 'training_records', singular: 'progress record', description: 'Track Arabic learning, memorization and assessment.' },
  { key: 'recording', name: 'Video recording', table: 'recording_sessions', singular: 'recording session', description: 'From a scheduled session to a quality-approved introduction.' },
  { key: 'videos', name: 'Video library', table: 'candidate_videos', singular: 'video', description: 'Private, versioned introduction videos.' },
  { key: 'delivery', name: 'Video delivery', table: 'video_deliveries', singular: 'delivery', description: 'Record the videos you actually send to referring organizations.' },
  { key: 'returns', name: 'Candidate returns', table: 'candidate_returns', singular: 'return', description: 'Verify each handover to the original referring organization.' },
  { key: 'staff', name: 'Staff management', table: 'profiles', singular: 'staff member', description: 'Your team, departments and access permissions.' },
  { key: 'reports', name: 'Reports', table: 'candidates', singular: 'report', description: 'Turn your center’s records into useful operational insights.' },
  { key: 'activity', name: 'Activity logs', table: 'activity_logs', singular: 'activity', description: 'A transparent history of changes across your center.' },
  { key: 'settings', name: 'Settings', table: 'center_settings', singular: 'setting', description: 'Manage your center information and preferences.' },
] as const;
export type ModuleKey = typeof modules[number]['key'];
export type DataValue = string | number | boolean | null | DataValue[] | { [key: string]: DataValue | undefined };
export type DataRow = Record<string, DataValue | undefined>;
export function text(row: DataRow, key: string): string { const value = row[key]; return value == null ? '—' : String(value); }
export const roles = ['director','registration_officer','training_officer','teacher','recording_officer','recorder','agency_coordinator','operations_officer'] as const;
export const roleLabel = (role: string) => role.split('_').map(s => s.charAt(0).toUpperCase()+s.slice(1)).join(' ');
export function missingInformation(c: DataRow, documents: number) { return [!String(c['full_name'] ?? '').trim() && 'Full name', !c['identity_number'] && 'Identity number', !c['labor_id'] && 'Labor ID', documents === 0 && 'Scanned identity document', !c['consent'] && 'Recording consent'].filter((v): v is string => Boolean(v)); }
export function canReturn(training: string, confirmed: boolean, receiver: string, date: string) { return training === 'Completed' && confirmed && receiver.trim().length > 0 && date.length > 0; }
export function csv(rows: DataRow[]) { const keys = [...new Set(rows.flatMap(r => Object.keys(r)))]; const safe = (v: unknown) => { const s = v == null ? '' : typeof v === 'object' ? JSON.stringify(v) : String(v); return '"'+(/^[=+@\-\t\r]/.test(s) ? "'"+s : s).replaceAll('"','""')+'"'; }; return '\uFEFF'+[keys.map(safe).join(','),...rows.map(r=>keys.map(k=>safe(r[k])).join(','))].join('\r\n'); }
export function downloadCsv(rows: DataRow[], name: string) { const url=URL.createObjectURL(new Blob([csv(rows)],{type:'text/csv;charset=utf-8'})); const a=document.createElement('a'); a.href=url;a.download=name+'.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000); }
