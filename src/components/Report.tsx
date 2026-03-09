import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  GraduationCap,
  FlaskConical,
  Landmark,
  Heart,
  Clock,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  MapPin,
} from "lucide-react";

const QuizData = [
  {
    question:
      "في أي سن كان طالب العلم غالباً ما يتم حفظ القرآن الكريم ويبدأ مرحلة الكتاب؟",
    options: ["10 سنوات", "5 سنوات", "15 سنة", "20 سنة"],
    correct: 1,
    explanation:
      "كانت مرحلة الكتاب تبدأ مبكراً جداً في سن الخامسة لترسيخ ملكة الحفظ.",
  },
  {
    question:
      "ما هو النظام الذي ضمن استقلالية التعليم مالياً عن تقلبات السياسة؟",
    options: ["الضرائب", "نظام الوقف", "الجزية", "التبرعات العشوائية"],
    correct: 1,
    explanation:
      "نظام الوقف كان عبارة عن أصول ثابتة (أراضي، عقارات) يخصص ريعها للتعليم.",
  },
  {
    question: "من هو العالم الذي وضع أسس علم الضوء بناءً على المنهج التجريبي؟",
    options: ["الخوارزمي", "ابن سينا", "ابن الهيثم", "البيروني"],
    correct: 2,
    explanation: "ابن الهيثم هو رائد المنهج التجريبي في البصريات.",
  },
];

