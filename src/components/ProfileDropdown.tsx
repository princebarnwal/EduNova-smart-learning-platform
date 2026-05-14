import { useState, useRef, useEffect } from 'react';
import { User, BookOpen, Settings, LogOut, ChevronDown, X, Save, Mail, Phone as PhoneIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export function ProfileDropdown() {
  const { user, profile, enrollments, signOut, updateProfile } = useAuth();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editForm, setEditForm] = useState({ full_name: '', phone: '', bio: '' });
  const [saving, setSaving] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  useEffect(() => {
    if (profile) setEditForm({ full_name: profile.full_name, phone: profile.phone, bio: profile.bio });
  }, [profile]);

  const handleSave = async () => {
    setSaving(true);
    await updateProfile(editForm);
    setSaving(false);
    setEditing(false);
  };

  const initials = (profile?.full_name || user?.email || 'U').slice(0, 2).toUpperCase();

  return (
    <div className="relative" ref={ref}>
      {/* Trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-slate-100 transition-colors"
      >
        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold shadow-md shadow-blue-200">
          {initials}
        </div>
        <ChevronDown className={`w-3.5 h-3.5 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {/* Dropdown */}
      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl shadow-slate-200 border border-slate-100 overflow-hidden z-50 animate-fade-in-up">
          {/* Profile header */}
          <div className="gradient-primary px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg border-2 border-white/30">
                {initials}
              </div>
              <div className="min-w-0">
                <div className="text-white font-semibold truncate">{profile?.full_name || 'Student'}</div>
                <div className="text-blue-100 text-xs truncate flex items-center gap-1">
                  <Mail className="w-3 h-3" />
                  {user?.email}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 max-h-[60vh] overflow-y-auto">
            {/* Edit mode */}
            {editing ? (
              <div className="space-y-3 mb-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Full Name</label>
                  <input
                    value={editForm.full_name}
                    onChange={(e) => setEditForm({ ...editForm, full_name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Phone</label>
                  <input
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-slate-500 mb-1 block">Bio</label>
                  <textarea
                    value={editForm.bio}
                    onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 resize-none"
                  />
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 text-sm font-semibold text-white gradient-primary rounded-lg disabled:opacity-50"
                  >
                    <Save className="w-3.5 h-3.5" />
                    {saving ? 'Saving...' : 'Save'}
                  </button>
                  <button
                    onClick={() => setEditing(false)}
                    className="px-4 py-2 text-sm font-medium text-slate-500 bg-slate-100 rounded-lg hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <>
                {/* User info */}
                <div className="space-y-2 mb-4">
                  {profile?.phone && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <PhoneIcon className="w-4 h-4 text-slate-400" />
                      {profile.phone}
                    </div>
                  )}
                  {profile?.bio && (
                    <p className="text-sm text-slate-500 leading-relaxed">{profile.bio}</p>
                  )}
                </div>

                {/* Enrolled courses */}
                <div className="mb-4">
                  <h4 className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    Enrolled Courses ({enrollments.length})
                  </h4>
                  {enrollments.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No courses enrolled yet</p>
                  ) : (
                    <div className="space-y-1.5 max-h-32 overflow-y-auto">
                      {enrollments.map((en) => (
                        <div key={en.id} className="flex items-center justify-between px-3 py-2 bg-slate-50 rounded-lg">
                          <span className="text-sm text-slate-700 truncate">{en.course_name}</span>
                          <span className="text-xs font-semibold text-primary-600 ml-2">{en.progress}%</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}

            {/* Actions */}
            <div className="border-t border-slate-100 pt-3 space-y-1">
              {!editing && (
                <button
                  onClick={() => setEditing(true)}
                  className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-blue-50 hover:text-primary-600 rounded-lg transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Edit Profile
                </button>
              )}
              <button
                onClick={() => { signOut(); setOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
