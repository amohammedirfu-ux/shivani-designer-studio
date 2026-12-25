// ... existing code ...
const cleaned = code
.replace(/[\u200B-\u200D\u2060\uFEFF]/g, '')
.replace(/\u00A0/g, ' ')
.split('\vert{}')
.join('|')
.split('.map((,')
.join('.map((item,')
.split('.map(( ,')
.join('.map((item,');
// ... existing code ...