const Report: React.FC = () => {
  const [quizStep, setQuizStep] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleQuizOption = (index: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    const correct = index === QuizData[quizStep].correct;
    setIsCorrect(correct);
    if (correct) setScore((prev) => prev + 1);

    setTimeout(() => {
      if (quizStep < QuizData.length - 1) {
        setQuizStep((prev) => prev + 1);
        setSelectedOption(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 2500);
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setScore(0);
    setShowResult(false);
    setSelectedOption(null);
    setIsCorrect(null);
  };

  const inventions = [
    {
      title: "الأسطرلاب",
      desc: "أداة فلكية معقدة استخدمت لتحديد الوقت، القبلة، والملاحة البحرية.",
      icon: "🔭",
    },
    {
      title: "الساعة المائية",
      desc: "ابتكرها الجزري، وهي آلات دقيقة تعمل بقوة الماء لقياس الوقت.",
      icon: "⏳",
    },
    {
      title: "الأدوات الجراحية",
      desc: "اخترع الزهراوي أكثر من 200 أداة جراحية لا تزال بعض أشكالها تستخدم اليوم.",
      icon: "✂️",
    },
    {
      title: "القمرة (الكاميرا)",
      desc: "وضع ابن الهيثم أسس التصوير من خلال تجربة الغرفة المظلمة.",
      icon: "📸",
    },
  ];

  const cities = [
    {
      name: "بغداد",
      role: "حاضرة الخلافة وبيت الحكمة",
      desc: "كانت مركز الترجمة والبحث العلمي الأول في العالم.",
    },
    {
      name: "قرطبة",
      role: "جوهرة الأندلس",
      desc: "اشتهرت بمكتبتها الضخمة التي ضمت مئات آلاف المخطوطات.",
    },
    {
      name: "القاهرة",
      role: "جامعة الأزهر ودار العلم",
      desc: "مركز إشعاع فقهي وعلمي وطبي متميز.",
    },
    {
      name: "سمرقند",
      role: "مرصد النجوم",
      desc: "اشتهرت بمراصدها الفلكية المتقدمة وصناعة الورق الفاخر.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f0] text-[#2c2c2c] font-serif selection:bg-[#5A5A40] selection:text-white">
      {/* Hero Section */}
      <header className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-[#5A5A40] text-white">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=2000"
            alt="Old Library"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            نور المعرفة
          </h1>
          <p className="text-xl md:text-2xl font-light italic max-w-2xl mx-auto opacity-90">
            توثيق تاريخي لنظام التعليم والحياة العلمية في العصر الذهبي للإسلام
          </p>
        </motion.div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-20 space-y-24">
        {/* Section 1: Motivations */}
        <section id="motivations" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <Heart className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              أولاً: دوافع المعرفة.. ما وراء السعي
            </h2>
          </div>
          <div className="prose prose-lg leading-relaxed text-right dir-rtl">
            <p>
              لم يكن العلم في العصر الذهبي للإسلام مجرد ترف فكري أو وسيلة
              للوجاهة الاجتماعية، بل كان حركة مدفوعة بمحركات عميقة تداخل فيها
              الإيمان بالواقع.
            </p>
            <ul className="list-disc list-inside space-y-4 pr-4">
              <li>
                <strong>الجانب الإيماني:</strong> انطلق العلماء من رؤية تعتبر
                طلب العلم فريضة وعبادة، حيث كان البحث في أسرار الكون وسيلة
                للتعرف على عظمة الخالق.
              </li>
              <li>
                <strong>نفع البشرية:</strong> ساد مبدأ "خير الناس أنفعهم للناس"،
                فكان الطب والهندسة والزراعة علوماً مقدسة لأنها تخفف آلام البشر
                وتسهل حياتهم.
              </li>
              <li>
                <strong>حل المشكلات الواقعية:</strong> نشأت علوم كالجبر
                والمقابلة لحل معضلات تقسيم المواريث المعقدة، وتطورت علوم الفلك
                لتحديد القبلة ومواقيت الصلاة، وازدهرت علوم الحساب لتنظيم التجارة
                الدولية الواسعة.
              </li>
            </ul>
          </div>
        </section>

        {/* Section 2: Timeline */}
        <section id="timeline" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <GraduationCap className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              ثانياً: المخطط الزمني للرحلة العلمية
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="prose prose-lg leading-relaxed text-right dir-rtl">
              <p>
                كانت صناعة "العالم" تبدأ منذ النعومة، في نظام تعليمي مرن يسمح
                للنوابغ بالقفز فوق السنوات التقليدية.
              </p>
              <div className="space-y-6 mt-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-[#5A5A40]">
                  <h3 className="font-bold text-xl mb-2">
                    مرحلة الكتاب (5 - 10 سنوات)
                  </h3>
                  <p className="text-sm opacity-80">
                    حفظ القرآن الكريم، مبادئ اللغة العربية، والشعر. التركيز على
                    ملكة الحفظ والبيان.
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-[#5A5A40]">
                  <h3 className="font-bold text-xl mb-2">
                    مرحلة الطلب والرحلة (10 - 18 سنة)
                  </h3>
                  <p className="text-sm opacity-80">
                    الانتقال بين الحلقات العلمية في المساجد الكبرى، دراسة الفقه،
                    الحساب، والمنطق. تبدأ هنا "الرحلة في طلب العلم".
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border-r-4 border-[#5A5A40]">
                  <h3 className="font-bold text-xl mb-2">
                    مرحلة الإجازة والنضج (21 سنة وما بعدها)
                  </h3>
                  <p className="text-sm opacity-80">
                    الحصول على "الإجازة" التي تعادل الدكتوراه اليوم، حيث يسمح
                    للأستاذ بالتدريس والتأليف المستقل.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[#5A5A40] text-white p-8 rounded-3xl rotate-2">
              <p className="text-lg italic leading-relaxed">
                "كان النظام يسمح للنوابغ بالوصول لمستوى الأستاذية في سن مبكرة
                جداً؛ فابن سينا مثلاً أتم دراسة الطب والعلوم في الثامنة عشرة من
                عمره."
              </p>
            </div>
          </div>
        </section>

        {/* Section 3: Memorization and Experiment */}
        <section id="methodology" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <FlaskConical className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              ثالثاً: تكامل الحفظ والتجربة
            </h2>
          </div>
          <div className="prose prose-lg leading-relaxed text-right dir-rtl">
            <p>
              لم يكن الحفظ غاية في ذاته، بل كان بمثابة "نظام تشغيل" (Operating
              System) للذهن، يزود الطالب بالقواعد والبيانات الأساسية التي تمكنه
              من التحليل والابتكار.
            </p>
            <div className="grid md:grid-cols-2 gap-6 mt-8">
              <div className="border border-[#5A5A40]/20 p-6 rounded-2xl">
                <h4 className="font-bold mb-3">
                  المنهج التجريبي (ابن الهيثم والرازي)
                </h4>
                <p className="text-sm">
                  وضع <strong>ابن الهيثم</strong> أسس علم الضوء بناءً على
                  التجارب المخبرية، بينما جعل <strong>الرازي</strong> الكيمياء
                  علماً قائماً على الملاحظة الدقيقة والسريرية في الطب.
                </p>
              </div>
              <div className="border border-[#5A5A40]/20 p-6 rounded-2xl">
                <h4 className="font-bold mb-3">القياسات الفلكية (البيروني)</h4>
                <p className="text-sm">
                  استخدم <strong>أبو الريحان البيروني</strong> حساب المثلثات
                  لقياس محيط الأرض بدقة مذهلة تقارب القياسات الحديثة، معتمداً
                  على الملاحظة الميدانية والرياضيات.
                </p>
              </div>
              <div className="border border-[#5A5A40]/20 p-6 rounded-2xl">
                <h4 className="font-bold mb-3">الجراحة والابتكار (الزهراوي)</h4>
                <p className="text-sm">
                  يعتبر <strong>أبو القاسم الزهراوي</strong> عميد الجراحين، حيث
                  اخترع أكثر من 200 أداة جراحية ووصفها في كتابه "التصريف"،
                  ممهداً الطريق للجراحة الحديثة.
                </p>
              </div>
              <div className="border border-[#5A5A40]/20 p-6 rounded-2xl">
                <h4 className="font-bold mb-3">المختبرات والمستشفيات</h4>
                <p className="text-sm">
                  كانت "البيمارستانات" مراكز تعليمية تجريبية، حيث يطبق الطلاب ما
                  حفظوه على الحالات الواقعية تحت إشراف كبار الأطباء.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Inventions Gallery */}
        <section id="inventions" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <Lightbulb className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              رابعاً: معرض الاختراعات الذهبية
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {inventions.map((inv, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-[#5A5A40]/5 text-right dir-rtl flex gap-6 items-start"
              >
                <div className="text-4xl bg-[#f5f5f0] p-4 rounded-2xl">
                  {inv.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#5A5A40] mb-2">
                    {inv.title}
                  </h3>
                  <p className="text-sm opacity-80 leading-relaxed">
                    {inv.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section: Major Cities */}
        <section id="cities" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <MapPin className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              خامساً: حواضر العلم الكبرى
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {cities.map((city, idx) => (
              <div
                key={idx}
                className="relative group overflow-hidden rounded-[2rem] bg-white p-8 border border-[#5A5A40]/10 text-right dir-rtl"
              >
                <div className="absolute top-0 right-0 w-2 h-full bg-[#5A5A40] opacity-20 group-hover:opacity-100 transition-opacity"></div>
                <h3 className="text-2xl font-bold text-[#5A5A40] mb-1">
                  {city.name}
                </h3>
                <p className="text-sm font-medium opacity-60 mb-4">
                  {city.role}
                </p>
                <p className="text-base leading-relaxed opacity-80">
                  {city.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Economics of Science */}
        <section id="economics" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <Landmark className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              سادساً: اقتصاديات العلم.. نظام الوقف
            </h2>
          </div>
          <div className="bg-white p-10 rounded-[2rem] shadow-sm border border-[#5A5A40]/10 text-right dir-rtl">
            <p className="text-xl leading-relaxed mb-6">
              تم تمويل هذه النهضة العلمية من خلال نظام "الأوقاف" العبقري،
              بالإضافة إلى الرعاية المباشرة من الخلفاء والوزراء، مما ضمن
              استقلالية العلم.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div className="p-4 bg-[#f5f5f0] rounded-xl">
                <span className="block font-bold text-[#5A5A40]">
                  مجانية التعليم
                </span>
              </div>
              <div className="p-4 bg-[#f5f5f0] rounded-xl">
                <span className="block font-bold text-[#5A5A40]">
                  السكن المجاني
                </span>
              </div>
              <div className="p-4 bg-[#f5f5f0] rounded-xl">
                <span className="block font-bold text-[#5A5A40]">
                  رواتب الطلاب
                </span>
              </div>
              <div className="p-4 bg-[#f5f5f0] rounded-xl">
                <span className="block font-bold text-[#5A5A40]">
                  توفير الورق
                </span>
              </div>
            </div>

            <div className="mt-10 space-y-6">
              <div className="bg-[#f5f5f0]/50 p-6 rounded-2xl">
                <h4 className="font-bold text-[#5A5A40] mb-2">
                  بيت الحكمة والرعاية السلطانية
                </h4>
                <p className="text-sm leading-relaxed">
                  أنشأ الخليفة <strong>المأمون</strong> "بيت الحكمة" في بغداد،
                  وكان يمنح المترجمين والعلماء مثل{" "}
                  <strong>حنين بن إسحاق</strong> وزن ما يترجمونه من كتب ذهباً،
                  تقديراً لقيمة المعرفة.
                </p>
              </div>
              <div className="bg-[#f5f5f0]/50 p-6 rounded-2xl">
                <h4 className="font-bold text-[#5A5A40] mb-2">
                  علماء يدعمون العلم (بنو موسى)
                </h4>
                <p className="text-sm leading-relaxed">
                  كان الإخوة <strong>بنو موسى بن شاكر</strong> علماء أثرياء،
                  سخروا ثروتهم لتمويل البعثات العلمية لشراء المخطوطات النادرة من
                  الروم، ودعموا النابغين من الطلاب بمرتبات شهرية مجزية.
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm opacity-70 italic">
              كان الوقف يغطي كل شيء، من بناء المكتبات إلى توفير الحبر والورق،
              مما جعل العلم متاحاً للفقير قبل الغني، وخلق بيئة تنافسية قائمة على
              الكفاءة فقط.
            </p>
          </div>
        </section>

        {/* Section 5: Balance */}
        <section id="social" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <BookOpen className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              خامساً: التوازن بين الغريزة والطلب
            </h2>
          </div>
          <div className="prose prose-lg leading-relaxed text-right dir-rtl">
            <p>
              أدرك المجتمع الإسلامي أن البحث العلمي يتطلب ذهناً صافياً، لذا شجع
              الواقع الاجتماعي على الاستقرار النفسي والجسدي.
            </p>
            <blockquote className="border-r-4 border-[#5A5A40] pr-6 my-8 italic">
              "كان الزواج المبكر وتوفير المسكن للطلاب جزءاً من منظومة حماية ذهن
              الشاب من التشتت، مما سمح بتفريغ طاقته الكاملة للبحث والابتكار في
              سن العطاء القصوى."
            </blockquote>
          </div>
        </section>

        {/* Section 6: Daily Life */}
        <section id="daily-life" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <Clock className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              سادساً: يوميات العباقرة
            </h2>
          </div>
          <div className="space-y-6 text-right dir-rtl">
            <p className="text-lg">
              كيف كان يقضي أمثال <strong>الخوارزمي</strong> و{" "}
              <strong>ابن سينا</strong> يومهم؟ لم تكن حياتهم فوضوية، بل كانت
              مقسمة بدقة متناهية:
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-bold text-[#5A5A40] mb-2">
                  الفجر والصباح الباكر
                </h4>
                <p className="text-sm">
                  وقت العزلة والتأليف، حيث يكون الذهن في أوج صفائه لكتابة
                  المجلدات والرسائل العلمية.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-bold text-[#5A5A40] mb-2">الضحى والظهر</h4>
                <p className="text-sm">
                  وقت الحلقات العلمية والمناظرات في المساجد أو المدارس، حيث يتم
                  تبادل المعرفة مع الطلاب والأقران.
                </p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h4 className="font-bold text-[#5A5A40] mb-2">المساء</h4>
                <p className="text-sm">
                  وقت القراءة الحرة، المراسلات مع علماء الأقاليم الأخرى، والراحة
                  النفسية مع العائلة.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section 7: Comparison */}
        <section id="comparison" className="space-y-8">
          <div className="flex items-center gap-4 text-[#5A5A40]">
            <BookOpen className="w-8 h-8" />
            <h2 className="text-3xl font-bold border-b-2 border-[#5A5A40] pb-2">
              سابعاً: مقارنة حضارية.. فلسفة النور والواقع المعاصر
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-right dir-rtl border-collapse">
              <thead>
                <tr className="bg-[#5A5A40] text-white">
                  <th className="p-4 border border-white/20">وجه المقارنة</th>
                  <th className="p-4 border border-white/20">
                    نظام العصر الذهبي
                  </th>
                  <th className="p-4 border border-white/20">
                    النظام التعليمي المعاصر
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-white">
                  <td className="p-4 border border-[#5A5A40]/10 font-bold">
                    الدافع الأساسي
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10 italic">
                    الإيمان، نفع البشرية، والعبادة بالعلم.
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10">
                    الدرجات، الشهادة، وسوق العمل الوظيفي.
                  </td>
                </tr>
                <tr className="bg-[#f5f5f0]/50">
                  <td className="p-4 border border-[#5A5A40]/10 font-bold">
                    المرونة الزمنية
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10 italic">
                    مرن جداً؛ النبوغ يحدد سرعة التخرج (نظام الإجازة).
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10">
                    صلب؛ سنوات محددة لكل مرحلة بغض النظر عن القدرات.
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 border border-[#5A5A40]/10 font-bold">
                    التمويل والاستقلال
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10 italic">
                    الأوقاف المستقلة تضمن مجانية التعليم للجميع.
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10">
                    مركزي حكومي أو تجاري مكلف؛ يخضع لتقلبات السياسة.
                  </td>
                </tr>
                <tr className="bg-[#f5f5f0]/50">
                  <td className="p-4 border border-[#5A5A40]/10 font-bold">
                    المنهجية
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10 italic">
                    تكامل الحفظ (كقاعدة بيانات) مع التجربة الميدانية.
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10">
                    تلقين نظري مكثف مع انفصال غالباً عن الواقع العملي.
                  </td>
                </tr>
                <tr className="bg-white">
                  <td className="p-4 border border-[#5A5A40]/10 font-bold">
                    الاستقرار الاجتماعي
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10 italic">
                    دعم الاستقرار (زواج، سكن) لتفريغ طاقة الباحث.
                  </td>
                  <td className="p-4 border border-[#5A5A40]/10">
                    تأخير الاستقرار، ضغوط تنافسية، وتشتت ذهني عالٍ.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm opacity-70 text-right dir-rtl italic mt-4">
            * يظهر هذا التباين كيف انتقل التعليم من كونه "رحلة بناء إنسان"
            متكاملة إلى "عملية إنتاج موظفين" ضمن قوالب جاهزة، مما أدى لغياب
            الروح الابتكارية التي ميزت العصور الذهبية.
          </p>
        </section>

        {/* Conclusion */}
        <footer className="pt-20 border-t border-[#5A5A40]/20 text-center space-y-4">
          <p className="text-2xl font-bold text-[#5A5A40]">خاتمة</p>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto italic">
            إن قصة "صناعة الإنسان" في العصر الذهبي للإسلام لم تكن وليدة الصدفة،
            بل كانت نتاج نظام متكامل جمع بين الروحانية والمادية، وبين الحفظ
            والتجربة، وبين الوقف الخيري والبحث العلمي المستقل.
          </p>
          <div className="pt-10 opacity-50 text-sm">
            تم إعداد هذا التقرير كوثيقة تاريخية وصفية - 2026
          </div>
        </footer>
      </main>

      {/* Navigation Sidebar (Desktop) */}
      <nav className="fixed left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 text-sm font-medium uppercase tracking-widest text-[#5A5A40]/40">
        <a
          href="#motivations"
          className="hover:text-[#5A5A40] transition-colors [writing-mode:vertical-rl] rotate-180"
        >
          دوافع المعرفة
        </a>
        <a
          href="#timeline"
          className="hover:text-[#5A5A40] transition-colors [writing-mode:vertical-rl] rotate-180"
        >
          المخطط الزمني
        </a>
        <a
          href="#methodology"
          className="hover:text-[#5A5A40] transition-colors [writing-mode:vertical-rl] rotate-180"
        >
          المنهج العلمي
        </a>
        <a
          href="#inventions"
          className="hover:text-[#5A5A40] transition-colors [writing-mode:vertical-rl] rotate-180"
        >
          معرض الاختراعات
        </a>
        <a
          href="#cities"
          className="hover:text-[#5A5A40] transition-colors [writing-mode:vertical-rl] rotate-180"
        >
          حواضر العلم
        </a>
        <a
          href="#economics"
          className="hover:text-[#5A5A40] transition-colors [writing-mode:vertical-rl] rotate-180"
        >
          نظام الوقف
        </a>
        <a
          href="#daily-life"
          className="hover:text-[#5A5A40] transition-colors [writing-mode:vertical-rl] rotate-180"
        >
          يوميات العباقرة
        </a>
        <a
          href="#comparison"
          className="hover:text-[#5A5A40] transition-colors [writing-mode:vertical-rl] rotate-180"
        >
          مقارنة حضارية
        </a>
      </nav>
    </div>
  );
};

export default Report;
