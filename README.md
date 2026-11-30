# مجموعة الأثاث

صفحتا هبوط لمتاجر الأثاث. مساحة تعرض الغرفة بنقاط تفاعلية وحاسبة المقاسات والأقمشة ومسار التوصيل والطقم، وزاوية تختصر الطريق إلى القطعة والتقسيط.

المستودع: https://github.com/Ashaheen892/tw-furniture-landing

سلة تطلب قالبين على الأقل لمجموعة صفحات الهبوط. التاجر يختار القالب من قنوات البيع ثم صفحات الهبوط، ويعدّل النصوص والصور من لوحة التحكم. في صفحة منتج تفتح أزرار الشراء الشراء السريع، وفي صفحة العروض تتبع رابط الزر.

## مساحة — `templates/masaha.json`

1. رأس المساحة (`space-bar`)
2. واجهة الغرفة (`room-hero`)
3. هل تدخل بيتك؟ (`fit-check`)
4. لوحة الأقمشة (`swatch-board`)
5. طلب القطعة (`piece-order`)
6. مسار التوصيل (`delivery-track`)
7. كوّن الطقم (`set-builder`)
8. قصص البيوت (`home-stories`)
9. أسئلة الأثاث (`space-faq`)
10. أرقام المساحة (إحصائيات) (`space-metrics`)
11. علامات الخامات (ماركات) (`material-marks`)
12. شركاء الاستوديو (شركاء النجاح) (`studio-partners`)
13. زر صالة العرض (تواصل سريع) (`showroom-visit`)
14. فوتر المساحة (`space-footer`)

## زاوية — `templates/zawiya.json`

1. رأس المساحة (`space-bar`)
2. طلب القطعة (`piece-order`)
3. لوحة الأقمشة (`swatch-board`)
4. هل تدخل بيتك؟ (`fit-check`)
5. كوّن الطقم (`set-builder`)
6. أسئلة الأثاث (`space-faq`)
7. أرقام المساحة (إحصائيات) (`space-metrics`)
8. علامات الخامات (ماركات) (`material-marks`)
9. شركاء الاستوديو (شركاء النجاح) (`studio-partners`)
10. زر صالة العرض (تواصل سريع) (`showroom-visit`)
11. فوتر المساحة (`space-footer`)

## التشغيل

```bash
pnpm install
pnpm dev      # معاينة محلية
pnpm build    # يبني dist ويحدّث twilight-bundle.json
pnpm audit:salla
```

الإعدادات الافتراضية والقوالب تُكتب من `scripts/build-manifest.mjs` (والدوال المشتركة في `scripts/kit.mjs`). عدّل النصوص هناك ثم شغّل `pnpm build`.
