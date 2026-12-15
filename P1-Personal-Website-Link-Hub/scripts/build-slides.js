const path = require('node:path');
const PptxGenJS = require('pptxgenjs');

module.exports = async function buildSlides(root, out) {
  const deck = new PptxGenJS();
  deck.layout = 'LAYOUT_WIDE';
  deck.author = 'SWEG5107 P1 project team';
  deck.subject = 'SWEG5107 P1 presentation and live demonstration';
  deck.title = 'P1 Personal Website and Link Hub';
  deck.lang = 'en-US';
  const C = { ink: '1C2144', muted: '525A7D', paper: 'F8F7FC', white: 'FFFFFF', dark: '11162D', violet: '353FA7', lavender: 'C9CEFF', amber: 'D66C25', line: 'DDE0EF' };
  const img = name => path.join(root, 'evidence', 'screenshots', name);
  const hero = path.join(root, 'src', 'assets', 'sunset-hero.jpg');
  const text = (s, value, x, y, w, h, options = {}) => s.addText(value, { x, y, w, h, fontFace: 'Arial', color: C.ink, fontSize: 19, margin: 0, breakLine: false, valign: 'mid', ...options });
  const line = (s, x, y, w, color = C.line) => s.addShape(deck.ShapeType.line, { x, y, w, h: 0, line: { color, width: 1.1 } });
  const header = (s, title, number, kicker) => {
    s.background = { color: C.paper };
    text(s, kicker.toUpperCase(), .7, .43, 8, .25, { fontSize: 11, bold: true, color: C.violet, charSpacing: 1.4 });
    text(s, title, .7, .86, 11.9, .72, { fontSize: 32, bold: true });
    line(s, .7, 6.94, 11.9);
    text(s, 'SWEG5107  •  Personal Website and Link Hub', .7, 7.04, 8, .22, { fontSize: 10, color: C.muted });
    text(s, String(number).padStart(2, '0'), 12.1, 7.04, .5, .22, { fontSize: 10, bold: true, color: C.muted, align: 'right' });
  };
  const step = (s, n, title, body, x, y, w) => {
    text(s, String(n).padStart(2, '0'), x, y, .55, .42, { fontSize: 16, bold: true, color: C.amber });
    text(s, title, x + .7, y, w - .7, .42, { fontSize: 19, bold: true });
    text(s, body, x + .7, y + .49, w - .7, .75, { fontSize: 15.5, color: C.muted, valign: 'top', breakLine: false });
    line(s, x + .7, y + 1.35, w - .7);
  };

  let s = deck.addSlide();
  s.background = { color: C.dark };
  s.addShape(deck.ShapeType.rect, { x: 0, y: 0, w: .13, h: 7.5, line: { color: C.amber }, fill: { color: C.amber } });
  text(s, 'SOFTWARE COMPONENT DESIGN', .8, .68, 6.0, .3, { fontSize: 13, bold: true, color: C.lavender, charSpacing: 1.2 });
  text(s, 'Personal Website\nand Link Hub', .8, 1.5, 5.9, 2.0, { fontSize: 43, bold: true, color: C.white, breakLine: false, valign: 'top' });
  text(s, 'P1  •  SWEG5107', .82, 4.04, 5.5, .35, { fontSize: 19, color: C.lavender });
  text(s, 'Local application and live demo', .82, 4.54, 5.5, .4, { fontSize: 17, color: C.white });
  text(s, 'Group project presentation', .82, 6.91, 5.8, .24, { fontSize: 11, color: C.lavender });
  s.addImage({ path: hero, x: 6.85, y: 1.45, w: 5.75, h: 3.25 });
  text(s, 'Fictional decorative illustration', 6.85, 4.86, 5.75, .25, { fontSize: 10.5, color: C.lavender });
  text(s, 'GROUP MEMBERS', 6.85, 5.27, 5.75, .25, { fontSize: 11, bold: true, color: C.lavender, charSpacing: 1.1 });
  text(s, 'Abraham Shimels  ·  ETS0074/15', 6.85, 5.65, 5.75, .28, { fontSize: 13.5, color: C.white });
  text(s, 'Dagim Abraham  ·  ETS0344/15', 6.85, 5.98, 5.75, .28, { fontSize: 13.5, color: C.white });
  text(s, 'Bayisa Daba  ·  ETS0201/15', 6.85, 6.31, 5.75, .28, { fontSize: 13.5, color: C.white });
  text(s, 'Ahmed Yassin  ·  ETS0108/15', 6.85, 6.64, 5.75, .28, { fontSize: 13.5, color: C.white });

  s = deck.addSlide(); header(s, 'Four P1 features, one public identity', 2, 'Scope');
  const features = [
    ['01', 'Profile and portfolio', 'Edit profile, CV and project stories. Saved changes appear on the public page.'],
    ['02', 'Managed link hub', 'Add, order and hide links. A hidden link cannot be opened through the tracking route.'],
    ['03', 'Contact notification', 'Validate a note and capture its email in a local SMTP inbox.'],
    ['04', 'Click report', 'Record visible-link clicks, filter results and open a real XLSX export.']
  ];
  features.forEach(([n, title, body], i) => { const x = i % 2 ? 6.95 : .8, y = i < 2 ? 2.05 : 4.35; text(s, n, x, y, .65, .48, { fontSize: 22, bold: true, color: C.amber }); text(s, title, x + .78, y, 4.8, .48, { fontSize: 21, bold: true }); text(s, body, x + .78, y + .61, 4.85, 1.0, { fontSize: 16.5, color: C.muted, valign: 'top' }); line(s, x + .78, y + 1.75, 4.75); });

  s = deck.addSlide(); header(s, 'Six components, clear responsibilities', 3, 'Component design');
  const groups = [
    ['Public profile', 'Displays the owner, CV and projects'],
    ['Link hub', 'Controls visible links and records clicks'],
    ['Admin / CMS', 'Edits persisted public content'],
    ['Authentication', 'Owns login, sessions and roles'],
    ['Notification', 'Local SMTP or optional Formspree'],
    ['Reports', 'Filters click records and exports XLSX']
  ];
  groups.forEach(([title, body], i) => { const col = i % 3, row = Math.floor(i / 3), x = .8 + col * 4.13, y = 2.05 + row * 2.15; text(s, String(i + 1).padStart(2, '0'), x, y, .55, .3, { fontSize: 13, bold: true, color: C.amber }); text(s, title, x, y + .42, 3.8, .44, { fontSize: 20, bold: true }); text(s, body, x, y + 1.0, 3.75, .65, { fontSize: 16, color: C.muted, valign: 'top' }); line(s, x, y + 1.85, 3.65); });

  s = deck.addSlide(); header(s, 'Interfaces connect a small local system', 4, 'Integration');
  const box = (x, y, w, h, title, detail, fill) => { s.addShape(deck.ShapeType.roundRect, { x, y, w, h, rectRadius: .12, fill: { color: fill }, line: { color: fill } }); text(s, title, x + .25, y + .28, w - .5, .36, { fontSize: 19, bold: true, color: fill === C.violet ? C.white : C.ink }); text(s, detail, x + .25, y + .78, w - .5, .62, { fontSize: 14.5, color: fill === C.violet ? C.white : C.muted, valign: 'top' }); };
  box(.85, 2.4, 3.3, 1.85, 'Browser', 'Public page, admin forms, report view', C.white);
  box(5.0, 2.4, 3.3, 1.85, 'Express web app', 'Six logical components, one image', C.violet);
  box(9.15, 2.4, 3.3, 1.85, 'Local services', 'JSON store and SMTP capture inbox', C.white);
  text(s, '→', 4.35, 2.95, .55, .62, { fontSize: 35, color: C.amber, align: 'center' });
  text(s, '→', 8.5, 2.95, .55, .62, { fontSize: 35, color: C.amber, align: 'center' });
  text(s, 'OpenAPI describes routes and errors. Session roles protect edits and reports. SMTP is the notification boundary.', .9, 5.08, 11.5, .85, { fontSize: 20, color: C.muted, valign: 'top' });

  s = deck.addSlide(); header(s, 'Public editing is visible immediately', 5, 'Live demo  •  3 minutes');
  s.addImage({ path: img('sunset-desktop-public-2026-12-15.png'), x: .8, y: 2.0, w: 6.55, h: 3.3 });
  text(s, 'Actual local Chrome capture; fictional profile', .82, 5.43, 6.5, .3, { fontSize: 11, color: C.muted });
  step(s, 1, 'Open the public page', 'Show the profile, CV, projects and ordered links.', 7.65, 2.03, 4.6);
  step(s, 2, 'Edit in /admin', 'Save a profile or project change, then reload the public page.', 7.65, 3.63, 4.6);
  step(s, 3, 'Check both roles', 'Administrator can delete; Editor can add and edit only.', 7.65, 5.23, 4.6);

  s = deck.addSlide(); header(s, 'Contacts and clicks reach real local outputs', 6, 'Live demo  •  4 minutes');
  step(s, 1, 'Send a contact note', 'Show the validated form and the message in the local SMTP inbox.', .8, 2.0, 5.25);
  step(s, 2, 'Follow a visible link', 'A click is recorded. Hidden links return 404.', .8, 3.59, 5.25);
  step(s, 3, 'Filter and export', 'Apply date/link filters, then open the XLSX workbook.', .8, 5.18, 5.25);
  s.addImage({ path: img('sunset-reports-2026-12-15.png'), x: 6.7, y: 2.0, w: 5.85, h: 2.95 });
  text(s, 'Actual local report capture; clicks shown are test activity', 6.7, 5.08, 5.85, .45, { fontSize: 11, color: C.muted });

  s = deck.addSlide(); header(s, 'Local checks pass', 7, 'Verification');
  text(s, '13 / 13', .85, 1.95, 4.5, 1.25, { fontSize: 57, bold: true, color: C.violet });
  text(s, 'automated tests passed', .92, 3.15, 4.5, .38, { fontSize: 20 });
  line(s, .9, 3.82, 11.5);
  step(s, 1, 'Verified locally and remotely', 'OpenAPI, app startup and SMTP capture passed locally. Baseline GitHub CI passed.', .9, 4.12, 5.35);
  step(s, 2, 'Still to verify', 'Formspree recipient delivery, Docker and hardware mobile frame rate.', 6.85, 4.12, 5.35);

  s = deck.addSlide(); header(s, 'Team work makes this submission yours', 8, 'Before submission');
  step(s, 1, 'Confirm allocation', 'Four members are named; P1 group allocation and Chapter 5 notes still need confirmation.', .9, 1.95, 5.45);
  step(s, 2, 'Own and revise components', 'Each of four or five members contributes code and explains a component.', 6.75, 1.95, 5.45);
  step(s, 3, 'Use the real tools', 'Contribute on feature branches, review PRs, check CI and use Trello.', .9, 4.24, 5.45);
  step(s, 4, 'Review the submission', 'Check screenshots, contracts, report, citations and the 15-minute demo.', 6.75, 4.24, 5.45);

  await deck.writeFile({ fileName: path.join(out, 'presentation.pptx') });
  return 8;
};
