import { LeadershipCard, type LeadershipCardProps } from "@/components/LeadershipCard";

const leadershipStyles: LeadershipCardProps[] = [
  {
    title: "القيادة التحويلية",
    description:
      "قائد يركز على تحفيز الفريق وإلهامهم برؤية مشتركة، مع إحداث تغييرات إيجابية في ثقافة المنظمة.",
    traits: [
      "ينمّي شعور الانتماء لدى الأفراد عبر إشراكهم في القرارات.",
      "يستثمر في تطوير المهارات المستقبلية ويشجع التفكير الإبداعي.",
      "يبني الثقة عبر الشفافية والتواصل المستمر حول التحديات والفرص."
    ],
    accent: "primary",
    icon: "🚀"
  },
  {
    title: "القيادة التشاركية",
    description:
      "قائد يمنح الفريق مساحة أوسع للتعبير عن الرأي والمساهمة في الحلول، ما يعزز الالتزام والولاء.",
    traits: [
      "يعتمد آليات للتشاور المستمر كالمختبرات وورش العمل القصيرة.",
      "يفوّض الصلاحيات مع متابعة متوازنة للأداء.",
      "ينشئ بيئة آمنة لتبادل الأفكار والنقد البناء."
    ],
    accent: "accent",
    icon: "🤝"
  },
  {
    title: "القيادة الموقفية",
    description:
      "قائد يضبط أسلوبه الإداري تبعاً لنضج الفريق وطبيعة المهام، ما يجعل الأداء مرناً أمام المتغيرات.",
    traits: [
      "يحلل مستوى الجاهزية ويوازن بين التوجيه والدعم.",
      "يتبنى أدوات ذكاء تشغيلي لرصد المتغيرات وتحديث الخطط.",
      "يستفيد من التغذية الراجعة السريعة لتعديل المسار فورياً."
    ],
    accent: "primary",
    icon: "🧭"
  },
  {
    title: "القيادة الخدمية",
    description:
      "قائد يضع احتياجات الفريق أولوية، ويعمل على تمكين الأفراد وتمهيد الطريق أمامهم للنجاح.",
    traits: [
      "يخصص باقات تدريبية فردية بحسب الطموحات الشخصية.",
      "يلتزم بالاستماع العميق واستقراء الإشارات غير الظاهرة.",
      "يحمي الفريق من العراقيل البيروقراطية عبر تبسيط الإجراءات."
    ],
    accent: "accent",
    icon: "🌱"
  }
];

const accelerators = [
  {
    title: "لوحة قيادة ذكية",
    details:
      "استخدم لوحة مؤشرات لحظية تربط الأداء بالأهداف الاستراتيجية وتمنحك إشعارات مبكرة."
  },
  {
    title: "ثقافة تغذية راجعة",
    details:
      "أطلق طقوساً أسبوعية للتغذية الراجعة السريعة، مع تدريب الفريق على تقديم الملاحظات بوعي واحترام."
  },
  {
    title: "خرائط مهارات مستقبلية",
    details:
      "أنشئ خريطة مهارات تتوقع احتياجات الشركة خلال 18 شهراً مع خطط تطوير واضحة لكل قائد ناشئ."
  }
];

