# مجموعة الأثاث

صفحتا هبوط لمتاجر الأثاث. مساحة تعرض الغرفة بنقاط تفاعلية وحاسبة المقاسات والأقمشة ومسار التوصيل والطقم، وزاوية تختصر الطريق إلى القطعة والتقسيط.

المستودع: https://github.com/Ashaheen892/tw-furniture-landing

سلة تطلب قالبين على الأقل لمجموعة صفحات الهبوط. التاجر يختار القالب من قنوات البيع ثم صفحات الهبوط، ويعدّل النصوص والصور من لوحة التحكم. في صفحة منتج تفتح أزرار الشراء الشراء السريع، وفي صفحة العروض تتبع رابط الزر.

## مساحة — `templates/masaha.json`

1. واجهة الغرفة (`room-hero`)
2. هل تدخل بيتك؟ (`fit-check`)
3. لوحة الأقمشة (`swatch-board`)
4. طلب القطعة (`piece-order`)
5. مسار التوصيل (`delivery-track`)
6. كوّن الطقم (`set-builder`)
7. قصص البيوت (`home-stories`)
8. أسئلة الأثاث (`space-faq`)
9. أرقام المساحة (إحصائيات) (`space-metrics`)
10. علامات الخامات (ماركات) (`material-marks`)
11. شركاء الاستوديو (شركاء النجاح) (`studio-partners`)
12. زر صالة العرض (تواصل سريع) (`showroom-visit`)

## زاوية — `templates/zawiya.json`

1. طلب القطعة (`piece-order`)
2. لوحة الأقمشة (`swatch-board`)
3. هل تدخل بيتك؟ (`fit-check`)
4. كوّن الطقم (`set-builder`)
5. أسئلة الأثاث (`space-faq`)
6. أرقام المساحة (إحصائيات) (`space-metrics`)
7. علامات الخامات (ماركات) (`material-marks`)
8. شركاء الاستوديو (شركاء النجاح) (`studio-partners`)
9. زر صالة العرض (تواصل سريع) (`showroom-visit`)

## التشغيل

```bash
pnpm install
pnpm dev      # معاينة محلية
pnpm build    # يبني dist ويحدّث twilight-bundle.json
pnpm audit:salla
```

الإعدادات الافتراضية والقوالب تُكتب من `scripts/build-manifest.mjs` (والدوال المشتركة في `scripts/kit.mjs`). عدّل النصوص هناك ثم شغّل `pnpm build`.
