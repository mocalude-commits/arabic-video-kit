# قالب الفيديو الوثائقي — Remotion

فيديو وثائقي 1920x1080 / 24fps من ملف بيانات واحد. الحلقة الجديدة = ملف جديد في `src/data/` + صورها في `public/images/`.

## التشغيل
```bash
npm install                                   # مرة واحدة
npx remotion still  src/index.ts Documentary out/still.png --frame=120 --browser-executable=/usr/bin/google-chrome
npx remotion render src/index.ts Documentary out/ep.mp4 --concurrency=1 --browser-executable=/usr/bin/google-chrome
```
الرندر على معالج واحد: ~0.22 ثانية للفريم. فيديو 468 فريم = ~90 ثانية. لو أطول، قسّمه بـ`--frames=0-155` ثم `--frames=156-311` واجمعهم بـffmpeg concat.

## إضافة حلقة
1. انسخ `src/data/episode01.ts` وسمّيه `episode02.ts`.
2. عدّل `scenes` و`subtitles`.
3. اربطه في `src/Root.tsx` (`defaultProps` و`durationInFrames`).
4. ضع الصور في `public/images/` بنسبة 16:9.
5. الصوت: ضع الملف في `public/audio/` وحدد `audio: 'audio/vo.wav'` في ملف الحلقة — بيتحمّل تلقائيًا كمسار صوت.

## أنواع المشاهد
- `title` — كيكر + عنوان بكلمات تطلع من تحت قناع + خط ذهبي.
- `image` — صورة بكادر متحرك (كين بيرنز): `pan: in | out | left | right`، مع كابشن ومصدر.
- `stat` — رقم كبير + وحدة + سطر شرح.
- `end` — شعار القناة + سطر الحلقة القادمة.

## السبتايتل
`subtitles: [{start, end, text}]` بالثواني، مستقل عن المشاهد عشان تظبطه على التعليق الصوتي. العربي RTL تلقائي.

## الهوية
كل الألوان والخطوط في `src/theme.ts`. الانتقالات 12 فريم (crossfade) من `OVERLAP`.
