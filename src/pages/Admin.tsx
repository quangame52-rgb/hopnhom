import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth';
import { db, auth, googleProvider } from '../firebase';
import { LayoutTemplate, LogOut, Search, Trash2, CheckCircle, Clock, XCircle } from 'lucide-react';

interface Registration {
  id: string;
  name: string;
  email: string;
  phone: string;
  numberOfPeople: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  createdAt: any;
}

export default function Admin() {
  const [user, setUser] = useState<any>(null);
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;

    const q = query(collection(db, 'registrations'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const regs: Registration[] = [];
      snapshot.forEach((doc) => {
        regs.push({ id: doc.id, ...doc.data() } as Registration);
      });
      setRegistrations(regs);
    }, (error) => {
      console.error("Error fetching registrations:", error);
      if (error.message.includes('permission')) {
        alert("Bạn không có quyền truy cập dữ liệu này. Vui lòng đăng nhập bằng tài khoản Admin.");
      }
    });

    return () => unsubscribe();
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const handleLogout = () => {
    signOut(auth);
  };

  const updateStatus = async (id: string, newStatus: 'pending' | 'confirmed' | 'cancelled') => {
    try {
      await updateDoc(doc(db, 'registrations', id), {
        status: newStatus
      });
    } catch (error) {
      console.error("Error updating status:", error);
      alert("Lỗi khi cập nhật trạng thái.");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa đăng ký này?")) {
      try {
        await deleteDoc(doc(db, 'registrations', id));
      } catch (error) {
        console.error("Error deleting registration:", error);
        alert("Lỗi khi xóa đăng ký.");
      }
    }
  };

  const filteredRegistrations = registrations.filter(reg => 
    reg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    reg.phone.includes(searchTerm)
  );

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-slate-50">Đang tải...</div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border border-slate-100">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <LayoutTemplate className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold mb-2">Quản trị viên</h1>
          <p className="text-slate-500 mb-8">Đăng nhập để quản lý danh sách đăng ký</p>
          <button 
            onClick={handleLogin}
            className="w-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-colors"
          >
            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" className="w-5 h-5" />
            Đăng nhập với Google
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <LayoutTemplate className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Admin Dashboard</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-slate-600 hidden sm:block">{user.email}</div>
            <button 
              onClick={handleLogout}
              className="text-slate-500 hover:text-red-600 transition-colors p-2 rounded-lg hover:bg-red-50"
              title="Đăng xuất"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold">Danh sách đăng ký</h1>
            <p className="text-slate-500">Tổng số: {registrations.length} người</p>
          </div>
          <div className="relative w-full sm:w-auto">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Tìm kiếm tên, email, SĐT..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full sm:w-80 pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm font-medium text-slate-500">
                  <th className="p-4">Họ và tên</th>
                  <th className="p-4">Liên hệ</th>
                  <th className="p-4">Số người</th>
                  <th className="p-4">Ngày đăng ký</th>
                  <th className="p-4">Trạng thái</th>
                  <th className="p-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRegistrations.map((reg) => (
                  <tr key={reg.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4">
                      <div className="font-medium text-slate-900">{reg.name}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-sm text-slate-900">{reg.phone}</div>
                      <div className="text-sm text-slate-500">{reg.email}</div>
                    </td>
                    <td className="p-4">
                      <div className="inline-flex items-center justify-center bg-blue-50 text-blue-700 font-semibold rounded-lg px-3 py-1 text-sm">
                        {reg.numberOfPeople || 1}
                      </div>
                    </td>
                    <td className="p-4 text-sm text-slate-500">
                      {reg.createdAt?.toDate ? new Date(reg.createdAt.toDate()).toLocaleString('vi-VN') : 'Đang xử lý...'}
                    </td>
                    <td className="p-4">
                      <select 
                        value={reg.status}
                        onChange={(e) => updateStatus(reg.id, e.target.value as any)}
                        className={`text-sm font-medium px-3 py-1 rounded-full border-0 cursor-pointer focus:ring-2 focus:ring-blue-500 ${
                          reg.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                          reg.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                          'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        <option value="pending">Chờ xử lý</option>
                        <option value="confirmed">Đã xác nhận</option>
                        <option value="cancelled">Đã hủy</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={() => handleDelete(reg.id)}
                        className="text-slate-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredRegistrations.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-500">
                      Không tìm thấy kết quả nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