export default function Page() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 py-16">
      <section className="flex flex-col items-start gap-12 rounded-[44px] bg-gradient-to-br from-slate-900 to-slate-950 p-12 shadow-[0_60px_120px_-50px_rgb(15_118_110_/_70%)] md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl space-y-6">
          <span className="rounded-full border border-teal-500/40 bg-teal-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-teal-300">
            استكشف القيادة الحديثة
          </span>
          <h1 className="text-4xl font-semibold leading-tight text-slate-50 md:text-5xl">
            أنماط القيادة الإدارية
          </h1>
          <p className="text-lg leading-8 text-slate-300">
            دليل عملي يساعدك على فهم أنماط القيادة الأكثر تأثيراً في العصر الرقمي،
            مع أدوات تطبيقية تساعد القادة على تحريك فرقهم بثقة ومرونة عالية.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              className="rounded-2xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-teal-600"
              href="#styles"
            >
              اكتشف الأنماط
            </a>
            <a
              className="rounded-2xl border border-slate-700 px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-slate-500 hover:text-slate-100"
              href="#accelerators"
            >
              أدوات التفعيل
            </a>
          </div>
        </div>
        <div className="relative flex w-full max-w-sm justify-center md:max-w-md">
          <div className="h-72 w-72 rounded-full bg-gradient-to-br from-teal-500/40 via-teal-500/10 to-transparent blur-3xl" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-60 w-60 overflow-hidden rounded-[32px] border border-teal-600/30 bg-slate-950/80 p-6 backdrop-blur">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(20,184,166,0.2),rgba(15,23,42,0))]" />
              <div className="relative flex h-full flex-col justify-between">
                <div className="space-y-2">
                  <p className="text-xs text-teal-200/80">لوحة قائد</p>
                  <h2 className="text-2xl font-medium text-slate-50">
                    نبض الفريق
                  </h2>
                  <p className="text-xs leading-6 text-slate-400">
                    تحليلات لحظية، قياس رضا، وعمق في متابعة التقدم الفردي والجماعي.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs text-slate-200">
                  <div className="rounded-2xl border border-slate-800/60 bg-slate-900/50 p-4">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-teal-300/80">
                      نبض الالتزام
                    </p>
                    <p className="mt-2 text-lg font-semibold text-teal-300">
                      92%
                    </p>
                    <p className="text-[10px] text-slate-400">هذا الأسبوع</p>
                  </div>
                  <div className="rounded-2xl border border-slate-800/60 bg-slate-900/50 p-4">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-orange-300/80">
                      مشاريع نشطة
                    </p>
                    <p className="mt-2 text-lg font-semibold text-orange-300">
                      7
                    </p>
                    <p className="text-[10px] text-slate-400">جاهزية عالية</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="styles" className="space-y-10">
        <header className="space-y-3">
          <h2 className="text-3xl font-semibold text-slate-50">
            خرائط الأنماط القيادية
          </h2>
          <p className="max-w-3xl text-base leading-7 text-slate-300">
            كل نمط قيادي يمتلك محركات تميّزه: من القدرة على استثمار قيم الفريق إلى
            بناء أنظمة تعلم مستدامة. اختر المزيج الأنسب لمرحلة نمو منظمتك.
          </p>
        </header>
        <div className="grid gap-8 md:grid-cols-2">
          {leadershipStyles.map((style) => (
            <LeadershipCard key={style.title} {...style} />
          ))}
        </div>
      </section>

      <section
        id="accelerators"
        className="space-y-10 rounded-[44px] border border-slate-800/70 bg-slate-950/60 p-10"
      >
        <header className="space-y-3">
          <h2 className="text-3xl font-semibold text-slate-50">
            مسرّعات جاهزية القادة
          </h2>
          <p className="max-w-3xl text-base leading-7 text-slate-300">
            استثمر هذه الأدوات العملية لتضخيم تأثير الأنماط القيادية داخل منظمتك
            وتعزيز سرعة اتخاذ القرار.
          </p>
        </header>
        <div className="grid gap-6 md:grid-cols-3">
          {accelerators.map((item) => (
            <div
              key={item.title}
              className="flex flex-col gap-4 rounded-3xl border border-slate-800/60 bg-slate-900/50 p-6 transition hover:border-slate-700 hover:bg-slate-900/80"
            >
              <h3 className="text-lg font-semibold text-slate-100">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                {item.details}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16 rounded-[44px] bg-gradient-to-br from-slate-900 via-slate-950 to-black p-10">
        <div className="grid gap-10 md:grid-cols-[3fr,2fr] md:items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-semibold text-slate-50">
              مسار تطوير القادة الجدد
            </h2>
            <p className="text-base leading-7 text-slate-300">
              صمم برنامجاً من أربع مراحل يوازن بين التعلم النظري والتجارب
              العملية، مع تتبّع مستمر لمستوى النضج القيادي.
            </p>
            <ul className="space-y-4 text-sm text-slate-200">
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                <span>
                  تحديد هوية القيادة: وضح قيم المؤسسة وكيف يترجمها القائد في قراراته اليومية.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                <span>
                  تدريب مكثف على التيسير: جهّز القادة بأساليب التيسير الرقمي والهجين لإدارة فرق موزعة.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                <span>
                  برامج ظل وظيفي: اربط القادة الجدد بقادة خبراء لمراقبة التكنيكات الفعلية وتفكيكها.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 inline-block h-2 w-2 rounded-full bg-primary" />
                <span>
                  قياس الأثر: استخدم مؤشرات مثل سرعة القرار ومستوى الابتكار لقياس العائد على الاستثمار.
                </span>
              </li>
            </ul>
          </div>
          <div className="rounded-[32px] border border-slate-800/60 bg-slate-950/70 p-8">
            <h3 className="text-lg font-semibold text-teal-200">
              قوالب جاهزة للتحميل
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              احصل على قوالب متابعة الأداء، واستبيانات نبض الفريق، ومسارات تطوير
              القادة لاستخدامها فوراً مع فريقك.
            </p>
            <a
              className="mt-6 inline-flex items-center justify-center rounded-2xl bg-accent px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-orange-500"
              href="mailto:leadership@insights.me?subject=طلب%20قوالب%20أنماط%20القيادة"
            >
              اطلب القوالب الآن
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
