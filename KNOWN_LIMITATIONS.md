# ملاحظات وحدود النسخة الحالية

- هذه النسخة Demo لإدارة طلبات الحجز الواردة من الموقع، وليست نظام إدارة عيادة طبي.
- لا توجد حسابات للمرضى ولا اختيار لتاريخ أو وقت عند إرسال الطلب.
- لوحة الإدارة مخصصة لمدير واحد، وتشمل مراجعة الطلبات والبحث والتصفية والتواصل عبر WhatsApp وتحديث الحالة والحذف اليدوي.
- لا توجد إشعارات بريد إلكتروني؛ التنبيه داخل لوحة الإدارة يتم عبر التحديث الدوري للطلبات.
- الحد من تكرار طلبات الحجز تدريجي حسب عنوان IP: انتظار 60 ثانية قبل قبول الطلب الثاني، ثم 120 ثانية قبل الطلبات اللاحقة. لا تُعرض مدة الانتظار للزائر.
- حالات الطلب الحالية: جديد (يُخزن داخلياً كـ `pending`)، مؤكد، مرفوض، مكتمل، ملغى.
- يتم الاحتفاظ بالطلبات حتى يحذفها المدير يدوياً. لم تُنفذ بعد سياسة حذف/إخفاء تلقائي أو أداة تصدير/إخفاء هوية.
- واجهات إدارة المرضى والزيارات والتقارير الطبية والحجز المباشر القديمة غير مكشوفة عبر Worker في هذه النسخة، لكن بعض ملفات المصدر القديمة بقيت في الحزمة ولم تعد مستخدمة.
- لا يوجد إرسال تلقائي لرسائل WhatsApp؛ يفتح الرابط المحادثة مع نص جاهز ويضغط المدير إرسال بنفسه.
- رقم الهاتف الجزائري المحلي يُحوّل إلى بادئة `+213` في رابط WhatsApp. يجب اختبار تنسيقات أرقام الهاتف الحقيقية قبل الإطلاق.

## النشر
لم يتم تنفيذ نشر مباشر. اختبر على Cloudflare Preview أولاً، وتحقق من مخطط D1 الحي قبل تطبيق أي migrations. لا تطبق `0001_baseline_reconstructed.sql` على قاعدة حية قبل مقارنة المخطط الحالي؛ فهو إعادة بناء استدلالية للمخطط الأساسي.



## Demo presentation and search visibility
- Public pages currently include `noindex,nofollow`; remove this before the approved production launch. The `workers.dev` preview host is omitted from the sitemap.
- The contact map is a visual placeholder and does not contain real coordinates or a clinic pin.
- Clinic photography is reference imagery only. Team profiles, clinic address, phone details, and opening hours remain pending approved source data.
- The public request form sends an initial request; it does not reserve or confirm a time slot. Visitors are told that the clinic must contact them to confirm.
- Do not enter sensitive medical details in the free-text note field. A formal privacy notice and retention policy still need clinic/legal approval.
- `npm test` is the active test suite. `npm run test:legacy` contains archived tests for retired patient, staffing, scheduling, and appointment-token endpoints and is expected to fail against the current reduced API scope.
