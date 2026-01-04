
import React, { useState } from 'react';
import { 
  Users, 
  Plus, 
  Trash2, 
  ShieldCheck, 
  Mail, 
  User, 
  Settings, 
  Lock, 
  CheckCircle2, 
  X,
  ChevronRight,
  ShieldAlert,
  Search,
  // Added Edit to resolve "Cannot find name 'Edit'" error on line 134
  Edit
} from 'lucide-react';

interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'Super Admin' | 'Editor' | 'Analyst';
  status: 'Active' | 'Pending';
  lastActive: string;
}

const CmsSettings: React.FC = () => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [admins, setAdmins] = useState<AdminUser[]>([
    { id: 'a1', name: 'James Sterling', email: 'j.sterling@coreindex.ai', role: 'Super Admin', status: 'Active', lastActive: 'Now' },
    { id: 'a2', name: 'Elena Rossi', email: 'e.rossi@coreindex.ai', role: 'Editor', status: 'Active', lastActive: '2h ago' },
    { id: 'a3', name: 'Karthik Raja', email: 'k.raja@coreindex.ai', role: 'Analyst', status: 'Active', lastActive: '1d ago' },
  ]);

  const [newAdmin, setNewAdmin] = useState({
    name: '',
    email: '',
    role: 'Analyst' as const
  });

  const handleAddAdmin = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: AdminUser = {
      id: `a${Date.now()}`,
      name: newAdmin.name,
      email: newAdmin.email,
      role: newAdmin.role,
      status: 'Pending',
      lastActive: 'Never'
    };
    setAdmins([...admins, newUser]);
    setNewAdmin({ name: '', email: '', role: 'Analyst' });
    setShowAddModal(false);
  };

  const removeAdmin = (id: string) => {
    if (id === 'a1') return; // Protect main super admin
    setAdmins(admins.filter(a => a.id !== id));
  };

  return (
    <div className="p-8 max-w-[1000px] mx-auto w-full animate-in fade-in duration-500">
      <div className="mb-12">
        <h2 className="text-[28px] font-black text-slate-900 tracking-tight">System Settings</h2>
        <p className="text-slate-500 font-medium">Control global parameters and internal team access.</p>
      </div>

      <div className="grid gap-10">
        {/* Admin Management Section */}
        <section className="bg-white border border-slate-200 rounded-[32px] overflow-hidden shadow-sm">
          <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-[#0071e3]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[18px] font-black text-slate-900">Admin User Control</h3>
                <p className="text-[12px] text-slate-500 font-bold uppercase tracking-widest">Internal Access List</p>
              </div>
            </div>
            <button 
              onClick={() => setShowAddModal(true)}
              className="px-5 py-2.5 bg-[#1d1d1f] text-white rounded-xl text-[13px] font-black hover:bg-black transition-all flex items-center gap-2 shadow-lg shadow-slate-900/10"
            >
              <Plus className="w-4 h-4" />
              Add System User
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50">
                  <th className="px-8 py-4">User Identity</th>
                  <th className="px-8 py-4">Permissions</th>
                  <th className="px-8 py-4">Status</th>
                  <th className="px-8 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-black text-slate-600 border border-slate-200">
                          {admin.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-[14px] font-black text-slate-900">{admin.name}</div>
                          <div className="text-[12px] font-medium text-slate-400">{admin.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`px-3 py-1 rounded-lg text-[11px] font-black uppercase tracking-wider ${
                        admin.role === 'Super Admin' ? 'bg-purple-50 text-purple-600' :
                        admin.role === 'Editor' ? 'bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {admin.role}
                      </span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className={`text-[13px] font-bold ${admin.status === 'Active' ? 'text-green-600' : 'text-amber-500'}`}>
                          {admin.status}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Last: {admin.lastActive}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-[#0071e3] transition-all">
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => removeAdmin(admin.id)}
                          disabled={admin.id === 'a1'}
                          className={`p-2 hover:bg-red-50 rounded-lg transition-all ${admin.id === 'a1' ? 'text-slate-200 cursor-not-allowed' : 'text-slate-400 hover:text-red-500'}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Global Security Settings Section */}
        <section className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-[18px] font-black text-slate-900">Security Parameters</h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all cursor-pointer">
                <div>
                  <div className="text-[14px] font-black text-slate-900">Force 2FA</div>
                  <p className="text-[11px] text-slate-500 font-medium">Require multi-factor for all admins</p>
                </div>
                <div className="w-10 h-6 bg-green-500 rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all cursor-pointer">
                <div>
                  <div className="text-[14px] font-black text-slate-900">Audit Logging</div>
                  <p className="text-[11px] text-slate-500 font-medium">Track every system modification</p>
                </div>
                <div className="w-10 h-6 bg-green-500 rounded-full relative">
                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>

            <div className="bg-[#1d1d1f] text-white rounded-3xl p-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 opacity-10 blur-[40px] rounded-full group-hover:scale-150 transition-transform duration-700"></div>
              <div className="relative z-10">
                <ShieldAlert className="w-8 h-8 text-amber-500 mb-4" />
                <h4 className="text-[16px] font-black mb-2">Emergency System Lockdown</h4>
                <p className="text-[12px] text-slate-400 font-medium leading-relaxed mb-6">Immediately revoke all non-super-admin access and freeze directory updates.</p>
                <button className="w-full py-3 bg-red-600 text-white rounded-xl text-[12px] font-black hover:bg-red-700 transition-all">
                  Initiate Protocol
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Add Admin Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setShowAddModal(false)} />
          <div className="relative w-full max-w-[440px] bg-white rounded-[40px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-[20px] font-black text-slate-900">Add New Admin User</h3>
              <button onClick={() => setShowAddModal(false)} className="p-2 hover:bg-slate-50 rounded-full">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            <form onSubmit={handleAddAdmin} className="p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Full Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    required
                    type="text"
                    className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                    placeholder="e.g. Sarah Connor"
                    value={newAdmin.name}
                    onChange={e => setNewAdmin({...newAdmin, name: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Internal Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    required
                    type="email"
                    className="w-full pl-11 pr-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all"
                    placeholder="name@coreindex.ai"
                    value={newAdmin.email}
                    onChange={e => setNewAdmin({...newAdmin, email: e.target.value})}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">System Role</label>
                <select 
                  className="w-full px-5 py-3.5 bg-slate-50 border border-transparent focus:border-[#0071e3] focus:bg-white rounded-xl text-[14px] font-bold outline-none transition-all appearance-none"
                  value={newAdmin.role}
                  onChange={e => setNewAdmin({...newAdmin, role: e.target.value as any})}
                >
                  <option value="Analyst">Analyst (View & Verify)</option>
                  <option value="Editor">Editor (Full Content Control)</option>
                  <option value="Super Admin">Super Admin (System Control)</option>
                </select>
              </div>
              <div className="pt-4">
                <button className="w-full py-4 bg-[#1d1d1f] text-white rounded-2xl font-black text-[15px] shadow-xl hover:bg-black transition-all flex items-center justify-center gap-2">
                  Send Access Invitation
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CmsSettings;
