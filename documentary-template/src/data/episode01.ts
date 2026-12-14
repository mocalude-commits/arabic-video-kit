import { Episode } from '../types';

// Placeholder script for the template test. Copy lives here, not in the components:
// a new episode is a new file in this folder plus its images in public/images.
export const episode01: Episode = {
  id: 'madarek-ep01',
  scenes: [
    {
      kind: 'title',
      dur: 84,
      kicker: 'مدارك',
      title: 'كيف تعلّمت الآلة أن تفكر',
      sub: 'الحلقة الأولى',
    },
    {
      kind: 'image',
      dur: 120,
      image: 'images/docu-mathematician.png',
      caption: 'الخمسينيات — عالِم رياضيات أمام سؤاله',
      pan: 'in',
    },
    {
      kind: 'image',
      dur: 120,
      image: 'images/docu-mainframe.png',
      caption: 'الستينيات — أول حوار بين إنسان وآلة',
      pan: 'right',
    },
    {
      kind: 'stat',
      dur: 96,
      value: '١٩٥٠',
      unit: 'ميلاد السؤال',
      label: 'سؤال واحد ظل مفتوحًا: هل تستطيع الآلة أن تفكر؟',
    },
    {
      kind: 'end',
      dur: 96,
      title: 'مدارك',
      sub: 'الحلقة القادمة: شتاء الذكاء الاصطناعي',
    },
  ],
  subtitles: [
    { start: 3.0, end: 7.8, text: 'في ١٩٥٠ سأل عالم رياضيات سؤالًا واحدًا: هل تستطيع الآلة أن تفكر؟' },
    { start: 8.0, end: 11.4, text: 'بعدها بسنوات، ظهر أول برنامج يخاطب الإنسان بلغة طبيعية.' },
  ],
};
