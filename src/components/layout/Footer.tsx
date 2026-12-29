import { useEffect, useState } from "react";
import { MessageCircle, X, ChevronLeft, Mail } from "lucide-react";
import {
  SiInstagram,
  SiTiktok,
  SiSnapchat,
  SiVisa,
  SiMastercard,
  SiApplepay,
} from "react-icons/si";
import { FOOTER_BRAND_CONFIG, SITE_CONFIG } from "@/src/data/siteContent";

type PolicyKey = "payment" | "cancellation" | "privacy" | "faq";

const FOOTER_ITEMS: { id: PolicyKey; label: string }[] = [
  { id: "payment", label: "طرق الدفع" },
  { id: "cancellation", label: "سياسة الإلغاء والاسترجاع" },
  { id: "privacy", label: "سياسة الخصوصية" },
  { id: "faq", label: "الأسئلة الشائعة" },
];

const WHATSAPP_URL = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`;
const CONTACT_EMAIL = "fahd.alfaran75@gmail.com";

const SOCIAL_LINKS = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/alfahad_tourism?evlk=bGFhNnF4cTBtZjJ6&utm_source=qr",
    icon: SiInstagram,
    color: "#E4405F",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@alfahad_tourism0?_r=1&_t=ZS-9CbjFiqEM0i",
    icon: SiTiktok,
    color: "#ffffff",
  },
  {
    name: "Snapchat",
    href: "https://snapchat.com/t/PxM1P47G",
    icon: SiSnapchat,
    color: "#FFFC00",
  },
];

const PAYMENT_METHODS = [
  { name: "Bank Transfer", label: "تحويل بنكي", kind: "text" },
  { name: "Tabby", label: "tabby", kind: "tabby" },
  { name: "STC Pay", label: "stc pay", kind: "stc" },
  { name: "Apple Pay", label: "Apple Pay", kind: "apple" },
  { name: "Mastercard", label: "Mastercard", kind: "mastercard" },
  { name: "Visa", label: "VISA", kind: "visa" },
  { name: "Tamara", label: "tamara", kind: "tamara" },
];

const FAQS = [
  {
    question: "هل يمكنكم تصميم رحلة خاصة حسب رغبتي؟",
    answer:
      "نعم بالتأكيد. نقدم باقات سفر مخصصة حسب وجهتك المفضلة وميزانيتك وعدد الأيام، سواء كانت رحلة عائلية أو تجربة فردية أو رحلة شهر عسل.",
  },
  {
    question: "ما هي الدول التي تشملها خدماتكم؟",
    answer:
      "نعمل على تنظيم رحلات إلى مجموعة واسعة من الوجهات في دول الخليج وأوروبا وآسيا وغيرها، ونعمل على تحديث الوجهات والعروض الموسمية باستمرار. تواصل معنا للتأكد من توفر وجهتك.",
  },
  {
    question: "هل تشمل باقاتكم تذاكر الطيران والإقامة؟",
    answer:
      "تختلف تفاصيل كل باقة. كثير من عروضنا لا تشمل تذاكر الطيران، بينما تشمل الإقامة في الفنادق والخدمات الموضحة في تفاصيل العرض. نوضح لك ما يشمله السعر وما لا يشمله قبل تأكيد الحجز.",
  },
  {
    question: "هل أستطيع الحجز لرحلة عائلية أو جماعية؟",
    answer:
      "بكل تأكيد. ننظم الرحلات العائلية ورحلات الشركات والمجموعات السياحية، مع خيارات تناسب عدد المسافرين واحتياجاتهم.",
  },
  {
    question: "متى يجب أن أحجز الرحلة؟ وما هي طرق الدفع المتاحة؟",
    answer:
      "يفضل الحجز قبل موعد السفر بمدة تتراوح بين أسبوعين وأربعة أسابيع، وقد تحتاج بعض المواسم والوجهات إلى حجز مبكر أكثر. تتوفر وسائل الدفع بحسب الخدمة وشروط مزود الدفع.",
  },
  {
    question: "ماذا يحدث في حال إلغاء الرحلة؟",
    answer:
      "تختلف شروط الإلغاء والاسترجاع حسب نوع الحجز والفندق وشركة الطيران ومزود الخدمة. نوضح لك الشروط والرسوم المرتبطة بحجزك قبل تأكيده.",
  },
  {
    question: "كيف يمكنني التواصل معكم أو حجز استشارة؟",
    answer:
      "يمكنك التواصل معنا عبر واتساب أو الهاتف أو البريد الإلكتروني. فريقنا مستعد لمساعدتك في الاستفسارات واختيار البرنامج المناسب.",
  },
  {
    question: "ما هي طرق الدفع المتاحة؟",
    answer:
      "نوفر وسائل دفع متعددة بحسب الخدمة، وقد تشمل التحويل البنكي والبطاقات ووسائل الدفع الإلكتروني المتاحة وقت الحجز. يمكنك التواصل معنا لمعرفة الوسائل المتوفرة لطلبك.",
  },
  {
    question: "هل يجب سداد المبلغ كاملاً مرة واحدة عند الحجز؟",
    answer:
      "تختلف آلية السداد بحسب البرنامج ومزودي الخدمة. قد تتوفر إمكانية دفع عربون لتأكيد الحجز، على أن يُستكمل المبلغ وفق المواعيد والشروط المحددة في عرض السعر أو العقد.",
  },
  {
    question: "هل يُسمح باسترداد العربون إذا واجهتني ظروف تمنعني من السفر؟",
    answer:
      "يعتمد ذلك على سياسة البرنامج والفندق وشركات الطيران ومزودي الخدمة. يمكننا دراسة الخيارات المتاحة، مثل تعديل الموعد أو تأجيل الرحلة أو تحويل الحجز، إذا كانت الشروط تسمح بذلك.",
  },
  {
    question: "هل شركتكم مرخصة وموثوقة؟",
    answer:
      "نحرص في الفهد للسياحة على أن تكون التعاملات واضحة وموثقة، مع توضيح تفاصيل الخدمات والأسعار والشروط في مستندات الحجز والفواتير. ويمكنك طلب معلومات الترخيص والوثائق الرسمية قبل إتمام الحجز.",
  },
  {
    question: "هل يمكنني اختيار فنادق معينة للحجز؟",
    answer:
      "نعم، يمكنك إخبارنا بالفندق الذي تفضله، وسنعمل على التحقق من توفره وسعره وشروطه. يعتمد تأكيد الاختيار على التوفر وقت الحجز.",
  },
  {
    question: "هل إقامة الأطفال مجانية في الفندق؟",
    answer:
      "يختلف ذلك حسب سياسة الفندق وعمر الطفل ونوع الغرفة. بعض الفنادق توفر إقامة مجانية للأطفال ضمن شروط محددة، بينما قد تفرض فنادق أخرى رسوماً إضافية. نوضح لك التفاصيل قبل تأكيد الحجز.",
  },
  {
    question: "إذا وصلت في الفجر إلى الفندق، هل تُحسب تلك الليلة ضمن الإقامة؟",
    answer:
      "يعتمد ذلك على وقت تسجيل الدخول وسياسة الفندق. في العادة يكون تسجيل الدخول بعد الظهر، وقد يتطلب الوصول المبكر حجز الليلة السابقة أو دفع رسوم إضافية. يمكننا التنسيق مع الفندق حسب الإمكانية.",
  },
  {
    question: "هل أستطيع استبدال الفندق أو السائق في حالة لم يعجبني؟",
    answer:
      "إذا واجهت مشكلة أثناء الرحلة، تواصل مع فريق خدمة العملاء وسنعمل على مساعدتك ودراسة إمكانية تغيير الفندق أو السائق وفق التوفر وشروط مزود الخدمة.",
  },
  {
    question: "هل يمكنني حجز فندق فقط دون أي خدمات إضافية؟",
    answer:
      "نعم، يمكنك الاستفسار عن حجز فندق فقط، كما يمكنك إضافة خدمات أخرى مثل النقل والجولات السياحية حسب رغبتك وتوفر الخدمة.",
  },
  {
    question: "هل يمكنني حجز سائق مع سيارة فقط بدون خدمات إضافية؟",
    answer:
      "نعم، يمكنك طلب خدمة سائق مع سيارة بشكل مستقل للتنقل داخل المدينة أو للجولات السياحية، بحسب الوجهة والتوفر.",
  },
  {
    question:
      "هل يمكنني التواصل مع خدمة العملاء في الدول التي تقدمون فيها خدمات؟",
    answer:
      "يمكنك التواصل مع فريقنا عبر قنوات الاتصال الرسمية الموضحة في الموقع. وتختلف طبيعة الدعم المحلي وساعات توفره حسب الوجهة والخدمة المتفق عليها.",
  },
  {
    question: "كيف يمكنني البدء في عملية الحجز معكم؟",
    answer:
      "ببساطة، تواصل معنا عبر واتساب أو الهاتف أو البريد الإلكتروني، وأخبرنا بالوجهة وتاريخ السفر وعدد المسافرين. سنساعدك في اختيار البرنامج المناسب وتوضيح تفاصيل الحجز.",
  },
  {
    question: "هل يمكنني تعديل البرنامج السياحي الموجود بالموقع وفق احتياجاتي؟",
    answer:
      "نعم، يمكنك طلب تعديل البرنامج من حيث عدد الأيام والمدن والأنشطة والخدمات. تعتمد إمكانية التعديل على توفر الخدمات وأي فروقات في الأسعار.",
  },
  {
    question: "هل هناك إمكانية لتأجيل البرنامج بعد الحجز؟",
    answer:
      "قد يكون التأجيل متاحاً وفق سياسة الفنادق وشركات الطيران ومزودي الخدمات. نتحقق من الشروط والتكاليف ونوضح لك البدائل الممكنة قبل إجراء التعديل.",
  },
  {
    question: "ما الذي يضمن أن يكون البرنامج السياحي كما هو محدد في الاتفاق؟",
    answer:
      "نحرص على توثيق تفاصيل البرنامج والخدمات والأسعار في عرض الحجز أو العقد أو الفاتورة. ننصح بمراجعة هذه التفاصيل قبل السداد، ويمكنك التواصل معنا أثناء الرحلة عند الحاجة للمساعدة.",
  },
  {
    question: "هل من الأفضل أن آخذ معي نقوداً كاش أم بطاقة فيزا عند السفر؟",
    answer:
      "يفضل الجمع بين الاثنين متى كان ذلك مناسباً. يمكن استخدام البطاقة في الفنادق والمتاجر التي تقبلها، والاحتفاظ بمبلغ نقدي للمصروفات اليومية والأماكن التي لا تقبل البطاقات. تحقق من وسائل الدفع المقبولة في وجهتك قبل السفر.",
  },
  {
    question: "ما هي الأسباب التي تجعلني أختار خدمات الفهد للسياحة؟",
    answer:
      "نحرص في الفهد للسياحة على تقديم تجربة سفر مريحة من التخطيط حتى العودة، من خلال برامج قابلة للتخصيص، ووضوح تفاصيل الأسعار والخدمات، والمساعدة في تنظيم الرحلات والخدمات الإضافية مثل التأشيرات وتأمين السفر والرخصة الدولية.",
  },
  {
    question: "هل يمكنكم استخراج رخصة القيادة الدولية لي؟",
    answer:
      "يمكنك التواصل معنا للاستفسار عن خدمة استخراج الرخصة الدولية ومتطلباتها والمدة المتوقعة، وفق الشروط والإجراءات المعمول بها.",
  },
];

function PaymentLogos({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`flex flex-wrap items-center justify-center ${compact ? "gap-2" : "gap-3"}`}
      aria-label="وسائل الدفع"
    >
      {PAYMENT_METHODS.map((method) => (
        <div
          key={method.name}
          title={method.label}
          className={`flex items-center justify-center rounded-lg border border-gray-200 bg-white px-3 py-2 shadow-sm ${compact ? "min-h-10 min-w-[76px]" : "min-h-12 min-w-[88px]"}`}
        >
          {method.kind === "visa" && (
            <SiVisa className="h-7 w-12 text-[#1A1F71]" aria-label="Visa" />
          )}
          {method.kind === "mastercard" && (
            <SiMastercard
              className="h-7 w-10 text-[#EB001B]"
              aria-label="Mastercard"
            />
          )}
          {method.kind === "apple" && (
            <SiApplepay
              className="h-7 w-12 text-black"
              aria-label="Apple Pay"
            />
          )}
          {method.kind === "tabby" && (
            <span
              dir="ltr"
              className="text-lg font-black tracking-tight text-[#20B58A]"
            >
              tabby
            </span>
          )}
          {method.kind === "tamara" && (
            <span
              dir="ltr"
              className="text-lg font-black tracking-tight text-[#762C65]"
            >
              tamara
            </span>
          )}
          {method.kind === "stc" && (
            <span
              dir="ltr"
              className="text-base font-black tracking-tight text-[#5B2C91]"
            >
              stc pay
            </span>
          )}
          {method.kind === "text" && (
            <span className="whitespace-nowrap text-xs font-bold text-sky-700">
              {method.label}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function PolicyContent({ type }: { type: PolicyKey }) {
  if (type === "payment") {
    return (
      <div className="space-y-6">
        <p className="text-sm leading-8 text-gray-600">
          نحرص في الفهد للسياحة على توفير خيارات دفع مريحة، وتختلف الوسائل
          المتاحة بحسب الخدمة وقيمة الحجز وشروط مزود الدفع.
        </p>

        <PaymentLogos />

        <div className="rounded-xl bg-[#f2f8fc] p-4">
          <h4 className="mb-2 font-bold text-gray-900">ملاحظات مهمة</h4>
          <ul className="list-inside list-disc space-y-2 text-sm leading-7 text-gray-600">
            <li>تخضع خدمات التقسيط لشروط وأحكام وموافقة مزود الدفع.</li>
            <li>
              قد تختلف خيارات الدفع المتاحة بحسب قيمة الحجز وأهلية العميل.
            </li>
            <li>يتم توضيح المبلغ المستحق وشروط الدفع قبل تأكيد الحجز.</li>
          </ul>
        </div>
      </div>
    );
  }

  if (type === "cancellation") {
    return (
      <div className="space-y-6 text-sm leading-8 text-gray-600">
        <p>
          نحرص في الفهد للسياحة على توضيح شروط الحجز والإلغاء والاسترجاع قبل
          تأكيد أي خدمة. وتختلف الشروط بحسب نوع الخدمة والجهة المقدمة لها.
        </p>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">1. نطاق السياسة</h4>
          <p>
            تشمل هذه السياسة الحجوزات السياحية والفنادق وتذاكر الطيران والباقات
            السياحية والتأشيرات والنقل والجولات وأي خدمات أخرى يتم الاتفاق
            عليها.
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">2. أحكام عامة</h4>
          <ul className="list-inside list-disc space-y-1">
            <li>تخضع الحجوزات لشروط وأحكام مزودي الخدمة المعنيين.</li>
            <li>يتم توضيح رسوم الإلغاء أو التعديل قبل تأكيد الحجز.</li>
            <li>قد تُطبق رسوم إدارية عند معالجة بعض الطلبات.</li>
            <li>
              تتم إعادة المبالغ المستحقة، عند الموافقة عليها، إلى وسيلة الدفع
              الأصلية متى أمكن ذلك.
            </li>
            <li>
              لا تتحمل الوكالة مسؤولية التأخيرات أو القرارات الصادرة عن الجهات
              الخارجية.
            </li>
            <li>
              يُعد تأكيد الحجز أو السداد موافقة على الشروط المرتبطة بالخدمة.
            </li>
          </ul>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">3. حالات الاسترجاع</h4>
          <p className="mb-2 font-semibold text-green-700">
            يمكن طلب الاسترجاع عندما:
          </p>
          <ul className="list-inside list-disc space-y-1">
            <li>تسمح شروط مزود الخدمة باسترداد المبلغ.</li>
            <li>يتم تقديم الطلب قبل تنفيذ الخدمة.</li>
            <li>لم يتم استخدام الخدمة أو الاستفادة منها.</li>
          </ul>

          <p className="mb-2 mt-4 font-semibold text-red-700">
            لا يُقبل الاسترجاع عادةً في الحالات التالية:
          </p>
          <ul className="list-inside list-disc space-y-1">
            <li>الحجوزات والتذاكر غير القابلة للاسترداد.</li>
            <li>العروض التي تشترط عدم الإلغاء.</li>
            <li>عدم الحضور في الموعد المحدد.</li>
            <li>الخدمات التي تم تنفيذها أو استخدامها.</li>
            <li>الرسوم الحكومية ورسوم التأشيرات بعد تقديم الطلب.</li>
          </ul>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">
            4. تقديم طلب الاسترجاع والمدة
          </h4>
          <p>
            يمكن تقديم طلب الإلغاء أو الاسترجاع عبر واتساب، مع تزويدنا برقم
            الحجز والفاتورة وتفاصيل الطلب.
          </p>
          <ul className="mt-2 list-inside list-disc space-y-1">
            <li>يتم إشعار العميل بالمبلغ المستحق للاسترجاع خلال 7 أيام عمل.</li>
            <li>
              قد تستغرق معالجة المبلغ المسترد مدة تصل إلى 30 يوم عمل، بحسب مزود
              الخدمة والبنك.
            </li>
          </ul>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">5. تعديل الحجوزات</h4>
          <ul className="list-inside list-disc space-y-1">
            <li>يخضع التعديل لإمكانية توفره لدى مزود الخدمة.</li>
            <li>يتحمل العميل فروقات الأسعار ورسوم التعديل إن وجدت.</li>
            <li>قد يُعاد احتساب السعر وفق الأسعار السارية وقت التعديل.</li>
          </ul>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">6. خدمات التأشيرات</h4>
          <ul className="list-inside list-disc space-y-1">
            <li>
              يقتصر دور الوكالة على المساعدة في تجهيز وتقديم الطلب وفق الخدمة
              المتفق عليها.
            </li>
            <li>قرار قبول التأشيرة أو رفضها يعود للجهة المختصة.</li>
            <li>لا تُسترد الرسوم الحكومية ورسوم السفارات بعد تقديم الطلب.</li>
            <li>يتحمل العميل مسؤولية صحة واكتمال المستندات المقدمة.</li>
          </ul>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">7. الظروف الطارئة</h4>
          <p>
            عند وقوع ظروف استثنائية مثل الكوارث الطبيعية أو إغلاق الحدود أو
            القرارات الحكومية، تتم معالجة الحجوزات وفق تعليمات الجهات الرسمية
            ومزودي الخدمة.
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">8. مسؤولية العميل</h4>
          <ul className="list-inside list-disc space-y-1">
            <li>التأكد من صحة البيانات ومطابقتها لجواز السفر.</li>
            <li>مراجعة شروط الحجز والإلغاء قبل السداد.</li>
            <li>الالتزام بمواعيد السفر ومتطلبات التأشيرات.</li>
          </ul>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">
            9. الشكاوى والتحديثات
          </h4>
          <p>
            يمكن إرسال الشكاوى والملاحظات عبر قنوات التواصل الرسمية. تخضع هذه
            السياسة للأنظمة المعمول بها في المملكة العربية السعودية، ويجوز
            تحديثها عند الحاجة مع نشر النسخة المحدّثة على الموقع.
          </p>
        </section>

        <div className="rounded-xl bg-[#f2f8fc] p-4 text-xs leading-7 text-gray-500">
          تُحدد أهلية الاسترجاع والرسوم النهائية وفق شروط الحجز ومزود الخدمة،
          ولا تُعد المدد المذكورة ضماناً لتجاوز المدد التي تفرضها الجهات المالية
          أو مزودو الخدمة.
        </div>
      </div>
    );
  }

  if (type === "privacy") {
    return (
      <div className="space-y-6 text-sm leading-8 text-gray-600">
        <p>
          تحترم الفهد للسياحة خصوصية زوار الموقع وعملائها، وتحرص على التعامل مع
          المعلومات الشخصية التي يتم مشاركتها معنا بعناية، وبما يتوافق مع
          الأنظمة المعمول بها في المملكة العربية السعودية.
        </p>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">
            1. المعلومات التي قد نجمعها
          </h4>
          <p>
            قد نتلقى المعلومات التي يشاركها العميل معنا عند التواصل أو طلب خدمة،
            مثل الاسم ورقم التواصل وتفاصيل الرحلة والوجهة وبيانات الحجز أو السفر
            اللازمة لتنفيذ الطلب.
          </p>
          <p className="mt-2">
            وقد تُجمع بعض البيانات التقنية الأساسية المتعلقة باستخدام الموقع،
            مثل نوع المتصفح والجهاز وصفحات التصفح، إذا كانت أدوات القياس
            والتحليل مفعّلة.
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">
            2. لماذا نستخدم المعلومات؟
          </h4>
          <ul className="list-inside list-disc space-y-1">
            <li>الرد على الاستفسارات وطلبات العملاء.</li>
            <li>تجهيز الحجوزات والخدمات المطلوبة.</li>
            <li>التواصل بشأن تفاصيل الحجز والتحديثات.</li>
            <li>تحسين تجربة استخدام الموقع وخدماتنا.</li>
            <li>الوفاء بالمتطلبات النظامية عند الحاجة.</li>
          </ul>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">3. مشاركة المعلومات</h4>
          <p>
            لا نبيع البيانات الشخصية. وقد تتم مشاركة المعلومات الضرورية مع مزودي
            الخدمات المرتبطين بالحجز، مثل شركات الطيران والفنادق والجهات
            المعنية، بالقدر اللازم لتنفيذ الخدمة أو عند وجود التزام نظامي.
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">4. حماية المعلومات</h4>
          <p>
            نحرص على اتخاذ تدابير مناسبة للمحافظة على سرية المعلومات والحد من
            الوصول إليها أو استخدامها دون حاجة مرتبطة بتقديم الخدمة.
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">
            5. ملفات تعريف الارتباط
          </h4>
          <p>
            قد يستخدم الموقع ملفات تعريف الارتباط الضرورية لتشغيله وتحسين تجربة
            التصفح. ويمكن التحكم في ملفات الارتباط من خلال إعدادات المتصفح، وقد
            يؤثر تعطيل بعضها على بعض وظائف الموقع.
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">6. حقوق المستخدم</h4>
          <p>
            يمكن للمستخدم طلب معرفة المعلومات الشخصية المتعلقة به أو تصحيحها، أو
            طلب حذفها عندما تسمح الأنظمة بذلك، كما يمكنه الاستفسار عن كيفية
            استخدامها.
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">7. الروابط الخارجية</h4>
          <p>
            قد يحتوي الموقع على روابط لخدمات أو مواقع خارجية. وتخضع تلك المواقع
            لسياسات الخصوصية الخاصة بها، لذلك ننصح بمراجعتها عند زيارتها.
          </p>
        </section>

        <section>
          <h4 className="mb-2 font-bold text-gray-900">
            8. تحديث السياسة والتواصل
          </h4>
          <p>
            قد يتم تحديث سياسة الخصوصية من وقت لآخر، وتُنشر النسخة الأحدث في هذه
            الصفحة. لأي استفسار متعلق بالخصوصية، يمكن التواصل معنا عبر واتساب أو
            البريد الإلكتروني.
          </p>
        </section>

        <p className="rounded-xl bg-[#f2f8fc] p-4 text-xs leading-7 text-gray-500">
          لا تتضمن هذه الصياغة تأكيداً على استخدام أدوات تحليل أو إعلانات أو
          تسجيل دخول اجتماعي. تتم إضافة تفاصيل أي خدمة من هذا النوع عند اعتمادها
          وتشغيلها فعلياً.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {FAQS.map((faq, index) => (
        <details
          key={index}
          className="group rounded-xl border border-gray-200 bg-white p-4"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-gray-900">
            <span>{faq.question}</span>
            <ChevronLeft
              className="h-4 w-4 shrink-0 text-brand-primary transition-transform group-open:-rotate-90"
              aria-hidden="true"
            />
          </summary>
          <p className="mt-3 border-t border-gray-100 pt-3 text-sm leading-8 text-gray-600">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

const MODAL_TITLES: Record<PolicyKey, string> = {
  payment: "طرق الدفع",
  cancellation: "سياسة الإلغاء والاسترجاع",
  privacy: "سياسة الخصوصية",
  faq: "الأسئلة الشائعة",
};

export function Footer() {
  const [activeModal, setActiveModal] = useState<PolicyKey | null>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (!activeModal) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveModal(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [activeModal]);

  return (
    <>
      <footer dir="rtl" className="w-full bg-[#08345a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:items-center ">
            {/* Brand */}
            <div className="flex flex-col items-center gap-4 md:items-start">
              <a
                href="#hero"
                className="flex items-center gap-3"
                aria-label="العودة إلى الرئيسية"
              >
                <img
                  src="/assets/brand/al-fahad-logo-circle.png"
                  alt={FOOTER_BRAND_CONFIG.logoAltAr}
                  width={64}
                  height={64}
                  loading="lazy"
                  className="h-14 w-14 rounded-lg object-contain p-1 sm:h-16 sm:w-16"
                />
                <div>
                  <p className="font-display text-base font-bold">
                    {FOOTER_BRAND_CONFIG.nameAr}
                  </p>
                  <p dir="ltr" className="mt-0.5 text-[10px] text-white/60">
                    {FOOTER_BRAND_CONFIG.nameEn}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`حساب الفهد للسياحة على ${social.name}`}
                      title={social.name}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 transition-all hover:-translate-y-1 hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      <Icon
                        className="h-5 w-5"
                        style={{ color: social.color }}
                        aria-hidden="true"
                      />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Footer links */}
            <nav
              aria-label="سياسات ومعلومات الموقع"
              className="flex flex-col items-center"
            >
              <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-4">
                {FOOTER_ITEMS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => setActiveModal(item.id)}
                      className="cursor-pointer text-sm text-white/75 transition-colors hover:text-[#8fd0ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="flex flex-col items-center gap-4 md:items-end">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold transition-colors hover:border-[#8fd0ff] hover:bg-white/10 hover:text-[#8fd0ff]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                تواصل معنا عبر واتساب
              </a>

              <a
                href={`mailto:${CONTACT_EMAIL}`}
                dir="ltr"
                className="inline-flex items-center gap-2 text-sm text-white/80 transition-colors hover:text-[#8fd0ff]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          {/* Payment methods */}
          <div className="mt-8 border-t border-white/15 pt-6">
            <p className="mb-4 text-center text-xs font-semibold text-white/70">
              وسائل الدفع
            </p>
            <PaymentLogos compact />
          </div>

          {/* Copyright */}
          <div className="mt-6 border-t border-white/15 pt-4 text-center">
            <p className="text-xs leading-7 text-white/65">
              © {currentYear} {FOOTER_BRAND_CONFIG.rightsLabelAr}
            </p>
          </div>
        </div>
      </footer>

      {activeModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setActiveModal(null);
            }
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="footer-modal-title"
            dir="rtl"
            className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-7">
              <h2
                id="footer-modal-title"
                className="font-display text-lg font-bold text-gray-900"
              >
                {MODAL_TITLES[activeModal]}
              </h2>

              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="إغلاق النافذة"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#e8f2f9] text-[#0756a5] transition-colors hover:bg-[#d7eaf7] hover:text-[#08345a]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </header>

            <div className="overflow-y-auto px-5 py-6 sm:px-7">
              <PolicyContent type={activeModal} />
            </div>

            <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-gray-100 px-5 py-4 sm:px-7">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#087bc1] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0669a6] sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                تواصل معنا
              </a>

              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-full px-4 py-2.5 text-xs font-semibold text-gray-600 transition-colors hover:bg-[#f2f8fc] hover:text-[#0756a5] sm:text-sm"
              >
                إغلاق
              </button>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
