import React, { useState } from 'react'
import photo from "../../assets/img5.jpg" 

const Home = () => {
    // هوك للتحكم في فتح وقفل الفورم
    const [isFormOpen, setIsFormOpen] = useState(false);

    return (
        <section className="relative h-[calc(100vh-80px)] w-full flex items-center overflow-hidden bg-slate-900">
            
            {/* 1. الخلفية الاحترافية مع تأثيرات الإضاءة */}
            <div className="absolute inset-0 z-0">
                <img 
                    src={photo} 
                    alt="Construction site" 
                    className="w-full h-full object-cover opacity-70 scale-105"
                />
                {/* تدرجات لونية سينمائية عشان النص يظهر بوضوح */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-l from-slate-900/80 via-transparent to-transparent"></div>
            </div>

            {/* 2. العناصر الجانبية (لمسة الديزاين الأول) */}
            <div className="absolute left-10 bottom-20 hidden lg:flex flex-col items-center gap-8 z-20">
                <p className="rotate-90 text-yellow-500 font-bold tracking-[0.5em] text-xs uppercase whitespace-nowrap">
                    ESTABLISHED 2010
                </p>
                <div className="w-[1px] h-20 bg-yellow-500/50"></div>
            </div>

            {/* 3. المحتوى الرئيسي */}
            <div className="relative z-10 container mx-auto px-6 md:px-20">
                <div className="flex flex-col items-end text-right">
                    
                    {/* نص صغير فوق العنوان */}
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-yellow-500 font-bold text-sm tracking-widest uppercase">الريادة في الإنشاءات</span>
                        <div className="w-12 h-[2px] bg-yellow-500"></div>
                    </div>

                    {/* العنوان الرئيسي بستايل الـ Stroke (الديزاين الأول) */}
                    <h1 className="text-white text-6xl md:text-8xl font-black mb-8 leading-[1.1]">
                        نبني <span className="text-transparent" style={{ WebkitTextStroke: '1px white' }}>بثقة</span> <br /> 
                        <span className="text-yellow-500">نشيّد برؤية</span>
                    </h1>

                    <p className="text-gray-200 text-lg md:text-xl mb-12 max-w-xl leading-relaxed border-r-4 border-yellow-500 pr-6">
                        شركة الطنباري للمقاولات العامة والتوريدات، خبرة تمتد لسنوات في تشييد كبرى المشاريع العمرانية بلمسة عصرية ودقة متناهية.
                    </p>

                    {/* أزرار الأكشن */}
                    <div className="flex flex-wrap gap-6 justify-end">
                        <button 
                            onClick={() => setIsFormOpen(true)}
                            className="group relative px-10 py-5 bg-yellow-500 text-black font-black uppercase tracking-wider overflow-hidden transition-all shadow-2xl"
                        >
                            <span className="relative z-10">تواصل معنا الآن</span>
                            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </button>
                        
                        <button className="px-10 py-5 border border-white/30 text-white font-bold hover:bg-white/10 backdrop-blur-sm transition-all">
                            استعراض المشاريع
                        </button>
                    </div>
                </div>
            </div>

            {/* 4. كلمة BUILD العملاقة في الخلفية (الديزاين الأول) */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden xl:block opacity-10 pointer-events-none">
                <h2 className="text-[200px] font-black text-white leading-none">BUILD</h2>
            </div>

            {/* 5. نافذة الفورم (Modal) مربوطة بـ Formspree */}
            {isFormOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-sm">
                    <div className="bg-white w-full max-w-md p-8 rounded-sm relative text-right shadow-2xl animate-in fade-in zoom-in duration-300">
                        {/* زرار الإغلاق */}
                        <button 
                            onClick={() => setIsFormOpen(false)}
                            className="absolute top-4 left-4 text-slate-400 hover:text-black font-bold text-xl transition-colors"
                        >
                            ✕
                        </button>
                        
                        <h2 className="text-2xl font-black text-slate-900 mb-2">اطلب استشارة مجانية</h2>
                        <p className="text-slate-500 text-sm mb-6">سنتواصل معك في أقرب وقت لتنسيق موعد</p>
                        
                        <form 
                            action="https://formspree.io/f/xojyzeyj"
                            method="POST"
                            className="space-y-4"
                        >
                            <div className="flex flex-col">
                                <label className="text-sm font-bold text-slate-700 mb-1">الاسم بالكامل</label>
                                <input type="text" name="name" required className="w-full px-4 py-3 border border-slate-200 focus:border-yellow-500 outline-none transition-all" placeholder="محمد الطنباري" />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-sm font-bold text-slate-700 mb-1">البريد الإلكتروني</label>
                                <input type="email" name="email" required className="w-full px-4 py-3 border border-slate-200 focus:border-yellow-500 outline-none transition-all" placeholder="name@example.com" />
                            </div>
                            <div className="flex flex-col">
                                <label className="text-sm font-bold text-slate-700 mb-1">تفاصيل المشروع</label>
                                <textarea name="message" rows="3" required className="w-full px-4 py-3 border border-slate-200 focus:border-yellow-500 outline-none transition-all" placeholder="تحدث معنا عن مشروعك..."></textarea>
                            </div>
                            <button type="submit" className="w-full bg-yellow-500 text-black font-black py-4 hover:bg-slate-900 hover:text-white transition-all uppercase tracking-widest shadow-md">
                                إرسال البيانات
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </section>
    )
}

export default Home