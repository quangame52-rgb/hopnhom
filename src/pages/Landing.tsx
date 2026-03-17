import { motion } from 'motion/react';
import { Calendar, Clock, CheckCircle, ArrowRight, Globe, LayoutTemplate, Rocket, CreditCard, Database, Send, Coffee, Beer } from 'lucide-react';
import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { Link } from 'react-router-dom';

export default function Landing() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', numberOfPeople: 1 });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'registrations'), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        numberOfPeople: Number(formData.numberOfPeople),
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setIsSubmitted(true);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Có lỗi xảy ra, vui lòng thử lại sau.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <LayoutTemplate className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">WebMastery</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/admin" className="text-slate-600 hover:text-blue-600 font-medium text-sm transition-colors hidden sm:block">
              Quản trị viên
            </Link>
            <a href="#register" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full font-medium transition-colors text-sm">
              Đăng ký ngay
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium text-sm mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Sự kiện Offline & Online
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6">
              Làm chủ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Landing Page</span> & Tên miền trong 1 buổi
            </h1>
            <p className="text-lg text-slate-600 mb-8 max-w-xl leading-relaxed">
              Tham gia buổi họp nhóm đặc biệt để học cách tự tay thiết kế Landing Page giới thiệu sản phẩm, mua tên miền và xuất bản trang web của bạn lên Internet.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex items-center gap-3 text-slate-700 bg-white px-4 py-3 rounded-xl shadow-sm border border-slate-100">
                <Calendar className="w-5 h-5 text-blue-600" />
                <div className="text-sm">
                  <p className="font-semibold">Thứ Bảy, 28/03/2026</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-700 bg-white px-4 py-3 rounded-xl shadow-sm border border-slate-100">
                <Clock className="w-5 h-5 text-blue-600" />
                <div className="text-sm">
                  <p className="font-semibold">09:00 - 11:30 Sáng</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#register" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2 hover:gap-3">
                Giữ chỗ của tôi <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-3xl transform rotate-3 scale-105 -z-10"></div>
            <img 
              src="https://drive.google.com/thumbnail?id=17FDlNPVy4a90cmfP_EqwsXP1JeNHOfvZ&sz=w1000" 
              alt="Team working on laptops" 
              className="rounded-3xl shadow-2xl border border-white/50 object-cover aspect-[4/3]"
              referrerPolicy="no-referrer"
            />
            
            {/* Floating badge */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium">Hoàn toàn</p>
                <p className="font-bold text-slate-900">Miễn phí tham gia</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Event Schedule */}
      <section className="py-20 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Lịch trình sự kiện</h2>
            <p className="text-slate-600 text-lg">Buổi họp nhóm được chia làm 2 phần chính, kết hợp giữa học tập, thực hành và giao lưu kết nối.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-100 rounded-bl-full -z-10 opacity-50"></div>
              <div className="w-14 h-14 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center mb-6">
                <Coffee className="w-7 h-7" />
              </div>
              <div className="inline-block px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-medium mb-4">09:00 - 11:30</div>
              <h3 className="text-2xl font-bold mb-3">Phần 1: Tiếp đón & Hướng dẫn</h3>
              <p className="text-slate-600 leading-relaxed">
                Tiếp đón thành viên, thưởng thức cafe sáng và thảo luận. Sau đó, chúng ta sẽ đi vào phần hướng dẫn chi tiết các kỹ năng tạo Landing Page, tên miền và tự động hóa.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-slate-50 rounded-3xl p-8 border border-slate-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-100 rounded-bl-full -z-10 opacity-50"></div>
              <div className="w-14 h-14 bg-yellow-100 text-yellow-600 rounded-2xl flex items-center justify-center mb-6">
                <Beer className="w-7 h-7" />
              </div>
              <div className="inline-block px-3 py-1 bg-white border border-slate-200 text-slate-600 rounded-full text-sm font-medium mb-4">11:30 - Kết thúc</div>
              <h3 className="text-2xl font-bold mb-3">Phần 2: Thư giãn & Giải trí</h3>
              <p className="text-slate-600 leading-relaxed">
                Sau những giờ học tập căng thẳng, cả nhóm sẽ cùng nhau thư giãn, giải trí và giao lưu kết nối mạng lưới (networking) bằng những ly "nước lúa mạch" mát lạnh.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What you will learn */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold mb-4">Nội dung chính của buổi họp</h2>
            <p className="text-slate-600 text-lg">Chúng tôi sẽ hướng dẫn bạn từng bước một, từ con số 0 cho đến khi bạn có một trang web hoàn chỉnh chạy trên tên miền riêng.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <LayoutTemplate className="w-8 h-8 text-blue-600" />,
                title: "Thiết kế Landing Page",
                desc: "Hướng dẫn sử dụng các công cụ kéo thả để tạo một trang giới thiệu sản phẩm chuyên nghiệp, tối ưu tỷ lệ chuyển đổi mà không cần biết code."
              },
              {
                icon: <Globe className="w-8 h-8 text-indigo-600" />,
                title: "Mua & Cài đặt Tên miền",
                desc: "Cách chọn tên miền đẹp, hướng dẫn mua tên miền từ các nhà cung cấp uy tín và cấu hình DNS cơ bản."
              },
              {
                icon: <Rocket className="w-8 h-8 text-orange-500" />,
                title: "Xuất bản Website",
                desc: "Kết nối Landing Page của bạn với tên miền vừa mua và đưa trang web của bạn chính thức hoạt động trên Internet."
              },
              {
                icon: <CreditCard className="w-8 h-8 text-emerald-500" />,
                title: "Tích hợp Thanh toán",
                desc: "Hướng dẫn đăng ký và thiết lập nhận thông tin thanh toán trực tiếp từ website của bạn một cách an toàn và tiện lợi."
              },
              {
                icon: <Database className="w-8 h-8 text-teal-600" />,
                title: "Lưu trữ Google Sheets",
                desc: "Tự động hóa việc lưu trữ dữ liệu khách hàng đăng ký, mua hàng thẳng về Google Sheets để dễ dàng quản lý."
              },
              {
                icon: <Send className="w-8 h-8 text-purple-500" />,
                title: "Tự động hóa Email & Zalo",
                desc: "Thiết lập kịch bản tự động gửi email và tin nhắn Zalo chăm sóc khách hàng ngay khi họ đăng ký mua hàng thành công."
              }
            ].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white rounded-3xl p-8 border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 bg-slate-50 rounded-2xl shadow-sm flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration Section */}
      <section id="register" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[120px]"></div>
          <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-600/20 blur-[120px]"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 md:p-12 shadow-2xl">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Đăng ký tham gia ngay</h2>
              <p className="text-slate-300">Số lượng chỗ ngồi có hạn. Vui lòng điền thông tin để chúng tôi chuẩn bị tốt nhất.</p>
            </div>

            {isSubmitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-400" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Đăng ký thành công!</h3>
                <p className="text-slate-300">Cảm ơn bạn. Chúng tôi sẽ gửi thông tin chi tiết qua email và Zalo của bạn.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 max-w-xl mx-auto">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">Họ và tên</label>
                  <input 
                    type="text" 
                    id="name" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="Nhập họ và tên của bạn"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-2">Số điện thoại (Zalo)</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      placeholder="09xx xxx xxx"
                    />
                  </div>
                  <div>
                    <label htmlFor="numberOfPeople" className="block text-sm font-medium text-slate-300 mb-2">Số người tham gia</label>
                    <input 
                      type="number" 
                      id="numberOfPeople" 
                      required
                      min="1"
                      max="100"
                      value={formData.numberOfPeople}
                      onChange={(e) => setFormData({...formData, numberOfPeople: parseInt(e.target.value) || 1})}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      placeholder="1"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                    placeholder="email@example.com"
                  />
                </div>
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white font-bold py-4 rounded-xl transition-colors mt-4 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Đang xử lý...' : 'Xác nhận đăng ký'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <LayoutTemplate className="w-6 h-6 text-blue-500" />
            <span className="font-bold text-xl text-white tracking-tight">WebMastery</span>
          </div>
          <p className="text-sm">© 2026 WebMastery Group. Hẹn gặp bạn vào ngày 28/03/2026.</p>
        </div>
      </footer>
    </div>
  );
}
