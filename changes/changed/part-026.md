# Changed — Bundle Modifications Report (Part 026 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `26 / 85` (**271** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 34. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L2188-L2201` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/352.js#L270-L273) · [Before (L2188-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/352.js#L2188-L2201)

```diff
-         scrollerProps: {
-           onScroll: () => {
-             null === bm.current ? Mm() : Math.abs(Um.current.scrollTop - am.current) > 1 && Km()
-           },
-           onClick: mm => {
-             var Hm;
-             null !== (Hm = Am.current) && void 0 !== Hm && Hm.contains(mm.target) || Km()
-           },
-           onFocus: mm => {
-             var Hm;
-             const Um = null === bm.current ? null : Lm.current.get(bm.current);
-             !Um || Um.contains(mm.target) || null !== (Hm = Am.current) && void 0 !== Hm && Hm.contains(mm.target) || Km()
-           }
-         }
+         clientOption: mm => am.d.values[mm],
+         onTicks: mm => (0, Om.r)((xm => {
+           xm > 0 && mm()
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/353.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/353.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3)

#### 1. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/353.js#L4)

```diff
-   45378: (mm, Hm, Um) => {
+   44795: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L9` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/353.js#L6-L9) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/353.js#L6-L9)

```diff
-       AchievementsMenuBody: () => tm,
-       AchievementsTabCount: () => Mm,
-       AchievementsTabShown: () => cm,
-       default: () => Qm
+       iconPackKib: () => em,
+       loadIconPack: () => Ym,
+       packedBlockTexture: () => Km,
+       packedItemSprite: () => ym
```

#### 3. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L11-L29` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/353.js#L11-L15) · [Before (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/353.js#L11-L29)

```diff
-     Um(42846);
-     var dm = Um(50),
-       xm = Um(483),
-       Am = Um(1321),
-       Dm = Um(1471),
-       Bm = Um(1972),
-       Pm = Um(45238),
-       Lm = Um(45229),
-       Fm = Um(45349),
-       hm = Um(45356),
-       bm = Um(45319),
-       am = Um(45362),
-       km = Um(45330),
-       Rm = Um(42899),
-       lm = Um(45381),
-       Im = Um(39828),
- ... (3 more removed lines; see GitHub link above)
+     let am = null,
+       Xm = null,
+       Om = null;
+     const nm = new Map,
+       gm = new Set;
```

#### 4. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L32-L46` → after: `L18-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L18-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/353.js#L18-L43) · [Before (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/353.js#L32-L46)

```diff
-       var mm, Hm;
-       const {
-         t: Um,
-         selectedLanguage: dm
-       } = (0, Dm.I)(), {
-         claimable: xm
-       } = (0, Lm.f)(), Am = (0, Lm.i)(), Bm = (0, Rm.usePlayerAchievements)(Am ? null : km.f), Pm = (0, km.g)("loaded" === Bm.status ? Bm.response : null, null), Fm = Am ? xm.length : null !== (mm = null === (Hm = Pm.snapshot) || void 0 === Hm ? void 0 : Hm.claimable.length) && v … [truncated]
-       return 0 === Fm ? null : (0, sm.jsx)("span", {
-         className: "AchievementsTabCount",
-         role: "img",
-         "aria-label": Um("achievements:toClaim", {
-           count: Fm.toLocaleString(hm)
-         }),
-         children: Fm > pm ? `${pm.toLocaleString(hm)}+` : Fm.toLocaleString(hm)
-       })
+       const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return Om ??= (async () => {
+         const xm = await fetch(`${Qm.p}${mm}`, {
+           priority: "low"
+         });
+         if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
+         const Om = await xm.blob(),
+           nm = new DataView(await Om.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           gm = JSON.parse(await Om.slice(4, 4 + nm).text());
+         let Ym = 4 + nm;
+         const cm = mm => {
+             const xm = new Map;
+             for (const [Qm, am] of mm) xm.set(Qm, {
+               start: Ym,
+               end: Ym + am
+             }), Ym += am;
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L59-L82` → after: `L46-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L46-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/353.js#L46-L63) · [Before (L59-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/353.js#L59-L82)

```diff
-     function Qm() {
-       const mm = (0, Lm.f)(),
-         Hm = !0 === mm.hidden;
-       (0, dm.useEffect)((() => {
-         Hm && Am.d.openPage(xm.q.SETTINGS)
-       }), [Hm]);
-       const Um = (0, Lm.i)(),
-         Dm = (0, am.h)(),
-         [Pm] = (0, dm.useState)(lm.e);
-       (0, dm.useEffect)((() => {
-         (0, Bm.reportAnalyticsClick)({
-           id: "achievements.open_menu"
-         }), (0, lm.d)()
-       }), []);
-       const Fm = (0, Rm.usePlayerAchievements)(Um ? null : km.f),
-         hm = (0, km.g)("loaded" === Fm.status ? Fm.response : null, km.d);
- ... (8 more removed lines; see GitHub link above)
+     function cm(mm, xm, Qm) {
+       if (null === Qm) return null;
+       const Om = `${mm}/${xm}`;
+       if (null === am || null === Xm) return gm.add(Om), Qm;
+       const Ym = nm.get(Om);
+       if (void 0 !== Ym) return Ym;
+       const cm = Xm[mm].get(xm);
+       if (void 0 === cm || gm.has(Om)) return Qm;
+       const Km = URL.createObjectURL(am.slice(cm.start, cm.end, "image/png"));
+       return nm.set(Om, Km), Km
+     }
+ 
+     function Km(mm, xm) {
+       return cm("blocks", mm, xm)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/353.js` (Changed code · before: `L86-L189` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-7ccfa497a5bb35ef4a9ace6a3ed290678a9ecdec379f22bd3d67f01b055699b3) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/353.js#L67) · [Before (L86-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/353.js#L86-L189)

```diff
-       const {
-         t: mm
-       } = (0, Dm.I)();
-       return (0, sm.jsx)(Im.d, {
-         className: "AchievementsMenu",
-         children: (0, sm.jsx)("div", {
-           className: "AchievementsMenuInner",
-           children: (0, sm.jsx)("div", {
-             className: "AchievementsMenuHeader",
-             children: (0, sm.jsx)("span", {
-               className: "AchievementsMenuNotice",
-               children: mm("achievements:loadFailed")
-             })
-           })
-         })
-       })
- ... (88 more removed lines; see GitHub link above)
+       return null === am ? 0 : Math.round(am.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/354.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/354.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248)

#### 1. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L4-L6)

```diff
-   45387: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       BloxdInformation: () => km
+   44945: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => Bx
```

#### 2. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L17` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L8-L26) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L8-L17)

```diff
-     var dm = Um(7897),
-       xm = Um(1471),
-       Am = Um(50),
-       Dm = Um(92),
-       Bm = Um(1946),
-       Pm = Um(843),
-       Lm = Um(1844),
-       Fm = Um(1361);
-     const hm = (0, Am.lazy)((() => Promise.all([Um.e(192), Um.e(712)]).then((() => Um(10988))))),
-       bm = (0, Am.lazy)((() => Um.e(195).then((() => Um(11e3)))));
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(1349),
+       nm = Qm.n(Om),
+       gm = Qm(5268),
+       Ym = Qm(42465),
+       cm = Qm(1469),
+       Km = Qm(39549),
+       ym = Qm(2325),
+       em = Qm(44947),
+       Fm = Qm(44875),
+       bm = Qm(1934),
+       Vm = Qm(1809),
+       Dm = Qm(1835),
+       um = Qm(44953),
+       Pm = Qm(44864),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L19` → after: `L28-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L28-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L28-L74) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L19)

```diff
-     function am() {
+     function Zm(mm, xm) {
+       return null !== xm && mm.achName.toLowerCase() === xm.toLowerCase()
+     }
+     var km = Qm(3947),
+       om = Qm(3780),
+       Sm = Qm(1394),
+       Tm = Qm(2196),
+       rm = Qm(44955),
+       dm = Qm(1375);
+ 
+     function sm(mm) {
+       let {
+         friends: xm,
+         achievementKey: Qm,
+         companion: Xm
+       } = mm;
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L21-L52` → after: `L76-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L76-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L76-L142) · [Before (L21-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L21-L52)

```diff
-         className: "LegalText",
-         children: [(0, Fm.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, Fm.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, Fm.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, Fm.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, Fm.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
-         }), (0, Fm.jsx)("h3", {
- ... (16 more removed lines; see GitHub link above)
+         className: "AchievementFriendsLine",
+         children: [(0, dm.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, dm.jsx)(Dm.d, {
+             name: "user-group"
+           }), Gm(Om, om.toLocaleString(gm.code), 1 === om, Vm.others)]
+         }), tm.length > 0 && (0, dm.jsxs)("span", {
+           className: nm()("AchievementFriendsLineNames", {
+             AchievementFriendsLineEveryone: null !== Pm
+           }),
+           children: [tm.map((mm => (0, dm.jsx)(fm, {
+             friend: mm
+           }, mm.achName))), km > 0 && (0, dm.jsx)("button", {
+             type: "button",
+             className: "AchievementFriendsLineMore",
+             disabled: em === Qm,
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L54-L58` → after: `L144-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L144-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L144-L203) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L54-L58)

```diff
-         }), (0, Fm.jsx)("p", {
-           children: "A: Typically, only the first reporter will receive the reward."
-         }), (0, Fm.jsx)("p", {
-           children: (0, Fm.jsx)("b", {
-             children: "Q: What is out of scope?"
+         },
+         children: xm.achName
+       })
+     }
+ 
+     function hm(mm) {
+       return {
+         isError: !1,
+         name: mm.achName,
+         urlId: mm.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: tm.b,
+         location: {
+           status: "offline"
+         }
+ ... (44 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L60-L71` → after: `L205-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L205-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L205-L235) · [Before (L60-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L60-L71)

```diff
-         }), (0, Fm.jsxs)("p", {
-           children: ["A:", (0, Fm.jsxs)("ul", {
-             children: [(0, Fm.jsx)("li", {
-               children: "Social engineering / phishing"
-             }), (0, Fm.jsx)("li", {
-               children: "DDoS attacks. If an attack requires a large number of computers to hit our servers with packets, it is out of scope. However, if a single computer/script can execute the attack, it is in scope of this programme."
-             }), (0, Fm.jsx)("li", {
-               children: "Use of stolen credentials"
-             }), (0, Fm.jsx)("li", {
-               children: "Data that is already public or user-supplied (e.g. usernames, chat, etc)"
-             }), (0, Fm.jsx)("li", {
-               children: "Non-security related bugs - please report in #report-a-bug in our discord"
+         }), (0, dm.jsxs)("div", {
+           ref: fm,
+           className: "AchievementCabinetDetailHead",
+           tabIndex: -1,
+           children: [(0, dm.jsx)(Um.e, {
+             className: "AchievementCabinetDetailIcon",
+             scope: tm.scope,
+             id: tm.id,
+             locked: Am,
+             hidden: tm.hidden
+           }), (0, dm.jsxs)("div", {
+             className: "AchievementCabinetDetailHeading",
+             children: [(0, dm.jsx)("span", {
+               className: "AchievementCabinetDetailTitle",
+               children: (0, Bm.G)(em, tm)
+             }), (0, dm.jsxs)("span", {
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L74-L79` → after: `L238-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L238-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L238-L282) · [Before (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L74-L79)

```diff
-         }), (0, Fm.jsx)("p", {
-           children: (0, Fm.jsx)("b", {
-             children: "Q: I'm banned in Bloxd, am I still eligible to submit exploits through this program?"
-           })
-         }), (0, Fm.jsx)("p", {
-           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
+         }), (Zm || null !== om) && (0, dm.jsxs)("p", {
+           className: "AchievementCabinetDetailDescription",
+           children: [Zm, null !== om && (0, dm.jsx)(Wm, {
+             text: om
+           })]
+         }), (0, dm.jsx)(Mm, {
+           view: tm
+         }), Sm && (0, dm.jsx)(Em.c, {
+           rarity: Sm
+         }), null !== tm.companion && (0, dm.jsxs)("span", {
+           className: "AchievementCabinetDetailCompanion",
+           children: [(0, dm.jsx)(Dm.d, {
+             name: "user-group"
+           }), em("achievements:earnedWith", {
+             name: tm.companion
+           })]
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L84` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L287-L290) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L84)

```diff
-     function km() {
+     function Mm(mm) {
+       let {
+         view: xm
+       } = mm;
```

#### 9. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L86-L94` → after: `L292-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L292-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L292-L378) · [Before (L86-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L86-L94)

```diff
-         t: mm
-       } = (0, xm.I)(), [Hm, Um] = (0, Am.useState)("partnersAndCredits"), km = {
-         partnersAndCredits: {
-           title: Dm.featureFlags.usePartnerLinks ? mm("homePage:partnersAndCredits") : mm("homePage:credits"),
-           content: (0, Fm.jsxs)(Fm.Fragment, {
-             children: [(0, Fm.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: Dm.featureFlags.usePartnerLinks ? mm("homePage:partnersAndCredits") : mm("homePage:credits")
-             }), Dm.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+         t: Qm,
+         selectedLanguage: am
+       } = (0, cm.A)();
+       return null !== xm.unlockedAt ? (0, dm.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: xm.undated ? Qm("achievements:earned") : Qm("achievements:unlockedOn", {
+           date: (0, Bm.e)(am.code, xm.unlockedAt)
+         })
+       }) : xm.hidden ? (0, dm.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: Qm("achievements:secretProgress")
+       }) : xm.progress && (0, dm.jsx)(Im.d, {
+         value: xm.progress.value,
+         target: xm.progress.target
+       })
+     }
+ ... (71 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L96-L103` → after: `L380-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L380-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L380-L411) · [Before (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L96-L103)

```diff
-         },
-         bloxdIngameRules: {
-           title: mm("homePage:bloxdIngameRules"),
-           content: (0, Fm.jsxs)(Fm.Fragment, {
-             children: [(0, Fm.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: mm("homePage:bloxdIngameRules")
-             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+         })
+       })
+     }
+ 
+     function jm(mm) {
+       let {
+         badge: xm,
+         snapshot: Qm,
+         save: Xm
+       } = mm;
+       const {
+         t: Om
+       } = (0, cm.A)(), [nm, gm] = (0, am.useState)(!1), Km = (0, wm.d)(), [ym, em] = (0, am.useState)(null), um = mm => (0, Fm.c)(xm, mm), Pm = Qm.showcase.some(um), tm = !Pm && Qm.showcase.length >= Ym.g;
+       return (0, dm.jsxs)(dm.Fragment, {
+         children: [(0, dm.jsx)(Vm.g, {
+           tooltipInner: Om("achievements:showcaseFull"),
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L106-L110` → after: `L448-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L448-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L448-L578) · [Before (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L106-L110)

```diff
-         privacyPolicy: {
-           title: mm("homePage:privacyPolicy"),
-           content: (0, Fm.jsx)(Am.Suspense, {
-             fallback: (0, Fm.jsx)(dm.b, {}),
-             children: (0, Fm.jsx)(hm, {})
+         children: [(0, dm.jsxs)("span", {
+           className: "AchievementCabinetBadgeTile",
+           children: [(0, dm.jsx)(Um.e, {
+             scope: em.scope,
+             id: em.id,
+             locked: null === em.unlockedAt,
+             hidden: em.hidden,
+             lockBadge: !1
+           }), Dm && (0, dm.jsx)("span", {
+             className: nm()("AchievementCabinetBadgeClaim", {
+               Here: Dm.here
+             })
+           }), gm && (0, dm.jsx)("span", {
+             className: "AchievementCabinetBadgeEndsIn",
+             children: (0, Bm.F)(Km, ym.code, gm)
+           }), bm && (0, dm.jsx)("span", {
+ ... (115 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L112-L117` → after: `L580-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L580-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L580-L634) · [Before (L112-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L112-L117)

```diff
-         },
-         termsOfService: {
-           title: mm("homePage:termsOfService"),
-           content: (0, Fm.jsx)(Am.Suspense, {
-             fallback: (0, Fm.jsx)(dm.b, {}),
-             children: (0, Fm.jsx)(bm, {})
+         }), xm.map((mm => {
+           var xm;
+           let {
+             set: Ym,
+             badges: cm
+           } = mm;
+           return (0, dm.jsxs)("div", {
+             className: "AchievementCabinetLimitedTimeGroup",
+             children: [Ym && (0, dm.jsx)("span", {
+               className: "AchievementCabinetLimitedTimeGame",
+               children: (0, Bm.y)(nm, Ym.scope)
+             }), (0, dm.jsx)(pm.e, {
+               level: 3,
+               surface: "panel",
+               className: "AchievementCabinetShelfItems",
+               children: cm.map((mm => {
+ ... (39 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L120-L122` → after: `L682-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L682-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L682-L741) · [Before (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L120-L122)

```diff
-         securityExploitBounties: {
-           title: mm("homePage:securityExploitBounties"),
-           content: (0, Fm.jsx)(am, {})
+         children: (0, dm.jsx)(Dm.d, {
+           name: xm < 0 ? "caret-left" : "caret-right"
+         })
+       })
+     }
+     var Xx = Qm(44964);
+     const Ox = "Held";
+ 
+     function nx(mm) {
+       return mm.classList.contains(Ox)
+     }
+ 
+     function gx(mm) {
+       mm.classList.remove(Ox), mm.style.flexBasis = ""
+     }
+ 
+ ... (44 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L125-L131` → after: `L787-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L787-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L787-L1184) · [Before (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L125-L131)

```diff
-       return (0, Fm.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, Fm.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(km).map((dm => (0, Fm.jsx)(Bm.X, {
-             active: Hm === dm,
-             onClick: () => {
+ 
+     function Zx(mm, xm) {
+       return {
+         state: mm,
+         effect: xm
+       }
+     }
+ 
+     function kx(mm) {
+       return Zx(Jx, "dragging" === mm.phase ? {
+         type: "cancel"
+       } : "pending" === mm.phase ? {
+         type: "release"
+       } : Ax)
+     }
+ 
+ ... (382 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L133-L142` → after: `L1186-L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L1186-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L1186-L1333) · [Before (L133-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L133-L142)

```diff
-             },
-             children: mm(km[dm].title)
-           }, dm))), Dm.featureFlags.usePartnerLinks && (0, Fm.jsx)(Fm.Fragment, {
-             children: (0, Fm.jsxs)(Bm.X, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
-               },
-               children: [(0, Fm.jsx)(Lm.d, {
-                 name: "arrow-up-right-from-square"
-               }), " Crazy Games"]
+             }))
+           },
+           onDragEnd: ym
+         })), [Pm, Ym, um, ym]),
+         Jm = (0, am.useMemo)((() => {
+           const mm = new WeakMap;
+           return xm => {
+             let Qm = mm.get(xm);
+             return void 0 === Qm && (Qm = tm({
+               from: "shelf",
+               badge: xm
+             }), mm.set(xm, Qm)), Qm
+           }
+         }), [tm]);
+       return {
+         shelfBadge: mm => null !== xm && null !== mm.face.unlockedAt ? Jm(mm) : void 0,
+ ... (132 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L145-L147` → after: `L1407-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L1407-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L1407-L1691) · [Before (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L145-L147)

```diff
-         }), (0, Fm.jsx)("div", {
-           className: "BloxdInformationContentWrapper",
-           children: km[Hm].content
+         });
+       return (0, dm.jsxs)("div", {
+         ref: Zm,
+         className: nm()("AchievementCabinetView", {
+           SheetOpen: qm && null !== gx
+         }),
+         children: [!bm && (0, dm.jsx)(Qx, {
+           tabs: vx,
+           onPick: yx
+         }), (0, dm.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, dm.jsxs)("div", {
+             ...Em.off(),
+             ref: Jm,
+             className: "AchievementCabinetShelvesColumn",
+             children: [sm && ex, (0, dm.jsx)("div", {
+ ... (269 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/354.js` (Changed code · before: `L149-L150` → after: `L1693-L1771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248R1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bc1fd0d5ef007a2bffe7b32f9b843a654acae90d3a534011ad224ec0f7d6f248) · [After (L1693-L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/354.js#L1693-L1771) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/354.js#L149-L150)

```diff
-           className: "BloxdInformationText",
-           children: ["SiteUsed: ", Pm.siteUsed, " | SubSiteUsed: ", Pm.subsiteUsed]
+           className: "AchievementRowBody",
+           children: [(0, em.jsx)("span", {
+             className: "AchievementRowTitle",
+             children: xm.title
+           }), (0, em.jsx)("span", {
+             className: "AchievementRowDescription",
+             children: xm.description
+           }), (0, em.jsxs)("div", {
+             className: "AchievementRowMeta",
+             children: [xm.progress && (0, em.jsx)(cm.d, {
+               value: xm.progress.value,
+               target: xm.progress.target
+             }), null !== xm.unlockedAt && (0, em.jsx)("span", {
+               children: Qm("achievements:unlockedOn", {
+                 date: (0, Km.e)(am.code, xm.unlockedAt)
+               })
+ ... (63 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/355.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/355.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de)

#### 1. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/355.js#L4)

```diff
-   45389: (mm, Hm, Um) => {
+   44972: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/355.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/355.js#L6-L7)

```diff
-       blankPhotoCode: () => Pm,
-       reportBlankPhoto: () => Lm
+       AchievementsMenuBody: () => rm,
+       AchievementsTabCount: () => Am,
+       AchievementsTabShown: () => Sm,
+       default: () => km
```

#### 3. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L9-L13` → after: `L11-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L11-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/355.js#L11-L29) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/355.js#L9-L13)

```diff
-     var dm = Um(2483),
-       xm = Um(1603),
-       Am = Um(92),
-       Dm = Um(945),
-       Bm = Um(7503);
+     Qm(42402);
+     var am = Qm(54),
+       Xm = Qm(454),
+       Om = Qm(1351),
+       nm = Qm(1469),
+       gm = Qm(1969),
+       Ym = Qm(44834),
+       cm = Qm(44831),
+       Km = Qm(44945),
+       ym = Qm(44953),
+       em = Qm(44917),
+       Fm = Qm(44955),
+       bm = Qm(44926),
+       Vm = Qm(42472),
+       Dm = Qm(44975),
+       um = Qm(39542),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L15-L16` → after: `L31-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L31-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/355.js#L31-L82) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/355.js#L15-L16)

```diff
-     function Pm(mm, Hm, Um, dm, xm) {
-       return `${mm}-${Hm}-${null===Um?"noloss":Um>=dm?"loss_photo":`loss_${(0,Bm.j)(dm-Um)}`}-${xm}`
+     function Am() {
+       var mm, xm;
+       const {
+         t: Qm,
+         selectedLanguage: am
+       } = (0, nm.A)(), {
+         claimable: Xm
+       } = (0, cm.f)(), Om = (0, cm.i)(), gm = (0, Vm.usePlayerAchievements)(Om ? null : bm.d), Ym = (0, bm.e)("loaded" === gm.status ? gm.response : null, null), Km = Om ? Xm.length : null !== (mm = null === (xm = Ym.snapshot) || void 0 === xm ? void 0 : xm.claimable.length) && v … [truncated]
+       return 0 === Km ? null : (0, tm.jsx)("span", {
+         className: "AchievementsTabCount",
+         role: "img",
+         "aria-label": Qm("achievements:toClaim", {
+           count: Km.toLocaleString(ym)
+         }),
+         children: Km > Jm ? `${Jm.toLocaleString(ym)}+` : Km.toLocaleString(ym)
+       })
+ ... (36 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/355.js` (Changed code · before: `L19-L24` → after: `L85-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7deR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-97ac08713e9261320bf387a248318f868aa240f91217a04db6166c1172a8e7de) · [After (L85-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/355.js#L85-L189) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/355.js#L19-L24)

```diff
-     function Lm(mm, Hm, Um, Bm) {
-       var Lm, Fm;
-       const hm = (0, Am.getOperatingSystem)(),
-         bm = "ios" === hm ? `ios_${(0,Dm.b)()}` : hm,
-         am = Pm(null !== (Lm = null === (Fm = (0, xm.vb)().gameRender()) || void 0 === Fm ? void 0 : Fm.renderer) && void 0 !== Lm ? Lm : "unknown", bm, Bm, Um, Hm);
-       (0, dm.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${mm} times on ${(0,Am.getBrowserName)()}, then ${Hm}`), am)
+     function om() {
+       const {
+         t: mm
+       } = (0, nm.A)();
+       return (0, tm.jsx)(um.d, {
+         className: "AchievementsMenu",
+         children: (0, tm.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, tm.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: (0, tm.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: mm("achievements:loadFailed")
+             })
+           })
+         })
+ ... (89 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/356.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/356.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9)

#### 1. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/356.js#L4)

```diff
-   46038: (mm, Hm, Um) => {
+   44981: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/356.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/356.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => Qm,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => lm,
-       chromiumMajorOf: () => sm,
-       pageGpuClass: () => pm,
-       resetStaleWebGpuOff: () => Km,
-       scheduleWebGpuOffReset: () => cm,
-       webGpuOffResetSkip: () => Nm
+       BloxdInformation: () => bm
```

#### 3. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L14-L42` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/356.js#L8-L17) · [Before (L14-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/356.js#L14-L42)

```diff
-     var dm = Um(483),
-       xm = Um(2291),
-       Am = Um(934),
-       Dm = Um(92),
-       Bm = Um(843),
-       Pm = Um(812),
-       Lm = Um(816),
-       Fm = Um(25),
-       hm = Um(807),
-       bm = Um(6637),
-       am = Um(1031),
-       km = Um(1022),
-       Rm = Um(42528);
-     const lm = {
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
- ... (13 more removed lines; see GitHub link above)
+     var am = Qm(7907),
+       Xm = Qm(1469),
+       Om = Qm(54),
+       nm = Qm(89),
+       gm = Qm(1934),
+       Ym = Qm(822),
+       cm = Qm(1835),
+       Km = Qm(1375);
+     const ym = (0, Om.lazy)((() => Promise.all([Qm.e(193), Qm.e(714)]).then((() => Qm(10970))))),
+       em = (0, Om.lazy)((() => Qm.e(196).then((() => Qm(10988)))));
```

#### 4. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L44-L86` → after: `L19-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L19-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/356.js#L19-L81) · [Before (L44-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/356.js#L44-L86)

```diff
-     function Nm(mm) {
-       if (mm.override()) return "override";
-       if (mm.heldBack()) return "webgl_holdback";
-       const Hm = mm.os();
-       if ("ios" === Hm) return "ios";
-       if ("windows" === Hm) {
-         const Hm = mm.chromiumMajor();
-         if (null !== Hm && Hm <= Im) return "win_old_chromium"
-       }
-       if (!0 === mm.stored(hm.F)) return "intel_gen9";
-       const Um = mm.stored(hm.H);
-       if (!0 === Um || mm.oldIntelSeen()) return "old_intel";
-       const dm = mm.stored(hm.C);
-       if ("string" === typeof dm || !0 === dm) return "gpu_class_verdict";
-       if (!0 === mm.stored(hm.O)) return "webgl_family";
-       const xm = mm.gpuClass();
- ... (27 more removed lines; see GitHub link above)
+     function Fm() {
+       return (0, Km.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Km.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, Km.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, Km.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, Km.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, Km.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L90-L110` → after: `L85-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L85-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/356.js#L85-L95) · [Before (L90-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/356.js#L90-L110)

```diff
-       var mm;
-       const Hm = (0, Pm.o)();
-       return "windows" === (0, Dm.getOperatingSystem)() ? null === Hm ? null : (0, Am.n)(Hm) : (0, Am.m)(null !== (mm = null === Hm || void 0 === Hm ? void 0 : Hm.vendor) && void 0 !== mm ? mm : "")
-     }
-     const Mm = 2592e6;
- 
-     function Km() {
-       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, Rm.X)(),
-           heldBack: () => am.g,
-           os: Dm.getOperatingSystem,
-           chromiumMajor: () => {
-             var mm;
-             const Hm = null === (mm = navigator.userAgentData) || void 0 === mm ? void 0 : mm.brands;
-             return sm(navigator.userAgent, Hm)
-           },
- ... (5 more removed lines; see GitHub link above)
+       const {
+         t: mm
+       } = (0, Xm.A)(), [xm, Qm] = (0, Om.useState)("partnersAndCredits"), bm = {
+         partnersAndCredits: {
+           title: nm.featureFlags.usePartnerLinks ? mm("homePage:partnersAndCredits") : mm("homePage:credits"),
+           content: (0, Km.jsxs)(Km.Fragment, {
+             children: [(0, Km.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: nm.featureFlags.usePartnerLinks ? mm("homePage:partnersAndCredits") : mm("homePage:credits")
+             }), nm.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
```

#### 6. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L112-L129` → after: `L97-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L97-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/356.js#L97-L122) · [Before (L112-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/356.js#L112-L129)

```diff
-         Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
-       const Um = Fm.f.getItem(dm.Zc);
-       if (null !== Um) return function(mm, Hm) {
-         if ("object" !== typeof mm || null === mm) return null;
-         const {
-           at: Um,
-           reset: dm
-         } = mm;
-         if (!0 !== dm || "number" !== typeof Um || !Number.isFinite(Um) || Hm - Um >= Mm) return null;
-         return `after:${(0,km.g)(Hm-Um)}`
-       }(Um, Hm);
-       const xm = !1 === Fm.f.getItem(dm.Uc) && "nostamp" === (0, km.j)(!1, Hm);
-       if (xm) {
-         let Hm;
-         try {
-           Hm = Nm(mm)
- ... (2 more removed lines; see GitHub link above)
+         bloxdIngameRules: {
+           title: mm("homePage:bloxdIngameRules"),
+           content: (0, Km.jsxs)(Km.Fragment, {
+             children: [(0, Km.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: mm("homePage:bloxdIngameRules")
+             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+           })
+         },
+         privacyPolicy: {
+           title: mm("homePage:privacyPolicy"),
+           content: (0, Km.jsx)(Om.Suspense, {
+             fallback: (0, Km.jsx)(am.d, {}),
+             children: (0, Km.jsx)(ym, {})
+           })
+         },
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/356.js` (Changed code · before: `L139-L155` → after: `L125-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-92ae296b758cd4bc3d179ae9950eeafae6b12dfb5b788d5f1162f954c6e711a9) · [After (L125-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/356.js#L125-L152) · [Before (L139-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/356.js#L139-L155)

```diff
-       return Fm.f.setItem(dm.Zc, Am), xm ? "reset" : null
-     }
-     const Qm = 2e4;
-     let qm = !1;
- 
-     function cm() {
-       qm || (qm = !0, setTimeout((() => {
-         try {
-           const mm = Km();
-           null !== mm && (0, xm.e)({
-             id: "device.webgpu_off_reset",
-             value: mm
-           })
-         } catch (mm) {
-           console.error("The WebGPU setting's off reset failed", mm)
-         }
- ... (1 more removed lines; see GitHub link above)
+       return (0, Km.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, Km.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(bm).map((am => (0, Km.jsx)(gm._, {
+             active: xm === am,
+             onClick: () => {
+               Qm(am)
+             },
+             children: mm(bm[am].title)
+           }, am))), nm.featureFlags.usePartnerLinks && (0, Km.jsx)(Km.Fragment, {
+             children: (0, Km.jsxs)(gm._, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, Km.jsx)(cm.d, {
+ ... (12 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/357.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/357.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b)

#### 1. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/357.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/357.js#L4-L6)

```diff
-   46107: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       reportOffGameLoss: () => km
+   44985: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       blankPhotoCode: () => Ym,
+       reportBlankPhoto: () => cm
```

#### 2. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L22` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/357.js#L9-L13) · [Before (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/357.js#L8-L22)

```diff
-     var dm = Um(2507),
-       xm = Um(7516),
-       Am = Um(7503),
-       Dm = Um(25),
-       Bm = Um(1197),
-       Pm = Um(6878),
-       Lm = Um(2483),
-       Fm = Um(936);
-     const hm = 5,
-       bm = "offGameLosses";
-     const am = {
-       rust_webgpu: "WebGPU",
-       rust_webgl2: "WebGL",
-       rust_webgl1: "older WebGL"
-     };
+     var am = Qm(2469),
+       Xm = Qm(1588),
+       Om = Qm(89),
+       nm = Qm(950),
+       gm = Qm(7530);
```

#### 3. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L24-L59` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/357.js#L15-L16) · [Before (L24-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/357.js#L24-L59)

```diff
-     function km(mm) {
-       var Hm;
-       const Um = (0, Bm.t)(),
-         Am = function() {
-           const mm = Dm.i.getItem(bm);
-           return "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.visit) && "number" === typeof mm.losses ? {
-             visit: mm.visit,
-             losses: mm.losses
-           } : null
-         }(),
-         km = "lost" === mm.what,
-         lm = km ? Um : null !== (Hm = null === Am || void 0 === Am ? void 0 : Am.visit) && void 0 !== Hm ? Hm : null;
-       if (null === lm) return;
-       const Im = ((null === Am || void 0 === Am ? void 0 : Am.visit) === lm ? Am.losses : 0) + (km ? 1 : 0);
-       if (km && Dm.i.setItem(bm, {
-           visit: lm,
- ... (20 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm, am, Xm) {
+       return `${mm}-${xm}-${null===Qm?"noloss":Qm>=am?"loss_photo":`loss_${(0,gm.i)(am-Qm)}`}-${Xm}`
```

#### 4. `bundles/bloxd.io/chunks/js/357.js` (Changed code · before: `L62-L63` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-8cdfacddc12a3d9040a508fa38cb0adc8137d04a0ea8db163630f893ebcdd68b) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/357.js#L19-L24) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/357.js#L62-L63)

```diff
-     function Rm(mm) {
-       return "lost" === mm.what && void 0 !== mm.browserMessage ? (0, Am.r)(!1, mm.browserMessage, "destroyed" === mm.reason) : ""
+     function cm(mm, xm, Qm, gm) {
+       var cm, Km;
+       const ym = (0, Om.getOperatingSystem)(),
+         em = "ios" === ym ? `ios_${(0,nm.c)()}` : ym,
+         Fm = Ym(null !== (cm = null === (Km = (0, Xm.vb)().gameRender()) || void 0 === Km ? void 0 : Km.renderer) && void 0 !== cm ? cm : "unknown", em, gm, Qm, xm);
+       (0, am.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${mm} times on ${(0,Om.getBrowserName)()}, then ${xm}`), Fm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/358.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/358.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786)

#### 1. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/358.js#L4)

```diff
-   54945: (mm, Hm, Um) => {
+   45620: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/358.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/358.js#L6)

```diff
-       default: () => dm
+       RESET_AFTER_PICK_MS: () => km,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => Dm,
+       chromiumMajorOf: () => tm,
+       pageGpuClass: () => Jm,
+       resetStaleWebGpuOff: () => Zm,
+       scheduleWebGpuOffReset: () => Sm,
+       webGpuOffResetSkip: () => Pm
```

#### 3. `bundles/bloxd.io/chunks/js/358.js` (Changed code · before: `L9-L63` → after: `L28-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-bdf18fd19003f332987a9064b6fee9e9141d63d249e34d75dfe7d0b4ce8e0786) · [After (L28-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/358.js#L28-L155) · [Before (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/358.js#L9-L63)

```diff
-       welcome: Um.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: Um.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: Um.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: Um.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: Um.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: Um.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: Um.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: Um.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: Um.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: Um.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: Um.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: Um.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: Um.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: Um.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: Um.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
-       blocks_placed_10000: Um.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
- ... (39 more removed lines; see GitHub link above)
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+         win_old_chromium: "skip:win_old_chromium",
+         intel_gen9: "skip:intel_gen9",
+         old_intel: "skip:old_intel",
+         gpu_class_verdict: "skip:gpu_class_verdict",
+         webgl_family: "skip:webgl_family",
+         Zc: "skip:gpu_class",
+         windows_intel_unprobed: "skip:windows_intel_unprobed",
+         windows_qualcomm: "skip:windows_qualcomm",
+         vega_igpu: "skip:vega_igpu",
+         unread: "skip:unread"
+       },
+       um = 134;
+ 
+ ... (112 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/359.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/359.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa)

#### 1. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/359.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/359.js#L4-L7)

```diff
-   55301: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       harnessPackFiles: () => Dm,
-       harnessPresetPack: () => Bm
+   45676: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       reportOffGameLoss: () => bm
```

#### 2. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L9-L15` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/359.js#L8-L17) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/359.js#L9-L15)

```diff
-     const dm = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function xm(mm) {
-       return [{
-         path: "pack.wgsl",
-         source: (await mm).default
-       }]
-     }
+     var am = Qm(2501),
+       Xm = Qm(7541),
+       Om = Qm(7530),
+       nm = Qm(32),
+       gm = Qm(1189),
+       Ym = Qm(6936),
+       cm = Qm(2469),
+       Km = Qm(941);
+     const ym = 5,
+       em = "offGameLosses";
```

#### 3. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L17-L51` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/359.js#L19-L21) · [Before (L17-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/359.js#L17-L51)

```diff
-       water: () => xm(Promise.resolve().then((function() {
-         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw mm.code = "MODULE_NOT_FOUND", mm
-       }))),
-       sway: () => xm(Promise.resolve().then((function() {
-         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw mm.code = "MODULE_NOT_FOUND", mm
-       }))),
-       crack: () => xm(Promise.resolve().then((function() {
-         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw mm.code = "MODULE_NOT_FOUND", mm
-       }))),
-       vivid: () => xm(Promise.resolve().then((function() {
-         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw mm.code = "MODULE_NOT_FOUND", mm
-       }))),
- ... (19 more removed lines; see GitHub link above)
+       rust_webgpu: "WebGPU",
+       rust_webgl2: "WebGL",
+       rust_webgl1: "older WebGL"
```

#### 4. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L55-L58` → after: `L25-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L25-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/359.js#L25-L59) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/359.js#L55-L58)

```diff
-       return "swizzle" === mm ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: dm
-       }]) : Am[mm]()
+       var xm;
+       const Qm = (0, gm.s)(),
+         Om = function() {
+           const mm = nm.i.getItem(em);
+           return "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.visit) && "number" === typeof mm.losses ? {
+             visit: mm.visit,
+             losses: mm.losses
+           } : null
+         }(),
+         bm = "lost" === mm.what,
+         Dm = bm ? Qm : null !== (xm = null === Om || void 0 === Om ? void 0 : Om.visit) && void 0 !== xm ? xm : null;
+       if (null === Dm) return;
+       const um = ((null === Om || void 0 === Om ? void 0 : Om.visit) === Dm ? Om.losses : 0) + (bm ? 1 : 0);
+       if (bm && nm.i.setItem(em, {
+           visit: Dm,
+           losses: um
+ ... (19 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/359.js` (Changed code · before: `L60-L67` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faaR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1571109ec45ce5313aa9710c6069f8bc81dca714136c59293dbecb7c5a894faa) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/359.js#L61-L63) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/359.js#L60-L67)

```diff
-     async function Bm() {
-       const [{
-         checkShaderPackPreset: mm
-       }, {
-         loadShaderPackPreset: Hm,
-         toStoredPreset: dm
-       }] = await Promise.all([Um.e(360).then((() => Um(55305))), Um.e(202).then((() => Um(11102)))]);
-       return mm(new URLSearchParams(location.search)), dm(await Hm("low"), null, "low")
+ 
+     function Vm(mm) {
+       return "lost" === mm.what && void 0 !== mm.browserMessage ? (0, Om.u)(!1, mm.browserMessage, "destroyed" === mm.reason) : ""
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/360.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/360.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99)

#### 1. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/360.js#L4)

```diff
-   55305: (mm, Hm, Um) => {
+   54682: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/360.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/360.js#L6-L7)

```diff
-       checkShaderPackPreset: () => xm,
-       parseShaderPack: () => Am
+       default: () => am
```

#### 3. `bundles/bloxd.io/chunks/js/360.js` (Changed code · before: `L9-L35` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a7cbf5979cae469891a91f23f808b95976c10759265bc0f65b8816ca02b0bc99) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/360.js#L8-L63) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/360.js#L9-L35)

```diff
-     var dm = Um(6413);
- 
-     function xm(mm) {
-       if (!mm.has("shaderPackPreset")) return;
-       if (null === (0, dm.w)(mm)) throw new Error(`Unknown shaderPackPreset "${mm.get("shaderPackPreset")}" - use ${dm.e.join(", ")}`);
-       const Hm = (0, dm.m)(mm);
-       if (void 0 !== Hm) throw new Error(`shaderPackPreset= runs its own pack: drop ${Hm}`)
-     }
- 
-     function Am(mm) {
-       var Hm;
-       const Um = mm.get("shaderPackUrl"),
-         xm = null !== (Hm = mm.get("shaderPackMode")) && void 0 !== Hm ? Hm : "strict";
-       if (null === Um) {
-         if (mm.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
- ... (11 more removed lines; see GitHub link above)
+     const am = {
+       welcome: Qm.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Qm.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Qm.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Qm.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Qm.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Qm.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Qm.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Qm.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Qm.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Qm.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Qm.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Qm.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Qm.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Qm.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Qm.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/361.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/361.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4)

#### 1. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/361.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/361.js#L4)

```diff
-   55333: (mm, Hm, Um) => {
+   55005: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/361.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/361.js#L6-L9)

```diff
-       fetchAndDecode: () => Bm,
-       gunzipped: () => Dm,
-       moduleBuild: () => Am,
-       reportDataLoadFailureLater: () => Pm
+       harnessPackFiles: () => nm,
+       harnessPresetPack: () => gm
```

#### 3. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L11-L12` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/361.js#L9-L52) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/361.js#L11-L12)

```diff
-     var dm = Um(478);
-     const xm = "[bloxd-wasm-client]";
+     const am = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function Xm(mm) {
+       return [{
+         path: "pack.wgsl",
+         source: (await mm).default
+       }]
+     }
+     const Om = {
+       water: () => Xm(Promise.resolve().then((function() {
+         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw mm.code = "MODULE_NOT_FOUND", mm
+       }))),
+       sway: () => Xm(Promise.resolve().then((function() {
+         var mm = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw mm.code = "MODULE_NOT_FOUND", mm
+       }))),
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L15-L23` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/361.js#L55-L58) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/361.js#L15-L23)

```diff
-       const Hm = {
-         wasm: "unknown",
-         client: String(dm.d)
-       };
-       try {
-         var Um;
-         Hm.wasm = null !== (Um = null === mm || void 0 === mm ? void 0 : mm.Ha()) && void 0 !== Um ? Um : Hm.wasm
-       } catch {}
-       return Hm
+       return "swizzle" === mm ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: am
+       }]) : Om[mm]()
```

#### 5. `bundles/bloxd.io/chunks/js/361.js` (Changed code · before: `L25-L67` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3de820344228ce13463853b668d0999b60a8a51ea5bb748c89b83f9e1874a3d4) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/361.js#L60-L67) · [Before (L25-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/361.js#L25-L67)

```diff
-     async function Dm(mm) {
-       if (mm.length < 2 || 31 !== mm[0] || 139 !== mm[1]) return mm;
-       if ("undefined" === typeof DecompressionStream) {
-         const {
-           ungzip: Hm
-         } = await Um.e(332).then((() => Um(43448)));
-         return Hm(mm)
-       }
-       const Hm = new Blob([mm]).stream().pipeThrough(new DecompressionStream("gzip"));
-       return new Uint8Array(await new Response(Hm).arrayBuffer())
-     }
-     async function Bm(mm, Hm) {
-       let Um;
-       try {
-         Um = await mm()
-       } catch (dm) {
- ... (27 more removed lines; see GitHub link above)
+     async function gm() {
+       const [{
+         checkShaderPackPreset: mm
+       }, {
+         loadShaderPackPreset: xm,
+         toStoredPreset: am
+       }] = await Promise.all([Qm.e(362).then((() => Qm(55009))), Qm.e(203).then((() => Qm(11086)))]);
+       return mm(new URLSearchParams(location.search)), am(await xm("low"), null, "low")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/362.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/362.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46)

#### 1. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/362.js#L4)

```diff
-   55370: (mm, Hm, Um) => {
+   55009: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/362.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/362.js#L6)

```diff
-       default: () => xd
+       checkShaderPackPreset: () => Xm,
+       parseShaderPack: () => Om
```

#### 3. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L8-L458` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/362.js#L9) · [Before (L8-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/362.js#L8-L458)

```diff
-     var dm = Um(55374),
-       xm = Um(55410),
-       Am = Um(55419),
-       Dm = Um(50),
-       Bm = Um(65),
-       Pm = Um(55439),
-       Lm = Um(55441),
-       Fm = Um(8532),
-       hm = Um(55447),
-       bm = Um(2660),
-       am = Um(55456),
-       km = Um(55469),
-       Rm = Um.n(km),
-       lm = Um(55425),
-       Im = Um(55430),
-       Nm = Um(1957),
- ... (435 more removed lines; see GitHub link above)
+     var am = Qm(6485);
```

#### 4. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L461-L474` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/362.js#L12-L15) · [Before (L461-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/362.js#L461-L474)

```diff
-       var Hm;
-       return JSON.stringify(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.map((mm => {
-         let {
-           callback: Hm,
-           state: Um,
-           runs: dm,
-           errors: xm,
-           ms: Am,
-           fresh: Dm,
-           perSecond: Bm,
-           agoMs: Pm
-         } = mm;
-         return [Hm, Um, dm, xm, RH(Am), Dm, kH(Bm), null === Pm ? null : lH(Pm)]
-       }))) && void 0 !== Hm ? Hm : null)
+       if (!mm.has("shaderPackPreset")) return;
+       if (null === (0, am.s)(mm)) throw new Error(`Unknown shaderPackPreset "${mm.get("shaderPackPreset")}" - use ${am.c.join(", ")}`);
+       const xm = (0, am.k)(mm);
+       if (void 0 !== xm) throw new Error(`shaderPackPreset= runs its own pack: drop ${xm}`)
```

#### 5. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L479-L628` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/362.js#L20-L24) · [Before (L479-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/362.js#L479-L628)

```diff
-       let {
-         source: Um,
-         now: dm
-       } = mm;
-       const {
-         activity: xm,
-         runs: Am
-       } = Um.getState();
-       return null === xm || "notStarted" === (null === (Hm = (0, FH.i)(Am)) || void 0 === Hm ? void 0 : Hm.verdict) ? null : function(mm, Hm) {
-         const Um = Math.max(1, mm.windowMs / 1e3);
-         return mm.callbacks.filter((mm => {
-           let {
-             callback: Hm
-           } = mm;
-           return Hm !== bH.j
-         })).map((mm => {
- ... (134 more removed lines; see GitHub link above)
+       const Qm = mm.get("shaderPackUrl"),
+         Xm = null !== (xm = mm.get("shaderPackMode")) && void 0 !== xm ? xm : "strict";
+       if (null === Qm) {
+         if (mm.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 6. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L630-L935` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/362.js#L26-L31) · [Before (L630-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/362.js#L630-L935)

```diff
-       return jm.b.set(Pm, !0)
-     }
- 
-     function TH(mm) {
-       return tm.H.define({
-         create: Hm => uH(Hm, mm),
-         update: (Hm, Um) => Um.state.field(jH) !== Um.startState.field(jH, !1) || Um.docChanged || (0, em.hb)(Um.state) !== (0, em.hb)(Um.startState) ? uH(Um.state, mm) : Hm,
-         provide: mm => jm.e.KH.from(mm)
-       })
-     }
-     var eH = Um(55401);
-     const SH = "#e45649",
-       rH = "#383a42",
-       gH = "#696c77",
-       yH = "#986801",
-       EH = "#e5e5e6",
- ... (290 more removed lines; see GitHub link above)
+       if ("lite" !== mm.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
+       if (! function(mm) {
+           return "strict" === mm || "allow" === mm
+         }(Xm)) throw new Error(`Unknown shaderPackMode "${Xm}" - use strict or allow`);
+       const Om = (0, am.m)(mm);
+       if (void 0 !== Om) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${Om.trim()}`);
```

#### 7. `bundles/bloxd.io/chunks/js/362.js` (Changed code · before: `L937-L939` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-95470b4a0c2e632e06ad83e8da88a3dc7493bcad4d81ce89300cebe09ceeae46) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/362.js#L33-L34) · [Before (L937-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/362.js#L937-L939)

```diff
-         line: mm.slice(0, Am).split("\n").length,
-         index: Am,
-         end: Am + xm[0][0].length
+         url: Qm,
+         mode: Xm
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/363.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/363.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a)

#### 1. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L12` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L4-L9) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L4-L12)

```diff
-   55374: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => oH,
-       e: () => cH,
-       f: () => sH,
-       j: () => Pm,
-       k: () => zH,
-       l: () => Lm,
-       p: () => aH
+   55031: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       fetchAndDecode: () => gm,
+       gunzipped: () => nm,
+       moduleBuild: () => Om,
+       reportDataLoadFailureLater: () => Ym
```

#### 2. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L14963` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L11-L12) · [Before (L14-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L14-L14963)

```diff
-     var dm = Um(55379),
-       xm = Um(55381),
-       Am = Um(55389);
-     class Dm {
-       constructor(mm, Hm, Um, dm) {
-         this.state = mm, this.pos = Hm, this.explicit = Um, this.view = dm, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(mm) {
-         let Hm = (0, Am.hb)(this.state).resolveInner(this.pos, -1);
-         for (; Hm && mm.indexOf(Hm.name) < 0;) Hm = Hm.parent;
-         return Hm ? {
-           from: Hm.from,
-           to: this.pos,
-           text: this.state.sliceDoc(Hm.from, this.pos),
-           type: Hm.type
-         } : null
- ... (14934 more removed lines; see GitHub link above)
+     var am = Qm(451);
+     const Xm = "[bloxd-wasm-client]";
```

#### 3. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L14966-L15223` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L15-L17) · [Before (L14966-L15223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L14966-L15223)

```diff
-       let Hm = Object.create(null);
-       for (let Um in mm) {
-         let dm = mm[Um];
-         Array.isArray(dm) || (dm = [dm]);
-         for (let mm of Um.split(" "))
-           if (mm) {
-             let Um = [],
-               xm = 2,
-               Am = mm;
-             for (let Hm = 0;;) {
-               if ("..." == Am && Hm > 0 && Hm + 3 == mm.length) {
-                 xm = 1;
-                 break
-               }
-               let dm = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(Am);
-               if (!dm) throw new RangeError("Invalid path: " + mm);
- ... (242 more removed lines; see GitHub link above)
+       const xm = {
+         wasm: "unknown",
+         client: String(am.c)
```

#### 4. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15225-L15370` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L19-L23) · [Before (L15225-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15225-L15370)

```diff
-     for (let Cm in Zm) {
-       let mm = Zm[Cm];
-       mm instanceof Am && (mm.name = Cm)
-     }
-     hm([{
-       tag: Zm.link,
-       class: "tok-link"
-     }, {
-       tag: Zm.heading,
-       class: "tok-heading"
-     }, {
-       tag: Zm.emphasis,
-       class: "tok-emphasis"
-     }, {
-       tag: Zm.strong,
-       class: "tok-strong"
- ... (130 more removed lines; see GitHub link above)
+       try {
+         var Qm;
+         xm.wasm = null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.Ye()) && void 0 !== Qm ? Qm : xm.wasm
+       } catch {}
+       return xm
```

#### 5. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15372-L15440` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L25-L31) · [Before (L15372-L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15372-L15440)

```diff
-     const Rm = 50;
- 
-     function lm(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm.selection.ub,
-         dm = Um.map((mm => km(Hm, mm.from).block));
-       if (!dm.every((mm => mm))) return null;
-       let xm = Um.map(((mm, Um) => function(mm, Hm, Um, dm) {
-         let xm, Am, {
-             open: Dm,
-             close: Bm
-           } = Hm,
-           Pm = mm.sliceDoc(Um - Rm, Um),
-           Lm = mm.sliceDoc(dm, dm + Rm),
-           Fm = /\s*$/.exec(Pm)[0].length,
-           hm = /^\s*/.exec(Lm)[0].length,
-           bm = Pm.length - Fm;
- ... (53 more removed lines; see GitHub link above)
+     async function nm(mm) {
+       if (mm.length < 2 || 31 !== mm[0] || 139 !== mm[1]) return mm;
+       if ("undefined" === typeof DecompressionStream) {
+         const {
+           ungzip: xm
+         } = await Qm.e(334).then((() => Qm(43068)));
+         return xm(mm)
```

#### 6. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15442` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L33-L34) · [Before (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15442)

```diff
-       return null
+       const xm = new Blob([mm]).stream().pipeThrough(new DecompressionStream("gzip"));
+       return new Uint8Array(await new Response(xm).arrayBuffer())
```

#### 7. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15444-L15492` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L36-L40) · [Before (L15444-L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15444-L15492)

```diff
- 
-     function Im(mm, Hm) {
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hm.selection.ub,
-         dm = [],
-         xm = -1;
-       mm: for (let {
-           from: Am,
-           to: Dm
-         }
-         of Um) {
-         let mm, Um = dm.length,
-           Bm = 1e9;
-         for (let Pm = Am; Pm <= Dm;) {
-           let Um = Hm.doc.lineAt(Pm);
-           if (void 0 == mm && (mm = km(Hm, Um.from).line, !mm)) continue mm;
-           if (Um.from > xm && (Am == Dm || Dm > Um.from)) {
- ... (33 more removed lines; see GitHub link above)
+     async function gm(mm, xm) {
+       let Qm;
+       try {
+         Qm = await mm()
+       } catch (am) {
```

#### 8. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15494-L15495` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L42-L43) · [Before (L15494-L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15494-L15495)

```diff
-           changes: Um,
-           selection: Hm.selection.map(Um, 1)
+           stage: "fetch",
+           error: am
```

#### 9. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15498-L15514` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L46-L49) · [Before (L15498-L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15498-L15514)

```diff
-       if (1 != mm && dm.some((mm => mm.comment >= 0))) {
-         let mm = [];
-         for (let {
-             line: Hm,
-             comment: Um,
-             token: xm
-           }
-           of dm)
-           if (Um >= 0) {
-             let dm = Hm.from + Um,
-               Am = dm + xm.length;
-             " " == Hm.text[Am - Hm.from] && Am++, mm.push({
-               from: dm,
-               to: Am
-             })
-           } return {
- ... (1 more removed lines; see GitHub link above)
+       try {
+         return xm(Qm) ? null : {
+           stage: "decode",
+           error: null
```

#### 10. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15516-L15583` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L51) · [Before (L15516-L15583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15516-L15583)

```diff
-       }
-       return null
-     }
-     const Nm = Dm.c.define(),
-       sm = Dm.c.define(),
-       pm = Dm.o.define(),
-       Mm = Dm.o.define({
-         combine: mm => (0, Dm.V)(mm, {
-           minDepth: 100,
-           newGroupDelay: 500,
-           joinToEvent: (mm, Hm) => Hm
-         }, {
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (mm, Hm) => (Um, dm) => mm(Um, dm) || Hm(Um, dm)
-         })
- ... (52 more removed lines; see GitHub link above)
+       } catch (am) {
```

#### 11. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15585-L15598` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L53-L54) · [Before (L15585-L15598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15585-L15598)

```diff
-           changes: null === (mm = this.changes) || void 0 === mm ? void 0 : mm.toJSON(),
-           mapped: null === (Hm = this.mapped) || void 0 === Hm ? void 0 : Hm.toJSON(),
-           startSelection: null === (Um = this.startSelection) || void 0 === Um ? void 0 : Um.toJSON(),
-           selectionsAfter: this.selectionsAfter.map((mm => mm.toJSON()))
-         }
-       }
-       static fromJSON(mm) {
-         return new jm(mm.changes && Dm.ChangeSet.fromJSON(mm.changes), [], mm.mapped && Dm.e.fromJSON(mm.mapped), mm.startSelection && Dm.j.fromJSON(mm.startSelection), mm.selectionsAfter.map(Dm.j.fromJSON))
-       }
-       static fromTransaction(mm, Hm) {
-         let Um = nm;
-         for (let dm of mm.startState.facet(pm)) {
-           let Hm = dm(mm);
-           Hm.length && (Um = Um.concat(Hm))
+           stage: "decode",
+           error: am
```

#### 12. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L15608-L16121` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L60) · [Before (L15608-L16121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L15608-L16121)

```diff
-       let xm = Hm + 1 > Um + 20 ? Hm - Um - 1 : 0,
-         Am = mm.slice(xm, Hm);
-       return Am.push(dm), Am
-     }
- 
-     function Cm(mm, Hm) {
-       return mm.length ? Hm.length ? mm.concat(Hm) : mm : Hm
-     }
-     const nm = [],
-       om = 200;
- 
-     function zm(mm, Hm) {
-       if (mm.length) {
-         let Um = mm[mm.length - 1],
-           dm = Um.selectionsAfter.slice(Math.max(0, Um.selectionsAfter.length - om));
-         return dm.length && dm[dm.length - 1].eq(Hm) ? mm : (dm.push(Hm), Zm(mm, mm.length - 1, 1e9, Um.setSelAfter(dm)))
- ... (498 more removed lines; see GitHub link above)
+       Promise.all([Qm.e(107), Qm.e(310), Qm.e(153), Qm.e(173)]).then((() => Qm(42237))).then((Qm => {
```

#### 13. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16123-L16124` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L62) · [Before (L16123-L16124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L16123-L16124)

```diff
-           state: Um,
-           dispatch: dm
+           reportDataLoadFailure: Xm
```

#### 14. `bundles/bloxd.io/chunks/js/363.js` (Changed code · before: `L16126-L16184` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69aR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a740d664e00972c8ff948fac282936402ca649f89f738d2dcc9d96cbf65ce69a) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/363.js#L64-L66) · [Before (L16126-L16184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/363.js#L16126-L16184)

```diff
-         if (Um.readOnly) return !1;
-         let xm = Um.changeByRange((Hm => {
-           let {
-             from: dm,
-             to: xm
-           } = Hm, Am = Um.doc.lineAt(dm), Bm = !mm && dm == xm && function(mm, Hm) {
-             if (/\(\)|\[\]|\{\}/.test(mm.sliceDoc(Hm - 1, Hm + 1))) return {
-               from: Hm,
-               to: Hm
-             };
-             let Um, dm = (0, Pm.hb)(mm).resolveInner(Hm),
-               xm = dm.childBefore(Hm),
-               Am = dm.childAfter(Hm);
-             return xm && Am && xm.to <= Hm && Am.from >= Hm && (Um = xm.type.prop(Lm.i.closedBy)) && Um.indexOf(Am.name) > -1 && mm.doc.lineAt(xm.to).from == mm.doc.lineAt(Am.from).from && !/\S/.test(mm.sliceDoc(xm.to, Am.from)) ? {
-               from: xm.to,
-               to: Am.from
- ... (43 more removed lines; see GitHub link above)
+         Xm(mm, xm, am, Om)
+       }), (xm => {
+         console.warn(`${Xm} ${mm} didn't load, and the report couldn't be sent`, am.error, xm)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/364.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/364.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e)

#### 1. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L4-L28)

```diff
-   55379: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => sH,
-       e: () => nm,
-       ChangeSet: () => om,
-       i: () => ZH,
-       j: () => gm,
-       m: () => zH,
-       o: () => Vm,
-       p: () => Cm,
-       t: () => AH,
-       A: () => gH,
-       x: () => yH,
-       C: () => uH,
-       E: () => KH,
-       H: () => im,
- ... (9 more removed lines; see GitHub link above)
+   55069: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       default: () => Oa
```

#### 2. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L30-L40` → after: `L8-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L8-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L8-L60) · [Before (L30-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L30-L40)

```diff
-     let dm = [],
-       xm = [];
- 
-     function Am(mm) {
-       if (mm < 768) return !1;
-       for (let Hm = 0, Um = dm.length;;) {
-         let Am = Hm + Um >> 1;
-         if (mm < dm[Am]) Um = Am;
-         else {
-           if (!(mm >= xm[Am])) return !0;
-           Hm = Am + 1
+     var am = Qm(55078),
+       Xm = Qm(55119),
+       Om = Qm(55123),
+       nm = Qm(54),
+       gm = Qm(63),
+       Ym = Qm(55142),
+       cm = Qm(55150),
+       Km = Qm(8491),
+       ym = Qm(55154),
+       em = Qm(2653),
+       Fm = Qm(55161),
+       bm = Qm(55175),
+       Vm = Qm.n(bm),
+       Dm = Qm(55132),
+       um = Qm(55139),
+       Pm = Qm(1949),
+ ... (37 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L42` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L62-L71) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L42)

```diff
-         if (Hm == Um) return !1
+         return mm
+       }
+       eq(mm) {
+         return this.colour === mm.colour && this.playerName === mm.playerName && this.showName === mm.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
```

#### 4. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L47-L52` → after: `L177-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L177-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L177-L212) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L47-L52)

```diff
-       return mm >= 127462 && mm <= 127487
-     }(() => {
-       let mm = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let Hm = 0, Um = 0; Hm < mm.length; Hm++)(Hm % 2 ? xm : dm).push(Um += mm[Hm])
-     })();
-     const Bm = 8205;
+       return mm.field(mx)
+     }
+     const ax = dm.J.define(),
+       Xx = ["CodeLineFlash", "CodeLineFlashAgain"].map((mm => sm.c.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${mm} 1500ms ease-out`
+         }
+       }))),
+       Ox = [dm.K.define({
+         create: () => sm.c.none,
+         update(mm, xm) {
+           let Qm = mm.map(xm.changes);
+           for (const am of xm.effects)
+             if (am.is(ax)) {
+               const mm = Xx[Qm.iter().value === Xx[0] ? 1 : 0];
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L55` → after: `L215-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L215-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L215-L286) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L55)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? Lm : Fm)(mm, Hm, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       const Qm = (0, nm.useRef)(null);
+       (0, nm.useEffect)((() => {
+         var mm;
+         (null === (mm = Qm.current) || void 0 === mm ? void 0 : mm.path) !== xm && (Qm.current = null)
+       }), [xm]);
+       const am = mm => {
+         var am;
+         const Xm = Qm.current;
+         if (null === mm || void 0 === mm || !mm.dom.isConnected || !Xm || Xm.path !== xm) return;
+         Qm.current = null;
+         const {
+           RK: nm
+         } = Xm;
+         if (nm && null !== nm.text && performance.now() - nm.at < nx) {
+           const xm = function(mm, xm) {
+             if (mm === xm) return null;
+ ... (56 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L58-L74` → after: `L291-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L291-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L291-L353) · [Before (L58-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L58-L74)

```diff
-     function Lm(mm, Hm, Um) {
-       if (Hm == mm.length) return Hm;
-       Hm && bm(mm.charCodeAt(Hm)) && am(mm.charCodeAt(Hm - 1)) && Hm--;
-       let dm = hm(mm, Hm);
-       for (Hm += km(dm); Hm < mm.length;) {
-         let xm = hm(mm, Hm);
-         if (dm == Bm || xm == Bm || Um && Am(xm)) Hm += km(xm), dm = xm;
-         else {
-           if (!Dm(xm)) break;
-           {
-             let Um = 0,
-               dm = Hm - 2;
-             for (; dm >= 0 && Dm(hm(mm, dm));) Um++, dm -= 2;
-             if (Um % 2 == 0) break;
-             Hm += 2
-           }
- ... (1 more removed lines; see GitHub link above)
+     function cx(mm, xm) {
+       const {
+         t: Qm
+       } = (0, vx.A)();
+       (0, km.d)("CodeEditorInsertText", (am => {
+         let {
+           text: Xm,
+           focus: Om
+         } = am;
+         const nm = mm.current,
+           gm = null !== nm && void 0 !== nm && nm.dom.isConnected ? function(mm, xm) {
+             if (!Qx(mm)) return null;
+             const {
+               from: Qm,
+               to: am
+             } = mm.selection.main, Xm = Qm + xm.length;
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L76` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L355-L357) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L76)

```diff
-       return Hm
+       if ("FunctionDeclaration" === mm.name || "VariableDeclaration" === mm.name) return mm.getChildren("VariableDefinition");
+       const Xm = "ExpressionStatement" === mm.name ? null === (Qm = mm.getChild("AssignmentExpression")) || void 0 === Qm ? void 0 : Qm.firstChild : null;
+       return "VariableName" === (null === Xm || void 0 === Xm ? void 0 : Xm.name) ? [Xm] : "MemberExpression" === (null === Xm || void 0 === Xm ? void 0 : Xm.name) && "globalThis." === xm(Xm.from, Xm.from + 11) && Xm.lastChild ? [Xm.lastChild] : []
```

#### 8. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L79-L83` → after: `L362-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L362-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L362-L377) · [Before (L79-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L79-L83)

```diff
-     function Fm(mm, Hm, Um) {
-       for (; Hm > 0;) {
-         let dm = Lm(mm, Hm - 2, Um);
-         if (dm < Hm) return dm;
-         Hm--
+     function bx(mm) {
+       return mm >= 10 ? 5 * Math.round(mm / 5) : Math.max(1, Math.round(mm))
+     }
+ 
+     function Vx(mm) {
+       return mm < 10 ? Math.round(10 * mm) / 10 : mm < 1e3 ? Math.round(mm) : 100 * Math.round(mm / 100)
+     }
+ 
+     function Dx(mm) {
+       const xm = Math.floor(mm / 1e3);
+       return xm < 60 ? {
+         unit: "s",
+         count: xm
+       } : {
+         unit: "min",
+         count: Math.floor(xm / 60)
```

#### 9. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L89-L92` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L384) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L89-L92)

```diff
-       let Um = mm.charCodeAt(Hm);
-       if (!am(Um) || Hm + 1 == mm.length) return Um;
-       let dm = mm.charCodeAt(Hm + 1);
-       return bm(dm) ? dm - 56320 + (Um - 55296 << 10) + 65536 : Um
+       return (0, vx.u)(Px.g.get().getCurrentLanguageCode(), mm, xm)
```

#### 10. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L95-L96` → after: `L387-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L387-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L387-L441) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L95-L96)

```diff
-     function bm(mm) {
-       return mm >= 56320 && mm < 57344
+     function Jx() {
+       return Px.g.get().getCurrentLanguageCode() === Px.d.ENGLISH ? ux.n : new Map
+     }
+ 
+     function Ax(mm, xm) {
+       let {
+         agoMs: Qm
+       } = mm;
+       if (null === Qm || Qm < 1e3) return xm("codeEditorWhatRan:justNow");
+       const {
+         unit: am,
+         count: Xm
+       } = Dx(Qm);
+       return xm("s" === am ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(Xm)
+       })
+ ... (39 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L100` → after: `L462-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L462-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L462-L475) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L100)

```diff
-       return mm >= 55296 && mm < 56320
+       var xm;
+       return JSON.stringify(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.map((mm => {
+         let {
+           callback: xm,
+           state: Qm,
+           runs: am,
+           errors: Xm,
+           ms: Om,
+           fresh: nm,
+           perSecond: gm,
+           agoMs: Ym
+         } = mm;
+         return [xm, Qm, am, Xm, Vx(Om), nm, bx(gm), null === Ym ? null : Dx(Ym)]
+       }))) && void 0 !== xm ? xm : null)
```

#### 12. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L104` → after: `L479-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L479-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L479-L518) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L104)

```diff
-       return mm < 65536 ? 1 : 2
+       var xm;
+       let {
+         source: Qm,
+         now: am
+       } = mm;
+       const {
+         activity: Xm,
+         runs: Om
+       } = Qm.getState();
+       return null === Xm || "notStarted" === (null === (xm = (0, Kx.h)(Om)) || void 0 === xm ? void 0 : xm.verdict) ? null : function(mm, xm) {
+         const Qm = Math.max(1, mm.windowMs / 1e3);
+         return mm.callbacks.filter((mm => {
+           let {
+             callback: xm
+           } = mm;
+           return xm !== ex.h
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L106-L138` → after: `L520-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L520-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L520-L528) · [Before (L106-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L106-L138)

```diff
-     class Rm {
-       lineAt(mm) {
-         if (mm < 0 || mm > this.length) throw new RangeError(`Invalid position ${mm} in document of length ${this.length}`);
-         return this.lineInner(mm, !1, 1, 0)
-       }
-       line(mm) {
-         if (mm < 1 || mm > this.lines) throw new RangeError(`Invalid line number ${mm} in ${this.lines}-line document`);
-         return this.lineInner(mm, !0, 1, 0)
-       }
-       replace(mm, Hm, Um) {
-         [mm, Hm] = qm(this, mm, Hm);
-         let dm = [];
-         return this.decompose(0, mm, dm, 2), Um.length && Um.decompose(0, Um.length, dm, 3), this.decompose(Hm, this.length, dm, 1), Im.from(dm, this.length - (Hm - mm) + Um.length)
-       }
-       append(mm) {
-         return this.replace(this.length, this.length, mm)
- ... (17 more removed lines; see GitHub link above)
+ 
+     function hx(mm) {
+       return sm.l.fromClass(class {
+         constructor(xm) {
+           this.view = xm, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Gx(xm.state.field(sx)), this.unsubscribe = mm.source.subscribe((() => {
+             this.refresh()
+           })), this.clock = window.setInterval((() => {
+             this.refresh()
+           }), Tx)
```

#### 14. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L140-L154` → after: `L530-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L530-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L530-L537) · [Before (L140-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L140-L154)

```diff
-       }
-       iter() {
-         return new pm(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1)
-       }
-       iterRange(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length;
-         return new Mm(this, mm, Hm)
-       }
-       iterLines(mm, Hm) {
-         let Um;
-         if (null == mm) Um = this.iter();
-         else {
-           null == Hm && (Hm = this.lines + 1);
-           let dm = this.line(mm).from;
-           Um = this.iterRange(dm, Math.max(dm, Hm == this.lines + 1 ? this.length : Hm <= 1 ? 0 : this.line(Hm - 1).to))
+         refresh() {
+           let xm = fx(mm);
+           const Qm = this.view.state.field(sx);
+           null === xm && null !== Qm ? (this.clearedAt ??= mm.now(), mm.now() - this.clearedAt < rx && (xm = Qm)) : this.clearedAt = null;
+           const am = Gx(xm);
+           am !== this.shown && (this.shown = am, this.view.dispatch({
+             effects: dx.of(xm)
+           }))
```

#### 15. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L156-L159` → after: `L539-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L539-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L539-L546) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L156-L159)

```diff
-         return new Km(Um)
-       }
-       toString() {
-         return this.sliceString(0)
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
+         }
+       })
+     }
+     class Ux extends sm.p {
+       constructor(mm, xm) {
+         super(), this.text = mm, this.className = xm
```

#### 16. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L161-L163` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L548-L549) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L161-L163)

```diff
-       toJSON() {
-         let mm = [];
-         return this.flatten(mm), mm
+       eq(mm) {
+         return mm.text === this.text && mm.className === this.className
```

#### 17. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L165-L168` → after: `L551-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L551-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L551-L553) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L165-L168)

```diff
-       constructor() {}
-       static of (mm) {
-         if (0 == mm.length) throw new RangeError("A document must have at least one line");
-         return 1 != mm.length || mm[0] ? mm.length <= 32 ? new lm(mm) : Im.from(lm.split(mm, [])) : Rm.empty
+       toDOM() {
+         const mm = document.createElement("span");
+         return mm.className = this.className, mm.textContent = this.text, mm
```

#### 18. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L171-L178` → after: `L556-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L556-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L556-L558) · [Before (L171-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L171-L178)

```diff
-     class lm extends Rm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(mm) {
-           let Hm = -1;
-           for (let Um of mm) Hm += Um.length + 1;
-           return Hm
-         }(mm);
-         super(), this.text = mm, this.length = Hm
+     class Nx extends sm.p {
+       constructor(mm, xm) {
+         super(), this.title = mm, this.text = xm
```

#### 19. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L180-L181` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L560-L561) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L180-L181)

```diff
-       get lines() {
-         return this.text.length
+       eq(mm) {
+         return mm.title === this.title && mm.text === this.text
```

#### 20. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L183-L184` → after: `L563-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L563-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L563-L567) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L183-L184)

```diff
-       get children() {
-         return null
+       toDOM() {
+         const mm = document.createElement("div");
+         mm.className = "WhatRanWaitingBox";
+         const xm = document.createElement("strong");
+         return xm.textContent = this.title, mm.append(xm, ` ${this.text}`), mm
```

#### 21. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L186-L191` → after: `L569-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L569-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L569-L594) · [Before (L186-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L186-L191)

```diff
-       lineInner(mm, Hm, Um, dm) {
-         for (let xm = 0;; xm++) {
-           let Am = this.text[xm],
-             Dm = dm + Am.length;
-           if ((Hm ? Um : Dm) >= mm) return new Qm(dm, Dm, Um, Am);
-           dm = Dm + 1, Um++
+     }
+ 
+     function wx(mm) {
+       let {
+         state: xm,
+         fresh: Qm,
+         errors: am
+       } = mm;
+       return `WhatRan-${xm}${Qm?" WhatRanFresh":""}${am>0?" WhatRanErrors":""}`
+     }
+ 
+     function Ix(mm, xm) {
+       let {
+         translate: Qm,
+         plainWords: am
+       } = xm;
+ ... (10 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L193-L221` → after: `L596-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L596-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L596-L628) · [Before (L193-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L193-L221)

```diff
-       }
-       decompose(mm, Hm, Um, dm) {
-         let xm = mm <= 0 && Hm >= this.length ? this : new lm(sm(this.text, mm, Hm), Math.min(Hm, this.length) - Math.max(0, mm));
-         if (1 & dm) {
-           let mm = Um.pop(),
-             Hm = Nm(xm.text, mm.text.slice(), 0, xm.length);
-           if (Hm.length <= 32) Um.push(new lm(Hm, mm.length + xm.length));
-           else {
-             let mm = Hm.length >> 1;
-             Um.push(new lm(Hm.slice(0, mm)), new lm(Hm.slice(mm)))
-           }
-         } else Um.push(xm)
-       }
-       replace(mm, Hm, Um) {
-         if (!(Um instanceof lm)) return super.replace(mm, Hm, Um);
-         [mm, Hm] = qm(this, mm, Hm);
- ... (13 more removed lines; see GitHub link above)
+         of
+         function(mm, xm, Qm) {
+           const am = new Map;
+           for (let Xm = mm.topNode.firstChild; null !== Xm; Xm = Xm.nextSibling)
+             for (const mm of yx(Xm, xm)) {
+               const Om = xm(mm.from, mm.to);
+               Qm.has(Om) && (am.delete(Om), am.set(Om, {
+                 callback: Om,
+                 from: Xm.from,
+                 to: Xm.to
+               }))
+             }
+           return [...am.values()]
+         }((0, Bm.gb)(mm), nm, new Set(Om.keys()))) {
+         const xm = Om.get(cm),
+           am = wx(xm),
+ ... (17 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L238-L258` → after: `L633-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L633-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L633-L718) · [Before (L238-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L238-L258)

```diff
-     class Im extends Rm {
-       constructor(mm, Hm) {
-         super(), this.children = mm, this.length = Hm, this.lines = 0;
-         for (let Um of mm) this.lines += Um.lines
-       }
-       lineInner(mm, Hm, Um, dm) {
-         for (let xm = 0;; xm++) {
-           let Am = this.children[xm],
-             Dm = dm + Am.length,
-             Bm = Um + Am.lines - 1;
-           if ((Hm ? Bm : Dm) >= mm) return Am.lineInner(mm, Hm, Um, dm);
-           dm = Dm + 1, Um = Bm + 1
-         }
-       }
-       decompose(mm, Hm, Um, dm) {
-         for (let xm = 0, Am = 0; Am <= Hm && xm < this.children.length; xm++) {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function Ex(mm) {
+       return dm.K.define({
+         create: xm => Ix(xm, mm),
+         update: (xm, Qm) => Qm.state.field(sx) !== Qm.startState.field(sx, !1) || Qm.docChanged || (0, Bm.gb)(Qm.state) !== (0, Bm.gb)(Qm.startState) ? Ix(Qm.state, mm) : xm,
+         provide: mm => sm.g.hx.from(mm)
+       })
+     }
+     var Bx = Qm(55115);
+     const px = "#e45649",
+       lx = "#383a42",
+       Mx = "#696c77",
+       ix = "#986801",
+       Wx = "#e5e5e6",
+       jx = "#fafafa",
+       qx = "#eaeaeb",
+ ... (70 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L262-L273` → after: `L721-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L721-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L721-L824) · [Before (L262-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L262-L273)

```diff
-       }
-       replace(mm, Hm, Um) {
-         if ([mm, Hm] = qm(this, mm, Hm), Um.lines < this.lines)
-           for (let dm = 0, xm = 0; dm < this.children.length; dm++) {
-             let Am = this.children[dm],
-               Dm = xm + Am.length;
-             if (mm >= xm && Hm <= Dm) {
-               let Bm = Am.replace(mm - xm, Hm - xm, Um),
-                 Pm = this.lines - Am.lines + Bm.lines;
-               if (Bm.lines < Pm >> 4 && Bm.lines > Pm >> 6) {
-                 let xm = this.children.slice();
-                 return xm[dm] = Bm, new Im(xm, this.length - (Hm - mm) + Um.length)
+       }, {
+         dark: !1
+       }),
+       Cx = Bm.d.define([{
+         tag: Bx.k.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [Bx.k.name, Bx.k.deleted, Bx.k.character, Bx.k.propertyName, Bx.k.macroName],
+         color: px
+       }, {
+         tag: [Bx.k.function(Bx.k.variableName), Bx.k.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [Bx.k.color, Bx.k.constant(Bx.k.name), Bx.k.standard(Bx.k.name)],
+         color: ix
+       }, {
+ ... (88 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L275` → after: `L826-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L826-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L826-L849) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L275)

```diff
-               return super.replace(xm, Dm, Bm)
+               of aQ) {
+               if (!Qm && "explain" !== Xm) continue;
+               const nm = document.createElement("button");
+               nm.type = "button", nm.textContent = Om, "change" !== Xm && (nm.title = mQ.d, nm.dataset.asksAi = "true"), nm.addEventListener("mousedown", (mm => {
+                 mm.preventDefault()
+               })), nm.addEventListener("click", (() => {
+                 const Qm = mm.state.selection.main;
+                 if (Qm.empty) return;
+                 const am = {
+                   action: Xm,
+                   path: xm,
+                   fromLine: mm.state.doc.lineAt(Qm.from).number,
+                   toLine: mm.state.doc.lineAt(Qm.to > Qm.from && mm.state.doc.lineAt(Qm.to).from === Qm.to ? Qm.to - 1 : Qm.to).number,
+                   text: mm.state.sliceDoc(Qm.from, Qm.to)
+                 };
+                 hm.k.LK("WorldCodeAiSelection", am), mm.dispatch({
+ ... (8 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L317-L323` → after: `L853-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L853-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L853-L861) · [Before (L317-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L317-L323)

```diff
-         let dm = Math.max(32, Um >> 5),
-           xm = dm << 1,
-           Am = dm >> 1,
-           Dm = [],
-           Bm = 0,
-           Pm = -1,
-           Lm = [];
+       }(Qm, mm, xm)))]
+     }
+     var OQ = Qm(42996);
+     const nQ = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
+       gQ = {
+         n: "\n",
+         t: "\t",
+         r: "\r"
+       };
```

#### 27. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L325-L330` → after: `L863-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L863-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L863-L880) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L325-L330)

```diff
-         function Fm(mm) {
-           let Hm;
-           if (mm.lines > xm && mm instanceof Im)
-             for (let Um of mm.children) Fm(Um);
-           else mm.lines > Am && (Bm > Am || !Bm) ? (hm(), Dm.push(mm)) : mm instanceof lm && Bm && (Hm = Lm[Lm.length - 1]) instanceof lm && mm.lines + Hm.lines <= 32 ? (Bm += mm.lines, Pm += mm.length + 1, Lm[Lm.length - 1] = new lm(Hm.text.concat(mm.text), Hm.length + 1 + mm.le … [truncated]
-         }
+     function YQ(mm, xm) {
+       const Qm = mm[xm];
+       let am = "",
+         Xm = !1,
+         Om = xm + 1;
+       for (; Om < mm.length && mm[Om] !== Qm && ("`" === Qm || "\n" !== mm[Om]);)
+         if ("\\" !== mm[Om]) "`" === Qm && "$" === mm[Om] && "{" === mm[Om + 1] && (Xm = !0), Xm || (am += mm[Om]), Om++;
+         else {
+           var nm;
+           const xm = null !== (nm = mm[Om + 1]) && void 0 !== nm ? nm : "";
+           var gm;
+           Xm || (am += null !== (gm = gQ[xm]) && void 0 !== gm ? gm : xm), Om += 2
+         } return {
+         end: Om + 1,
+         text: am,
+         dynamic: Xm
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L332-L333` → after: `L882-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L882-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L882-L919) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L332-L333)

```diff
-         function hm() {
-           0 != Bm && (Dm.push(1 == Lm.length ? Lm[0] : Im.from(Lm, Pm)), Pm = -1, Bm = Lm.length = 0)
+     function vQ(mm) {
+       const xm = [],
+         Qm = new Map,
+         am = [];
+       let Xm = 1,
+         Om = 0;
+       for (; Om < mm.length;) {
+         const gm = mm[Om];
+         if ("\n" === gm) Xm++, Om++;
+         else if ("/" === gm && "/" === mm[Om + 1]) Om = mm.indexOf("\n", Om), Om = -1 === Om ? mm.length : Om;
+         else if ("/" === gm && "*" === mm[Om + 1]) {
+           const xm = mm.indexOf("*/", Om + 2),
+             Qm = -1 === xm ? mm.length : xm + 2;
+           Xm += mm.slice(Om, Qm).split("\n").length - 1, Om = Qm
+         } else if ("'" === gm || '"' === gm || "`" === gm) {
+           const {
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L335-L336` → after: `L921-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L921-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L921-L925) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L335-L336)

```diff
-         for (let bm of mm) Fm(bm);
-         return hm(), 1 == Dm.length ? Dm[0] : new Im(Dm, Hm)
+       }
+       return {
+         code: mm,
+         logCalls: xm,
+         closingBrace: Qm
```

#### 30. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L341-L346` → after: `L930-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L930-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L930-L940) · [Before (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L341-L346)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let xm = 0, Am = 0, Dm = !0; Am < mm.length && xm <= dm; Am++) {
-         let Bm = mm[Am],
-           Pm = xm + Bm.length;
-         Pm >= Um && (Pm > dm && (Bm = Bm.slice(0, dm - xm)), xm < Um && (Bm = Bm.slice(Um - xm)), Dm ? (Hm[Hm.length - 1] += Bm, Dm = !1) : Hm.push(Bm)), xm = Pm + 1
+       const Qm = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${am=xm,am.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
+       var am;
+       const Xm = [...mm.matchAll(Qm)];
+       if (1 !== Xm.length) return;
+       const {
+         index: Om
+       } = Xm[0];
+       return {
+         line: mm.slice(0, Om).split("\n").length,
+         index: Om,
+         end: Om + Xm[0][0].length
```

#### 31. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L351-L352` → after: `L944-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L944-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L944-L946) · [Before (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L351-L352)

```diff
-     function sm(mm, Hm, Um) {
-       return Nm(mm, [""], Hm, Um)
+     function KQ(mm, xm) {
+       var Qm;
+       return null === (Qm = cQ(mm, xm)) || void 0 === Qm ? void 0 : Qm.line
```

#### 32. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L354-L380` → after: `L948-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L948-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L948-L957) · [Before (L354-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L354-L380)

```diff
-     Rm.empty = new lm([""], 0);
-     class pm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = Hm, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [mm], this.offsets = [Hm > 0 ? 1 : (mm instanceof lm ? mm.text.length : mm.children.length) << 1]
-       }
-       nextInner(mm, Hm) {
-         for (this.done = this.lineBreak = !1;;) {
-           let Um = this.nodes.length - 1,
-             dm = this.nodes[Um],
-             xm = this.offsets[Um],
-             Am = xm >> 1,
-             Dm = dm instanceof lm ? dm.text.length : dm.children.length;
-           if (Am == (Hm > 0 ? Dm : 0)) {
-             if (0 == Um) return this.done = !0, this.value = "", this;
-             Hm > 0 && this.offsets[Um - 1]++, this.nodes.pop(), this.offsets.pop()
- ... (11 more removed lines; see GitHub link above)
+ 
+     function yQ(mm, xm) {
+       const Qm = cQ(mm.code, xm);
+       if (!Qm) return;
+       const am = mm.code.indexOf("\n", mm.code.indexOf("\n", Qm.end) + 1),
+         Xm = -1 === am ? mm.code.length : am;
+       for (const [Om, nm] of mm.closingBrace)
+         if (Om >= Qm.end && Om < Xm) return {
+           from: Om,
+           to: nm
```

#### 33. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L388-L408` → after: `L960-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L960-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L960-L974) · [Before (L388-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L388-L408)

```diff
-     class Mm {
-       constructor(mm, Hm, Um) {
-         this.value = "", this.done = !1, this.cursor = new pm(mm, Hm > Um ? -1 : 1), this.pos = Hm > Um ? mm.length : 0, this.from = Math.min(Hm, Um), this.to = Math.max(Hm, Um)
-       }
-       nextInner(mm, Hm) {
-         if (Hm < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         mm += Math.max(0, Hm < 0 ? this.pos - this.to : this.from - this.pos);
-         let Um = Hm < 0 ? this.pos - this.from : this.to - this.pos;
-         mm > Um && (mm = Um), Um -= mm;
-         let {
-           value: dm
-         } = this.cursor.next(mm);
-         return this.pos += (dm.length + mm) * Hm, this.value = dm.length <= Um ? dm : Hm < 0 ? dm.slice(dm.length - Um) : dm.slice(0, Um), this.done = !this.value, this
-       }
-       next() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (5 more removed lines; see GitHub link above)
+ 
+     function eQ(mm, xm, Qm, am) {
+       const Xm = new Map;
+       for (const nm of new Set([...am, Qm])) {
+         const xm = yQ(mm, nm);
+         xm && Xm.set(nm, xm)
+       }
+       if (Qm !== ex.h && !Xm.has(Qm)) return;
+       const Om = mm.logCalls.filter((mm => {
+         if (null !== mm.literal && !xm.startsWith(`"${mm.literal}`)) return !1;
+         for (const [xm, am] of Xm)
+           if (xm !== Qm && mm.pos > am.from && mm.pos < am.to) return !1;
+         return !0
+       }));
+       return 1 === Om.length ? Om[0].line : void 0
```

#### 34. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L410-L425` → after: `L976-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L976-L980) · [Before (L410-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L410-L425)

```diff
-     class Km {
-       constructor(mm) {
-         this.inner = mm, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: Hm,
-             lineBreak: Um,
-             value: dm
-           } = this.inner.next(mm);
-         return Hm && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Hm ? (this.done = !0, this.value = "") : Um ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = dm, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
-       }
+ 
+     function FQ(mm) {
+       var xm;
+       const Qm = mm.runs.at(-1);
+       return "pending" === (null === Qm || void 0 === Qm ? void 0 : Qm.verdict) ? null : null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : 0
```

#### 35. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L427-L438` → after: `L982-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L982-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L982-L984) · [Before (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L427-L438)

```diff
-     "undefined" != typeof Symbol && (Rm.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, pm.prototype[Symbol.iterator] = Mm.prototype[Symbol.iterator] = Km.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class Qm {
-       constructor(mm, Hm, Um, dm) {
-         this.from = mm, this.to = Hm, this.number = Um, this.text = dm
-       }
-       get length() {
-         return this.to - this.from
-       }
+ 
+     function bQ(mm, xm) {
+       return "notStarted" === mm.kind || "notStarted" !== (null === xm || void 0 === xm ? void 0 : xm.verdict) && ("error" === mm.kind || "log" === mm.kind)
```

#### 36. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L442` → after: `L988-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L988-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L988-L1002) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L442)

```diff
-       return [Hm = Math.max(0, Math.min(mm.length, Hm)), Math.max(Hm, Math.min(mm.length, Um))]
+       const am = (0, ex.m)(mm.kind);
+       return {
+         line: xm,
+         kind: am ? "error" : "log",
+         anchor: Qm,
+         ...void 0 !== mm.callback ? {
+           callback: mm.callback
+         } : {},
+         text: am ? (0, OQ.e)(mm.text).text : mm.text,
+         raw: mm.text,
+         count: mm.count,
+         lastAt: mm.lastAt,
+         emptyValue: am && /\b(?:undefined|null)\b/.test(mm.text),
+         entryIds: [mm.id]
+       }
```

#### 37. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L445-L446` → after: `L1005-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1005-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1005-L1006) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L445-L446)

```diff
-     function cm(mm, Hm) {
-       return Pm(mm, Hm, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function DQ(mm) {
+       return ("error" === mm.kind ? 2 : 0) + ("line" === mm.anchor ? 1 : 0)
```

#### 38. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L449-L451` → after: `L1009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1009) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L449-L451)

```diff
-     function Xm(mm, Hm) {
-       let Um = mm.charCodeAt(Hm);
-       if (!((dm = Um) >= 55296 && dm < 56320) || Hm + 1 == mm.length) return Um;
+     function uQ(mm, xm, Qm, am) {
```

#### 39. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L453-L456` → after: `L1011-L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1011-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1011-L1047) · [Before (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L453-L456)

```diff
-       let xm = mm.charCodeAt(Hm + 1);
-       return function(mm) {
-         return mm >= 56320 && mm < 57344
-       }(xm) ? xm - 56320 + (Um - 55296 << 10) + 65536 : Um
+       const Om = mm.runs.at(-1),
+         nm = null !== (Xm = null === Om || void 0 === Om ? void 0 : Om.callbacks) && void 0 !== Xm ? Xm : [],
+         gm = new Map,
+         Ym = mm => {
+           const xm = gm.get(mm.line);
+           gm.set(mm.line, xm ? function(mm, xm) {
+             const [Qm, am] = DQ(xm) > DQ(mm) || DQ(xm) === DQ(mm) && xm.lastAt >= mm.lastAt ? [xm, mm] : [mm, xm];
+             return {
+               ...Qm,
+               count: Qm.kind === am.kind ? Qm.count + am.count : Qm.count,
+               lastAt: Math.max(Qm.lastAt, am.lastAt),
+               entryIds: [...Qm.entryIds, ...am.entryIds]
+             }
+           }(xm, mm) : mm)
+         };
+       let cm;
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L459-L460` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1050-L1051) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L459-L460)

```diff
-     function tm(mm) {
-       return mm <= 65535 ? String.fromCharCode(mm) : (mm -= 65536, String.fromCharCode(55296 + (mm >> 10), 56320 + (1023 & mm)))
+     function PQ(mm, xm) {
+       return (0, vx.u)(Px.g.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${mm}`, xm)
```

#### 41. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L463-L464` → after: `L1054-L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1054-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1054-L1056) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L463-L464)

```diff
-     function jm(mm) {
-       return mm < 65536 ? 1 : 2
+     function tQ(mm, xm, Qm) {
+       const am = document.createElement(mm);
+       return am.className = xm, Qm.appendChild(am), am
```

#### 42. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L472` → after: `L1060-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1060-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1060-L1122) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L472)

```diff
-         this.sections = mm
+         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
+         const xm = tQ("div", "cm-codeNotePopoverHeader", this.dom);
+         this.title = tQ("strong", "cm-codeNotePopoverTitle", xm);
+         const Qm = tQ("button", "cm-codeNotePopoverClose", xm);
+         Qm.type = "button", Qm.textContent = "\xd7", Qm.setAttribute("aria-label", PQ("close")), Qm.addEventListener("mousedown", (mm => {
+           mm.preventDefault()
+         })), Qm.addEventListener("click", mm), this.value = tQ("pre", "cm-codeNotePopoverValue", this.dom), this.count = tQ("div", "cm-codeNotePopoverCount", this.dom), this.where = tQ("div", "cm-codeNotePopoverWhere", this.dom), this.stale = tQ("div", "cm-codeNotePopoverStale",  … [truncated]
+       }
+       show(mm) {
+         var xm;
+         const Qm = "error" === mm.kind;
+         this.dom.classList.toggle("cm-codeNotePopoverError", Qm), this.title.textContent = Qm ? mm.text : PQ("logTitle"), this.value.hidden = Qm, this.value.textContent = Qm ? "" : mm.text, this.count.hidden = mm.count < 2, this.count.textContent = PQ(Qm ? "happened" : "printed", … [truncated]
+           count: String(mm.count)
+         }), this.where.textContent = PQ(function(mm) {
+           return "log" === mm.kind ? "whereLog" : "callback" === mm.anchor ? "whereCallback" : mm.emptyValue ? "whereEmpty" : "whereLine"
+         }(mm), {
+ ... (47 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L474-L564` → after: `L1124-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1124-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1124-L1144) · [Before (L474-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L474-L564)

```diff
-       get length() {
-         let mm = 0;
-         for (let Hm = 0; Hm < this.sections.length; Hm += 2) mm += this.sections[Hm];
-         return mm
-       }
-       get newLength() {
-         let mm = 0;
-         for (let Hm = 0; Hm < this.sections.length; Hm += 2) {
-           let Um = this.sections[Hm + 1];
-           mm += Um < 0 ? this.sections[Hm] : Um
-         }
-         return mm
-       }
-       get empty() {
-         return 0 == this.sections.length || 2 == this.sections.length && this.sections[1] < 0
-       }
- ... (75 more removed lines; see GitHub link above)
+       eq(mm) {
+         const [xm, Qm] = [this.note, mm.note];
+         return xm.line === Qm.line && xm.kind === Qm.kind && xm.anchor === Qm.anchor && xm.text === Qm.text && xm.count === Qm.count && xm.stale === Qm.stale
+       }
+       toDOM() {
+         const {
+           note: mm
+         } = this, xm = document.createElement("span");
+         xm.className = `cm-codeNoteChip cm-codeNote-${mm.kind}`, xm.classList.toggle("cm-codeNoteSomewhere", "callback" === mm.anchor), xm.classList.toggle("cm-codeNoteStale", mm.stale), xm.setAttribute("role", "button"), xm.title = mm.text;
+         const Qm = document.createElement("span");
+         if (Qm.className = "cm-codeNoteChipText", Qm.textContent = function(mm) {
+             return "log" === mm.kind ? mm.text : (0, OQ.e)(mm.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
+           }(mm), xm.appendChild(Qm), mm.count > 1) {
+           const Qm = document.createElement("span");
+           Qm.className = "cm-codeNoteChipCount", Qm.textContent = `\xd7${mm.count}`, xm.appendChild(Qm)
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L567-L693` → after: `L1147-L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1147-L1149) · [Before (L567-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L567-L693)

```diff
-     class om extends nm {
-       constructor(mm, Hm) {
-         super(mm), this.inserted = Hm
-       }
-       apply(mm) {
-         if (this.length != mm.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return um(this, ((Hm, Um, dm, xm, Am) => mm = mm.replace(dm, dm + (Um - Hm), Am)), !1), mm
-       }
-       mapDesc(mm) {
-         return Tm(this, mm, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
-       }
-       invert(mm) {
-         let Hm = this.sections.slice(),
-           Um = [];
-         for (let dm = 0, xm = 0; dm < Hm.length; dm += 2) {
-           let Am = Hm[dm],
- ... (111 more removed lines; see GitHub link above)
+     class sQ extends sm.j {
+       constructor(mm) {
+         super(), this.note = mm
```

#### 45. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L695-L696` → after: `L1151-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1151-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1151-L1153) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L695-L696)

```diff
-       static createSet(mm, Hm) {
-         return new om(mm, Hm)
+       eq(mm) {
+         var xm, Qm, am, Xm, Om, nm;
+         return (null === (xm = this.note) || void 0 === xm ? void 0 : xm.kind) === (null === (Qm = mm.note) || void 0 === Qm ? void 0 : Qm.kind) && (null === (am = this.note) || void 0 === am ? void 0 : am.anchor) === (null === (Xm = mm.note) || void 0 === Xm ? void 0 : Xm.anchor … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L698-L713` → after: `L1155-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1155-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1155-L1160) · [Before (L698-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L698-L713)

```diff
-     }
- 
-     function zm(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == Hm && Um <= 0) return;
-       let xm = mm.length - 2;
-       xm >= 0 && Um <= 0 && Um == mm[xm + 1] ? mm[xm] += Hm : xm >= 0 && 0 == Hm && 0 == mm[xm] ? mm[xm + 1] += Um : dm ? (mm[xm] += Hm, mm[xm + 1] += Um) : mm.push(Hm, Um)
-     }
- 
-     function Jm(mm, Hm, Um) {
-       if (0 == Um.length) return;
-       let dm = Hm.length - 2 >> 1;
-       if (dm < mm.length) mm[mm.length - 1] = mm[mm.length - 1].append(Um);
-       else {
-         for (; mm.length < dm;) mm.push(Rm.empty);
-         mm.push(Um)
+       toDOM() {
+         const mm = document.createElement("span"),
+           {
+             note: xm
+           } = this;
+         return mm.className = xm ? `cm-codeNoteDot cm-codeNote-${xm.kind}` : "cm-codeNoteDot", mm.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === xm || void 0 === xm ? void 0 : xm.anchor)), mm.classList.toggle("cm-codeNoteStale", !0 === (null === xm || void 0 == … [truncated]
```

#### 47. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L718-L731` → after: `L1165-L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1165-L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1165-L1242) · [Before (L718-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L718-L731)

```diff
-       let dm = mm.inserted;
-       for (let xm = 0, Am = 0, Dm = 0; Dm < mm.sections.length;) {
-         let Bm = mm.sections[Dm++],
-           Pm = mm.sections[Dm++];
-         if (Pm < 0) xm += Bm, Am += Bm;
-         else {
-           let Lm = xm,
-             Fm = Am,
-             hm = Rm.empty;
-           for (; Lm += Bm, Fm += Pm, Pm && dm && (hm = hm.append(dm[Dm - 2 >> 1])), !(Um || Dm == mm.sections.length || mm.sections[Dm + 1] < 0);) Bm = mm.sections[Dm++], Pm = mm.sections[Dm++];
-           Hm(xm, Lm, Am, Fm, hm), xm = Lm, Am = Fm
-         }
-       }
-     }
+       var am;
+       if (!xm.errors && !xm.logs) return [];
+       const Xm = null !== (am = kQ.get(Qm)) && void 0 !== am ? am : new Map;
+       kQ.set(Qm, Xm);
+       const Om = dm.K.define({
+           create(am) {
+             const Om = Qm.getState(),
+               nm = FQ(Om),
+               gm = Xm.get(mm),
+               Ym = {
+                 ran: am.doc,
+                 changes: dm.ChangeSet.empty(am.doc.length),
+                 lostEdits: !1
+               };
+             let cm = Ym;
+             gm && gm.runKey === nm && (cm = gm.changes.apply(gm.ran).eq(am.doc) ? gm : {
+ ... (62 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L733-L768` → after: `L1244-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1244-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1244-L1259) · [Before (L733-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L733-L768)

```diff
-     function Tm(mm, Hm, Um) {
-       let dm = [],
-         xm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         Am = new Sm(mm),
-         Dm = new Sm(Hm),
-         Bm = 0;
-       for (let Pm = -1;;) {
-         if (++Bm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (Am.done && Dm.len || Dm.done && Am.len) throw new Error("Mismatched change set lengths");
-         if (-1 == Am.ins && -1 == Dm.ins) {
-           let mm = Math.min(Am.len, Dm.len);
-           zm(dm, mm, -1), Am.forward(mm), Dm.forward(mm)
-         } else if (Dm.ins >= 0 && (Am.ins < 0 || Pm == Am.i || 0 == Am.off && (Dm.len < Am.len || Dm.len == Am.len && !Um))) {
-           let mm = Dm.len;
-           for (zm(dm, Dm.ins, -1); mm;) {
-             if (++Bm > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
- ... (20 more removed lines; see GitHub link above)
+       function gm(mm) {
+         let xm = nm.get(mm);
+         return xm || (xm = xm => {
+           const Qm = new JQ((() => {
+               xm.dispatch({
+                 effects: SQ.of(null)
+               })
+             })),
+             am = xm => {
+               const am = xm.field(Om).placed.find((xm => xm.line === mm));
+               am && Qm.show(am)
+             };
+           return am(xm.state), {
+             dom: Qm.dom,
+             update: mm => {
+               am(mm.state)
```

#### 49. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L773-L877` → after: `L1275-L1277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1275-L1277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1275-L1277) · [Before (L773-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L773-L877)

```diff
-       }
-     }
- 
-     function em(mm, Hm) {
-       let Um = [],
-         dm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         xm = new Sm(mm),
-         Am = new Sm(Hm),
-         Dm = 0;
-       for (let Bm = !1;;) {
-         if (++Dm > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (xm.done && Am.done) return dm ? om.createSet(Um, dm) : nm.create(Um);
-         if (0 == xm.ins) zm(Um, xm.len, 0, Bm), xm.next();
-         else if (0 != Am.len || Am.done) {
-           if (xm.done || Am.done) throw new Error("Mismatched change set lengths");
-           {
- ... (89 more removed lines; see GitHub link above)
+         update(xm) {
+           const Qm = xm.state.field(Om);
+           (xm.docChanged || xm.viewportChanged || xm.startState.field(Om) !== Qm) && (this.hx = this.chips()), xm.docChanged && this.schedule(), Xm.set(mm, Qm)
```

#### 50. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L879-L921` → after: `L1279-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1279-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1279-L1281) · [Before (L879-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L879-L921)

```diff
-       }
-       static fromJSON(mm) {
-         if (!mm || "number" != typeof mm.anchor || "number" != typeof mm.head) throw new RangeError("Invalid JSON representation for SelectionRange");
-         return gm.range(mm.anchor, mm.head)
-       }
-       static create(mm, Hm, Um) {
-         return new rm(mm, Hm, Um)
-       }
-     }
-     class gm {
-       constructor(mm, Hm) {
-         this.ub = mm, this.mainIndex = Hm
-       }
-       map(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return mm.empty ? this : gm.create(this.ub.map((Um => Um.map(mm, Hm))), this.mainIndex)
- ... (27 more removed lines; see GitHub link above)
+         destroy() {
+           var mm;
+           window.clearTimeout(null !== (mm = this.timer) && void 0 !== mm ? mm : void 0), this.unsubscribe()
```

#### 51. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L923-L938` → after: `L1283-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1283-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1283-L1299) · [Before (L923-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L923-L938)

```diff
-       }
-       static fromJSON(mm) {
-         if (!mm || !Array.isArray(mm.ub) || "number" != typeof mm.main || mm.main >= mm.ub.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new gm(mm.ub.map((mm => rm.fromJSON(mm))), mm.main)
-       }
-       static single(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mm;
-         return new gm([gm.range(mm, Hm)], 0)
-       }
-       static create(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         if (0 == mm.length) throw new RangeError("A selection needs at least one range");
-         for (let Um = 0, dm = 0; dm < mm.length; dm++) {
-           let xm = mm[dm];
-           if (xm.empty ? xm.from <= Um : xm.from < Um) return gm.normalized(mm.slice(), Hm);
-           Um = xm.to
+         chips() {
+           const {
+             state: mm
+           } = this.view, xm = [... function(mm, xm, Qm) {
+             const am = mm.filter(xm).sort(((mm, xm) => DQ(xm) - DQ(mm) || mm.line - xm.line));
+             return new Set(am.slice(0, Qm))
+           }(mm.field(Om).placed, (xm => {
+             const {
+               from: Qm,
+               to: am
+             } = mm.doc.line(xm.lineNow);
+             return this.view.yxm.some((mm => mm.from <= am && mm.to >= Qm))
+           }), AQ)].map((xm => sm.c.widget({
+             widget: new dQ(xm, this.toggle),
+             side: 1
+           }).range(mm.doc.line(xm.lineNow).to)));
+ ... (1 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L940-L963` → after: `L1301-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1301-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1301-L1304) · [Before (L940-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L940-L963)

```diff
-         return new gm(mm, Hm)
-       }
-       static cursor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0,
-           dm = arguments.length > 3 ? arguments[3] : void 0;
-         return rm.create(mm, mm, (0 == Hm ? 0 : Hm < 0 ? 8 : 16) | (null == Um ? 7 : Math.min(6, Um)) | (null !== dm && void 0 !== dm ? dm : 16777215) << 6)
-       }
-       static range(mm, Hm, Um, dm, xm) {
-         let Am = (null !== Um && void 0 !== Um ? Um : 16777215) << 6 | (null == dm ? 7 : Math.min(6, dm));
-         return xm || mm == Hm || (xm = Hm < mm ? 1 : -1), Hm < mm ? rm.create(Hm, mm, 48 | Am) : rm.create(mm, Hm, (xm ? xm < 0 ? 8 : 16 : 0) | Am)
-       }
-       static normalized(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Um = mm[Hm];
-         mm.sort(((mm, Hm) => mm.from - Hm.from)), Hm = mm.indexOf(Um);
- ... (8 more removed lines; see GitHub link above)
+         schedule() {
+           null === this.timer && (this.timer = window.setTimeout((() => {
+             this.timer = null, this.refresh()
+           }), ZQ))
```

#### 53. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L965-L1034` → after: `L1306-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1306-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1306-L1345) · [Before (L965-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L965-L1034)

```diff
-         return new gm(mm, Hm)
-       }
-     }
- 
-     function ym(mm, Hm) {
-       for (let Um of mm.ub)
-         if (Um.to > Hm) throw new RangeError("Selection points outside of document")
-     }
-     let Em = 0;
-     class Vm {
-       constructor(mm, Hm, Um, dm, xm) {
-         this.combine = mm, this.compareInput = Hm, this.compare = Um, this.isStatic = dm, this.id = Em++, this.default = mm([]), this.extensions = "function" == typeof xm ? xm(this) : xm
-       }
-       get reader() {
-         return this
-       }
- ... (54 more removed lines; see GitHub link above)
+         refresh() {
+           const am = Qm.getState(),
+             Xm = FQ(am),
+             nm = this.view.state.field(Om),
+             gm = Xm !== nm.runKey && null !== nm.runKey ? this.view.state.doc : nm.ran,
+             Ym = null === Xm ? [] : uQ(am, mm, gm.toString(), xm);
+           Xm === nm.runKey && rQ(Ym) === rQ(nm.notes) || this.view.dispatch({
+             effects: oQ.of({
+               runKey: Xm,
+               notes: Ym
+             })
+           })
+         }
+       }, {
+         provide: mm => sm.g.hx.of((xm => {
+           var Qm, am;
+ ... (24 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1037` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1348) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1037)

```diff
-       }
+       })]
```

#### 55. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1041-L1044` → after: `L1353-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1353-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1353-L1355) · [Before (L1041-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1041-L1044)

```diff
-       if (mm.length != Hm.length) return !1;
-       for (let dm = 0; dm < mm.length; dm++)
-         if (!Um(mm[dm], Hm[dm])) return !1;
-       return !0
+       const am = Qm || "\n",
+         Xm = mm.getSourceFile(xm);
+       (null === Xm || void 0 === Xm ? void 0 : Xm.text) !== am && (Xm && mm.deleteFile(xm), mm.createFile(xm, am))
```

#### 56. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1048-L1085` → after: `L1360-L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1360-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1360-L1375) · [Before (L1048-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1048-L1085)

```diff
-       let Um = !1;
-       for (let dm of Hm) 1 & FH(mm, dm) && (Um = !0);
-       return Um
-     }
- 
-     function wm(mm, Hm, Um) {
-       let dm = Um.map((Hm => mm[Hm.id])),
-         xm = Um.map((mm => mm.type)),
-         Am = dm.filter((mm => !(1 & mm))),
-         Dm = mm[Hm.id] >> 1;
- 
-       function Bm(mm) {
-         let Um = [];
-         for (let Hm = 0; Hm < dm.length; Hm++) {
-           let Am = hH(mm, dm[Hm]);
-           if (2 == xm[Hm])
- ... (22 more removed lines; see GitHub link above)
+       let Qm;
+       const am = new Map;
+       return Xm => {
+         var Om, nm, gm;
+         null === (Om = Qm) || void 0 === Om || Om.disconnect(), Qm = new IQ;
+         const Ym = Qm.whenVisible,
+           cm = mm.languageService.getCompletionsAtPosition(xm, Xm.pos, {}),
+           Km = mm.getSourceFile(xm);
+         if (!cm) return {
+           from: Xm.pos,
+           options: []
+         };
+         let ym = null !== (nm = null === (gm = cm.optionalReplacementSpan) || void 0 === gm ? void 0 : gm.start) && void 0 !== nm ? nm : Xm.pos;
+         if (!cm.optionalReplacementSpan) {
+           const mm = Xm.state.doc.sliceString(0, Xm.pos);
+           for (; ym > 0 && /[\w$]/.test(mm[ym - 1]);) ym--
```

#### 57. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1087-L1105` → after: `L1377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1377) · [Before (L1087-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1087-L1105)

```diff
-       }
-     }
-     const Ym = Vm.define({
-       static: !0
-     });
-     class im {
-       constructor(mm, Hm, Um, dm, xm) {
-         this.id = mm, this.createF = Hm, this.updateF = Um, this.compareF = dm, this.spec = xm, this.provides = void 0
-       }
-       static define(mm) {
-         let Hm = new im(Em++, mm.create, mm.update, mm.compare || ((mm, Hm) => mm === Hm), mm);
-         return mm.provide && (Hm.provides = mm.provide(Hm)), Hm
-       }
-       create(mm) {
-         let Hm = mm.facet(Ym).find((mm => mm.field == this));
-         return ((null === Hm || void 0 === Hm ? void 0 : Hm.create) || this.createF)(mm)
- ... (3 more removed lines; see GitHub link above)
+         const em = cm.entries.filter((mm => mm.kind !== Vm().ScriptElementKind.warning));
```

#### 58. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1107-L1117` → after: `L1379-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1379-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1379-L1413) · [Before (L1107-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1107-L1117)

```diff
-           create: mm => (mm.values[Hm] = this.create(mm), 1),
-           update: (mm, Um) => {
-             let dm = mm.values[Hm],
-               xm = this.updateF(dm, Um);
-             return this.compareF(dm, xm) ? 0 : (mm.values[Hm] = xm, 1)
-           },
-           reconfigure: (mm, Um) => {
-             let dm, xm = mm.facet(Ym),
-               Am = Um.facet(Ym);
-             return (dm = xm.find((mm => mm.field == this))) && dm != Am.find((mm => mm.field == this)) ? (mm.values[Hm] = dm.create(mm), 1) : null != Um.config.address[this.id] ? (mm.values[Hm] = Um.field(this), 0) : (mm.values[Hm] = this.create(mm), 1)
-           }
+           from: ym,
+           options: em.map((Qm => {
+             var Om, nm, gm, cm;
+             const em = null !== (Om = null === (nm = Qm.replacementSpan) || void 0 === nm ? void 0 : nm.start) && void 0 !== Om ? Om : ym,
+               Fm = Qm.replacementSpan ? Qm.replacementSpan.start + Qm.replacementSpan.length : Xm.pos,
+               bm = null !== (gm = Qm.insertText) && void 0 !== gm ? gm : Qm.name;
+             let Dm;
+             const um = () => (Dm || mm.getSourceFile(xm) !== Km || (Dm = mm.languageService.getCompletionEntryDetails(xm, Xm.pos, Qm.name, {}, Qm.source, {}, Qm.data)), Dm),
+               Pm = {
+                 label: Qm.name,
+                 info: () => {
+                   var mm;
+                   const xm = Vm().displayPartsToString(null === (mm = um()) || void 0 === mm ? void 0 : mm.documentation);
+                   return xm ? document.createTextNode(xm) : null
+                 },
+                 apply: mm => {
+ ... (19 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1139-L1166` → after: `L1418-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1418-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1418-L1429) · [Before (L1139-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1139-L1166)

```diff
-       highest: xH(0),
-       high: xH(dH),
-       default: xH(UH),
-       low: xH(HH),
-       lowest: xH(mH)
-     };
-     class DH {
-       constructor(mm, Hm) {
-         this.inner = mm, this.prec = Hm
-       }
-     }
-     class BH {
-       of(mm) {
-         return new PH(this, mm)
-       }
-       reconfigure(mm) {
- ... (12 more removed lines; see GitHub link above)
+       position: 80,
+       render(mm) {
+         const xm = UQ.get(mm);
+         if (!xm) return null;
+         const Qm = document.createElement("span");
+         return Qm.className = "cm-completionDetail", Qm.textContent = xm.knownType.get(xm.typeKey) || "\xa0", xm.whenVisible(Qm, (() => {
+           const mm = xm.details();
+           if (mm) {
+             const am = Vm().displayPartsToString(mm.displayParts);
+             xm.knownType.set(xm.typeKey, am), Qm.textContent = am || "\xa0"
+           }
+         })), Qm
```

#### 60. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1168` → after: `L1431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1431) · [Before (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1168)

```diff
-     }
+     };
```

#### 61. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1170-L1232` → after: `L1433-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1433-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1433-L1437) · [Before (L1170-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1170-L1232)

```diff
-       constructor(mm, Hm, Um, dm, xm, Am) {
-         for (this.base = mm, this.compartments = Hm, this.dynamicSlots = Um, this.address = dm, this.staticValues = xm, this.facets = Am, this.statusTemplate = []; this.statusTemplate.length < Um.length;) this.statusTemplate.push(0)
-       }
-       staticFacet(mm) {
-         let Hm = this.address[mm.id];
-         return null == Hm ? mm.default : this.staticValues[Hm >> 1]
-       }
-       static resolve(mm, Hm, Um) {
-         let dm = [],
-           xm = Object.create(null),
-           Am = new Map;
-         for (let hm of function(mm, Hm, Um) {
-             let dm = [
-                 [],
-                 [],
-                 [],
- ... (47 more removed lines; see GitHub link above)
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((mm => {
+           for (const am of mm) {
+             var xm, Qm;
+             if (am.isIntersecting) null === (xm = this.observer) || void 0 === xm || xm.unobserve(am.target), null === (Qm = this.callbacks.get(am.target)) || void 0 === Qm || Qm()
```

#### 62. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1238` → after: `L1443-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1443-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1443-L1457) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1238)

```diff
-     }
+       disconnect() {
+         var mm;
+         null === (mm = this.observer) || void 0 === mm || mm.disconnect()
+       }
+     }
+     var EQ = Qm(1375);
+     const BQ = new Set(["(", "{", "[", "<"]),
+       pQ = new Set([")", "}", "]", ">"]),
+       lQ = {
+         text: "var(--codeTooltipText, white)",
+         parameterName: "var(--codeTooltipParameterName, orange)",
+         parameter: "var(--codeTooltipParameter, cyan)",
+         suffix: "var(--codeTooltipSuffix, pink)",
+         docs: "var(--codeTooltipDocs, gray)"
+       };
```

#### 63. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1240-L1249` → after: `L1459-L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1459-L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1459-L1460) · [Before (L1240-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1240-L1249)

```diff
-     function FH(mm, Hm) {
-       if (1 & Hm) return 2;
-       let Um = Hm >> 1,
-         dm = mm.status[Um];
-       if (4 == dm) throw new Error("Cyclic dependency between fields and/or facets");
-       if (2 & dm) return dm;
-       mm.status[Um] = 4;
-       let xm = mm.computeSlot(mm, mm.config.dynamicSlots[Um]);
-       return mm.status[Um] = 2 | xm
-     }
+     function MQ(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
```

#### 64. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1251-L1309` → after: `L1462-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1462-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1462-L1473) · [Before (L1251-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1251-L1309)

```diff
-     function hH(mm, Hm) {
-       return 1 & Hm ? mm.config.staticValues[Hm >> 1] : mm.values[Hm >> 1]
-     }
-     const bH = Vm.define(),
-       aH = Vm.define({
-         combine: mm => mm.some((mm => mm)),
-         static: !0
-       }),
-       kH = Vm.define({
-         combine: mm => mm.length ? mm[0] : void 0,
-         static: !0
-       }),
-       RH = Vm.define(),
-       lH = Vm.define(),
-       IH = Vm.define(),
-       NH = Vm.define({
- ... (43 more removed lines; see GitHub link above)
+       function Qm(mm, xm) {
+         let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const am = [];
+         for (const Xm of mm) {
+           let mm;
+           mm = "punctuation" === Xm.kind ? lQ.text : "parameterName" === Xm.kind ? lQ.parameterName : xm, am.push({
+             str: Xm.text,
+             style: {
+               color: mm,
+               opacity: Qm ? .5 : void 0
+             }
+           })
```

#### 65. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1313-L1355` → after: `L1477-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1477-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1477-L1483) · [Before (L1313-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1313-L1355)

```diff
-     }
-     KH.reconfigure = KH.define(), KH.appendConfig = KH.define();
-     class QH {
-       constructor(mm, Hm, Um, dm, xm, Am) {
-         this.startState = mm, this.changes = Hm, this.selection = Um, this.effects = dm, this.annotations = xm, this.scrollIntoView = Am, this._doc = null, this._state = null, Um && ym(Um, Hm.newLength), xm.some((mm => mm.type == QH.time)) || (this.annotations = xm.concat(QH.time … [truncated]
-       }
-       static create(mm, Hm, Um, dm, xm, Am) {
-         return new QH(mm, Hm, Um, dm, xm, Am)
-       }
-       get newDoc() {
-         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
-       }
-       get newSelection() {
-         return this.selection || this.startState.selection.map(this.changes)
-       }
-       get state() {
- ... (27 more removed lines; see GitHub link above)
+       const am = [];
+       if (am.push(...Qm(mm.prefixDisplayParts, lQ.text)), mm.parameters.length > 0) {
+         am.push("\n");
+         for (let Xm = 0; Xm < mm.parameters.length; Xm++) {
+           const Om = mm.parameters[Xm];
+           am.push("\t"), am.push(...Qm(Om.displayParts, lQ.parameter, null !== xm && Xm !== xm)), am.push("\n")
+         }
```

#### 66. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1359-L1368` → after: `L1495-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1495-L1496) · [Before (L1359-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1359-L1368)

```diff
-     function cH(mm, Hm, Um) {
-       var dm;
-       let xm, Am, Dm;
-       return Um ? (xm = Hm.changes, Am = om.empty(Hm.changes.length), Dm = mm.changes.compose(Hm.changes)) : (xm = Hm.changes.map(mm.changes), Am = mm.changes.mapDesc(Hm.changes, !0), Dm = mm.changes.compose(xm)), {
-         changes: Dm,
-         selection: Hm.selection ? Hm.selection.map(Am) : null === (dm = mm.selection) || void 0 === dm ? void 0 : dm.map(xm),
-         effects: KH.mapEffects(mm.effects, xm).concat(KH.mapEffects(Hm.effects, Am)),
-         annotations: mm.annotations.length ? mm.annotations.concat(Hm.annotations) : Hm.annotations,
-         scrollIntoView: mm.scrollIntoView || Hm.scrollIntoView
-       }
+     function LQ(mm) {
+       return "/" + mm
```

#### 67. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1371-L1380` → after: `L1499-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1499-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1499-L1500) · [Before (L1371-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1371-L1380)

```diff
-     function vH(mm, Hm, Um) {
-       let dm = Hm.selection,
-         xm = jH(Hm.annotations);
-       return Hm.userEvent && (xm = xm.concat(QH.userEvent.of(Hm.userEvent))), {
-         changes: Hm.changes instanceof om ? Hm.changes : om.of(Hm.changes || [], Um, mm.facet(kH)),
-         selection: dm && (dm instanceof gm ? dm : gm.single(dm.anchor, dm.head)),
-         effects: jH(Hm.effects),
-         annotations: xm,
-         scrollIntoView: !!Hm.scrollIntoView
-       }
+     function CQ(mm) {
+       return !!mm && ((0, Am.q)(mm) || (0, Am.m)(mm))
```

#### 68. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1384-L1389` → after: `L1504-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1504-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1504-L1511) · [Before (L1384-L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1384-L1389)

```diff
-       let dm = vH(mm, Hm.length ? Hm[0] : {}, mm.doc.length);
-       Hm.length && !1 === Hm[0].filter && (Um = !1);
-       for (let Am = 1; Am < Hm.length; Am++) {
-         !1 === Hm[Am].filter && (Um = !1);
-         let xm = !!Hm[Am].sequential;
-         dm = cH(dm, vH(mm, Hm[Am], xm ? dm.changes.newLength : mm.doc.length), xm)
+       return () => {
+         let am = [...xm.languageService.getSemanticDiagnostics(Qm), ...xm.languageService.getSyntacticDiagnostics(Qm)];
+         return am = am.filter((mm => !(0, Sm.F)(mm.start) && !(0, Sm.F)(mm.length) && !WQ.has(mm.code))), mm || (am = am.filter((mm => !jQ.has(mm.code)))), am.map((mm => ({
+           from: mm.start,
+           to: mm.start + mm.length,
+           message: "string" === typeof mm.messageText ? mm.messageText : mm.messageText.messageText,
+           severity: qQ.has(mm.code) ? "warning" : "error"
+         })))
```

#### 69. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1446-L1635` → after: `L1517-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1517-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1517-L1529) · [Before (L1446-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1446-L1635)

```diff
-         if (!/\S/.test(Hm)) return ZH.Space;
-         if (function(mm) {
-             if (nH) return nH.test(mm);
-             for (let Hm = 0; Hm < mm.length; Hm++) {
-               let Um = mm[Hm];
-               if (/\w/.test(Um) || Um > "\x80" && (Um.toUpperCase() != Um.toLowerCase() || CH.test(Um))) return !0
-             }
-             return !1
-           }(Hm)) return ZH.Word;
-         for (let Um = 0; Um < mm.length; Um++)
-           if (Hm.indexOf(mm[Um]) > -1) return ZH.Word;
-         return ZH.Other
-       }
-     }
-     class zH {
-       constructor(mm, Hm, Um, dm, xm, Am) {
- ... (174 more removed lines; see GitHub link above)
+         const Qm = document.createElement("div");
+         Qm.className = "CodeEditorTooltip";
+         let am = !1;
+         return queueMicrotask((() => {
+           am || (gm.render((0, EQ.jsx)(em.b, {
+             text: mm
+           }), Qm), xm.requestMeasure())
+         })), {
+           dom: Qm,
+           destroy() {
+             am = !0, queueMicrotask((() => {
+               gm.unmountComponentAtNode(Qm)
+             }))
```

#### 70. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1660-L1669` → after: `L1535-L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1535-L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1535-L1554) · [Before (L1660-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1660-L1669)

```diff
-     function TH(mm, Hm) {
-       return mm == Hm || mm.constructor == Hm.constructor && mm.eq(Hm)
-     }
-     uH.prototype.startSide = uH.prototype.endSide = 0, uH.prototype.point = !1, uH.prototype.mapMode = Cm.TrackDel;
-     class eH {
-       constructor(mm, Hm, Um) {
-         this.from = mm, this.to = Hm, this.value = Um
-       }
-       static create(mm, Hm, Um) {
-         return new eH(mm, Hm, Um)
+     function ma(mm, xm, Qm) {
+       return am => {
+         var Xm;
+         if (!xm) return [];
+         const Om = null === (Xm = am.selection.iy[0]) || void 0 === Xm ? void 0 : Xm.head;
+         if (void 0 === Om) return [];
+         const nm = mm.languageService.getSignatureHelpItems(Qm, Om, {});
+         if (!nm || !nm.items.length) return [];
+         const gm = nm.applicableSpan.start - nm.items[0].prefixDisplayParts.map((mm => mm.text)).join("").length,
+           Ym = nm.applicableSpan.start,
+           cm = am.doc.lineAt(Om),
+           Km = cm.from,
+           ym = Math.min(cm.to, Om);
+         let em, Fm;
+         return gm < Km ? (em = Km, Fm = ym) : (em = gm, Fm = Ym), [{
+           pos: em,
+ ... (4 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1674-L1717` → after: `L1559-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1559-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1559-L1596) · [Before (L1674-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1674-L1717)

```diff
-       return mm.from - Hm.from || mm.value.startSide - Hm.value.startSide
-     }
-     class rH {
-       constructor(mm, Hm, Um, dm) {
-         this.from = mm, this.to = Hm, this.value = Um, this.maxPoint = dm
-       }
-       get length() {
-         return this.to[this.to.length - 1]
-       }
-       findIndex(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           xm = Um ? this.to : this.from;
-         for (let Am = dm, Dm = xm.length;;) {
-           if (Am == Dm) return Am;
-           let dm = Am + Dm >> 1,
-             Bm = xm[dm] - mm || (Um ? this.value[dm].endSide : this.value[dm].startSide) - Hm;
- ... (28 more removed lines; see GitHub link above)
+       return (Qm, am, Xm) => {
+         const Om = mm.languageService.getQuickInfoAtPosition(xm, am);
+         if (!Om) return [];
+         const nm = Om.textSpan.start,
+           gm = Om.textSpan.start + Om.textSpan.length;
+         if (am < nm || am >= gm) return [];
+         if (Om.kind === Vm().ScriptElementKind.memberFunctionElement || Om.kind === Vm().ScriptElementKind.variableElement && "declare" === Om.kindModifiers) {
+           const mm = Om.displayParts.findIndex((mm => "space" === mm.kind)); - 1 !== mm && (Om.displayParts = Om.displayParts.slice(mm));
+           const xm = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+             },
+             Qm = Om.displayParts.findIndex((mm => "punctuation" === mm.kind && "(" === mm.text)); - 1 !== Qm && (xm.prefixDisplayParts = Om.displayParts.slice(0, Qm + 1), Om.displayParts = Om.displayParts.slice(Qm + 1));
+           const am = Om.displayParts.findLastIndex((mm => "punctuation" === mm.kind && ")" === mm.text)); - 1 !== am && (xm.suffixDisplayParts = Om.displayParts.slice(am), Om.displayParts = Om.displayParts.slice(0, am));
+ ... (22 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1719-L1781` → after: `L1598-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1598-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1598-L1602) · [Before (L1719-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1719-L1781)

```diff
-       }
-     }
-     class gH {
-       constructor(mm, Hm, Um, dm) {
-         this.chunkPos = mm, this.chunk = Hm, this.nextLayer = Um, this.maxPoint = dm
-       }
-       static create(mm, Hm, Um, dm) {
-         return new gH(mm, Hm, Um, dm)
-       }
-       get length() {
-         let mm = this.chunk.length - 1;
-         return mm < 0 ? 0 : Math.max(this.chunkEnd(mm), this.nextLayer.length)
-       }
-       get size() {
-         if (this.isEmpty) return 0;
-         let mm = this.nextLayer.size;
- ... (47 more removed lines; see GitHub link above)
+         const Ym = [];
+         for (const mm of Om.displayParts) Ym.push({
+           str: mm.text,
+           style: {
+             color: lQ.text
```

#### 73. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L1784-L2003` → after: `L1614-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1614-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1614-L1619) · [Before (L1784-L2003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L1784-L2003)

```diff
-         let xm = this.nextLayer.map(mm);
-         return 0 == Hm.length ? xm : new gH(Um, Hm, xm || gH.empty, dm)
-       }
-       between(mm, Hm, Um) {
-         if (!this.isEmpty) {
-           for (let dm = 0; dm < this.chunk.length; dm++) {
-             let xm = this.chunkPos[dm],
-               Am = this.chunk[dm];
-             if (Hm >= xm && mm <= xm + Am.length && !1 === Am.between(xm, mm - xm, Hm - xm, Um)) return
-           }
-           this.nextLayer.between(mm, Hm, Um)
-         }
-       }
-       iter() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return WH.from([this]).goto(mm)
- ... (204 more removed lines; see GitHub link above)
+         return [{
+           pos: nm,
+           end: gm,
+           above: !0,
+           create: HQ(Ym)
+         }]
```

#### 74. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L2007-L2051` → after: `L1649-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1649-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1649-L1710) · [Before (L2007-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L2007-L2051)

```diff
-     function OH(mm, Hm) {
-       for (let Um = mm[Hm];;) {
-         let dm = 1 + (Hm << 1);
-         if (dm >= mm.length) break;
-         let xm = mm[dm];
-         if (dm + 1 < mm.length && xm.compare(mm[dm + 1]) >= 0 && (xm = mm[dm + 1], dm++), Um.compare(xm) < 0) break;
-         mm[dm] = Um, mm[Hm] = xm, Hm = dm
-       }
-     }
-     class fH {
-       constructor(mm, Hm, Um) {
-         this.minPoint = Um, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = WH.from(mm, Hm, Um)
-       }
-       goto(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
-         return this.cursor.goto(mm, Hm), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = mm, this.endSide = Hm, this.openStart = -1, this.next(), this
- ... (29 more removed lines; see GitHub link above)
+     function Oa(mm) {
+       let {
+         isLobbyCode: xm,
+         code: Qm,
+         onChange: gm,
+         canEditCode: em,
+         setTemporaryMessage: bm,
+         onEscape: Sm,
+         showTooltips: qm,
+         lightMode: zm,
+         collabState: Cm,
+         onRemoteDocChange: Rm,
+         files: Hm,
+         activePath: mx,
+         pluginName: Qx,
+         pluginFile: ax,
+ ... (46 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L2053-L2057` → after: `L1712-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1712-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1712-L1719) · [Before (L2053-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L2053-L2057)

```diff
-             this.removeActive(dm), Um && YH(Um, dm)
-           } else {
-             if (!this.cursor.value) {
-               this.to = this.endSide = 1e9;
-               break
+           }, Om = new Map, nm = [];
+           if (mm) {
+             const mm = null !== xm && void 0 !== xm ? xm : {
+               [Jm.e]: Qm || "\n"
+             };
+             for (const [xm, Qm] of Object.entries(mm)) {
+               const mm = LQ(xm);
+               Om.set(mm, Qm || "\n"), nm.push(mm)
```

#### 76. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L2059-L2070` → after: `L1721-L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1721-L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1721-L1752) · [Before (L2059-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L2059-L2070)

```diff
-             if (this.cursor.from > mm) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let mm = this.cursor.value;
-               if (mm.point) {
-                 if (!(Hm && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = mm, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = mm.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(Um), this.cursor.next()
+             const Xm = LQ(null !== am && void 0 !== am ? am : Jm.e);
+             Om.has(Xm) ? Om.set(Xm, Qm || "\n") : (Om.set(Xm, Qm || "\n"), nm.push(Xm)), Om.set("/node_modules/@bloxd/index.d.ts", Km.default), nm.push("/node_modules/@bloxd/index.d.ts");
+             for (const xm of Object.values(tm.e)) {
+               Om.set(xm.typesVfsPath, xm.types), nm.push(xm.typesVfsPath);
+               for (const [mm, Qm] of Object.entries(xm.files)) {
+                 const am = `/plugin-preview/${xm.name}/${mm}`;
+                 Om.set(am, Qm || "\n"), nm.push(am)
+               }
+             }
+           } else Om.set(zQ, Qm || "\n"), nm.push(zQ);
+           Om.set("/globals.d.ts", mm ? cm.e : Ym.b), Om.set("/lib.d.ts", ym.c), nm.push("/globals.d.ts", "/lib.d.ts");
+           const gm = Fm.e(Om),
+             em = Fm.g(gm, nm, Vm(), Xm);
+           ex({
+             ey: em,
+             fsMap: Om
+ ... (16 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L2073-L2085` → after: `L1781-L1792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1781-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1781-L1792) · [Before (L2073-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L2073-L2085)

```diff
-         }
-         if (Um) {
-           this.openStart = 0;
-           for (let Hm = Um.length - 1; Hm >= 0 && Um[Hm] < mm; Hm--) this.openStart++
-         }
-       }
-       activeForPoint(mm) {
-         if (!this.active.length) return this.active;
-         let Hm = [];
-         for (let Um = this.active.length - 1; Um >= 0 && !(this.activeRank[Um] < this.pointRank); Um--)(this.activeTo[Um] > mm || this.activeTo[Um] == mm && this.active[Um].endSide >= this.point.endSide) && Hm.push(this.active[Um]);
-         return Hm.reverse()
-       }
-       openEnd(mm) {
+         }), !0
+       })), () => {
+         ux.current = null, Ax.current = null, nx(null)
+       })), [nx, Qx]);
+       const Nx = xm ? Qx ? null : null !== mx && void 0 !== mx ? mx : Jm.e : Hx.d,
+         wx = gx(ux, Nx);
+       cx(ux, bm), (0, km.d)("FormatCode", (() => {
+         if (!yx || !ux.current || Qx) return;
+         const {
+           ey: mm,
+           fsMap: Qm
+         } = yx, am = mm.getSourceFile(Ux).getFullText();
```

#### 78. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L2087` → after: `L1794-L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L1794-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L1794-L2073) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L2087)

```diff
-         for (let Um = this.activeTo.length - 1; Um >= 0 && this.activeTo[Um] > mm; Um--) Hm++;
+         if (xm && Hm)
+           for (const [xm, gm] of Object.entries(Hm)) xm !== (null !== mx && void 0 !== mx ? mx : Jm.e) && (Xm += gm.length);
+         const Om = function(mm, xm, Qm, am, Xm) {
+           const Om = mm.languageService.getFormattingEditsForDocument(am, Qa);
+           if (!Om.length) return Tm.b.error("Code is already formatted.");
+           Om.sort(((mm, xm) => xm.span.start - mm.span.start));
+           let nm = mm.getSourceFile(am).getFullText();
+           for (const gm of Om) nm = nm.slice(0, gm.span.start) + gm.qn + nm.slice(gm.span.start + gm.span.length);
+           return nm !== (Qm ? (0, Zm.p)(nm, Xm) : (0, Zm.l)(nm)) ? Tm.b.error("Formatting the code will go beyond the character limit.") : Tm.b.value(nm)
+         }(mm, 0, xm, Ux, Xm);
+         if (Om.isError()) return void bm({
+           message: Om.asError().message,
+           type: "warning"
+         });
+         const nm = Om.getValue();
+         nm && (ux.current.dispatch({
+ ... (264 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/364.js` (Changed code · before: `L2089-L2145` → after: `L2075-L2093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3eR2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-b99e60cfd5849ba173d2c684725c9b734da6095568e352dc2691a2884a0d1c3e) · [After (L2075-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/364.js#L2075-L2093) · [Before (L2089-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/364.js#L2089-L2145)

```diff
-       }
-     }
- 
-     function GH(mm, Hm, Um, dm, xm, Am) {
-       mm.goto(Hm), Um.goto(dm);
-       let Dm = dm + xm,
-         Bm = dm,
-         Pm = dm - Hm,
-         Lm = !!Am.boundChange;
-       for (let Fm = !1;;) {
-         let Hm = mm.to + Pm - Um.to,
-           dm = Hm || mm.endSide - Um.endSide,
-           xm = dm < 0 ? mm.to + Pm : Um.to,
-           hm = Math.min(xm, Dm);
-         if (mm.point || Um.point ? (mm.point && Um.point && TH(mm.point, Um.point) && wH(mm.activeForPoint(mm.to), Um.activeForPoint(Um.to)) || Am.comparePoint(Bm, hm, mm.point, Um.point), Fm = !1) : (Fm && Am.boundChange(Bm), hm > Bm && !wH(mm.active, Um.active) && Am.compareRan … [truncated]
-         Bm = xm, dm <= 0 && mm.next(), dm >= 0 && Um.next()
- ... (41 more removed lines; see GitHub link above)
+       }), [xm, yx, qm, Fx, bx, Ux, mx, Qx, ax, em, Yx, vx, rx, dx, Gx, Kx]);
+       if (!yx || !Cm && !Qx) return (0, EQ.jsx)("div", {
+         className: "CodeEditorContent",
+         children: (0, EQ.jsx)(Pm.c, {})
+       });
+       const Bx = Qx ? `plugin-${Qx}-${null!==ax&&void 0!==ax?ax:"index.ts"}` : Cm ? `collab-${Cm.clientID}` : `local-${xm}`;
+       return (0, EQ.jsx)(Om.s, {
+         value: Qx ? null !== Xx && void 0 !== Xx ? Xx : "" : Qm,
+         onChange: gm,
+         extensions: Ix,
+         className: "CodeEditorContent",
+         theme: zm ? Rx : "dark",
+         editable: em && !Qx,
+         basicSetup: Xa,
+         onCreateEditor: mm => {
+           var xm;
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/365.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/365.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999)

#### 1. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L4)

```diff
-   55447: (mm, Hm, Um) => {
+   55078: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6` → after: `L6-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L6-L256) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6)

```diff
-       e: () => dm
+       c: () => hx,
+       e: () => ox,
+       f: () => Px,
+       g: () => Ym,
+       k: () => Ux,
+       o: () => cm,
+       p: () => ex
+     });
+     var am = Qm(55085),
+       Xm = Qm(55090),
+       Om = Qm(55103);
+     class nm {
+       constructor(mm, xm, Qm, am) {
+         this.state = mm, this.pos = xm, this.explicit = Qm, this.view = am, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(mm) {
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6362` → after: `L259-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L259-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L259-L1275) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6362)

```diff
- declare var RegExp: RegExpConstructor;
+     function Zm(mm, xm) {
+       return mm ? xm ? mm + " " + xm : mm : xm
+     }
+ 
+     function km(mm, xm, Qm, am, Om, nm) {
+       let gm, Ym, cm = mm.textDirection == Xm.f.RTL,
+         Km = cm,
+         ym = !1,
+         em = "top",
+         Fm = xm.left - Om.left,
+         bm = Om.right - xm.right,
+         Vm = am.right - am.left,
+         Dm = am.bottom - am.top;
+       if (Km && Fm < Math.min(Vm, bm) ? Km = !1 : !Km && bm < Math.min(Vm, Fm) && (Km = !0), Vm <= (Km ? Fm : bm)) gm = Math.max(Om.top, Math.min(Qm.top, Om.bottom - Dm)) - xm.top, Ym = Math.min(400, Km ? Fm : bm);
+       else {
+         ym = !0, Ym = Math.min(400, (cm ? xm.right : Om.right - xm.left) - 30);
+ ... (1001 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6364` → after: `L1277-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L1277-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L1277-L4026) · [Before (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6364)

```diff
- declare var Error: ErrorConstructor;
+     function Px() {
+       return [kx, ux]
+     }
+     const tx = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+ 
+     function Jx(mm) {
+       for (let xm = 0; xm < 16; xm += 2)
+         if (tx.charCodeAt(xm) == mm) return tx.charAt(xm + 1);
+       return (0, am.eb)(mm < 128 ? mm : mm + 1)
+     }
+ 
+     function Ax(mm, xm) {
+       return mm.languageDataAt("closeBrackets", xm)[0] || bx
+     }
+     const Zx = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       kx = Xm.g.inputHandler.of(((mm, xm, Qm, Xm) => {
+ ... (2734 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6366-L6369` → after: `L4028-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4028-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L4028-L4737) · [Before (L6366-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6366-L6369)

```diff
- /**
-  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
-  */
- declare var JSON: JSON;
+     function Ox(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xm,
+         am = !1;
+       return mm.between(xm, Qm, ((mm, Xm) => {
+         mm < Qm && Xm > xm && (am = !0)
+       })), am ? mm.update({
+         filterFrom: xm,
+         filterTo: Qm,
+         filter: (mm, am) => mm >= Qm || am <= xm
+       }) : mm
+     }
+ 
+     function nx(mm, xm, Qm) {
+       var am;
+       let Xm = null;
+       return null === (am = mm.field(Xx, !1)) || void 0 === am || am.between(xm, Qm, ((mm, xm) => {
+ ... (694 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6371` → after: `L4739-L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4739-L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L4739-L4865) · [Before (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6371)

```diff
- declare var Array: ArrayConstructor;
+     function Dm(mm, xm, Qm) {
+       let am, {
+           diagnostics: Xm
+         } = mm.state.field(bm),
+         Om = -1,
+         nm = -1;
+       Xm.between(xm - (Qm < 0 ? 1 : 0), xm + (Qm > 0 ? 1 : 0), ((mm, Xm, gm) => {
+         let {
+           spec: Ym
+         } = gm;
+         if (xm >= mm && xm <= Xm && (mm == Xm || (xm > mm || Qm > 0) && (xm < Xm || Qm < 0))) return am = Ym.diagnostics, Om = mm, nm = Xm, !1
+       }));
+       let gm = mm.state.facet(Am).tooltipFilter;
+       return am && gm && (am = gm(am, mm.state)), am ? {
+         pos: Om,
+         end: nm,
+ ... (111 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6373` → after: `L4867-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L4867-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L4867-L5201) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6373)

```diff
- declare var ArrayBuffer: ArrayBufferConstructor;
+     function Zm(mm, xm) {
+       return mm ? xm ? (Qm, am) => xm(mm(Qm, am), am) : mm : xm
+     }
+ 
+     function km(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return [Am.of({
+         source: mm,
+         config: xm
+       }), Jm, Nm]
+     }
+ 
+     function om(mm) {
+       let xm = [];
+       if (mm) mm: for (let {
+           name: Qm
+ ... (319 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6375` → after: `L5203-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L5203-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L5203-L6281) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6375)

```diff
- declare var Int8Array: Int8ArrayConstructor;
+     function hm(mm) {
+       return "error" == mm ? 4 : "warning" == mm ? 3 : "info" == mm ? 2 : 1
+     }
+ 
+     function Um(mm) {
+       let xm = "hint",
+         Qm = 1;
+       for (let am of mm) {
+         let mm = hm(am.severity);
+         mm > Qm && (Qm = mm, xm = am.severity)
+       }
+       return xm
+     }
+     am.j;
+     const Nm = [bm, am.g.hx.compute([bm], (mm => {
+       let {
+ ... (1063 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6377` → after: `L6283-L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L6283-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L6283-L7985) · [Before (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6377)

```diff
- declare var Uint8Array: Uint8ArrayConstructor;
+     function om(mm, xm) {
+       for (let Qm in mm) "class" == Qm && xm.class ? xm.class += " " + mm.class : "style" == Qm && xm.style ? xm.style += ";" + mm.style : xm[Qm] = mm[Qm];
+       return xm
+     }
+     const Sm = Object.create(null);
+ 
+     function Tm(mm, xm, Qm) {
+       if (mm == xm) return !0;
+       mm || (mm = Sm), xm || (xm = Sm);
+       let am = Object.keys(mm),
+         Xm = Object.keys(xm);
+       if (am.length - (Qm && am.indexOf(Qm) > -1 ? 1 : 0) != Xm.length - (Qm && Xm.indexOf(Qm) > -1 ? 1 : 0)) return !1;
+       for (let Om of am)
+         if (Om != Qm && (-1 == Xm.indexOf(Om) || mm[Om] !== xm[Om])) return !1;
+       return !0
+     }
+ ... (1687 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6379` → after: `L7987-L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R7987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L7987-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L7987-L10579) · [Before (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6379)

```diff
- declare var Int16Array: Int16ArrayConstructor;
+     function hQ(mm) {
+       let xm = eQ.get(mm);
+       return xm && xm.setDOM(mm.cloneNode()), mm
+     }
+     class UQ extends sm {
+       constructor(mm) {
+         super(), this.tag = mm
+       }
+       eq(mm) {
+         return mm.tag == this.tag
+       }
+       toDOM() {
+         return document.createElement(this.tag)
+       }
+       updateDOM(mm) {
+         return mm.nodeName.toLowerCase() == this.tag
+ ... (2577 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6381` → after: `L10581-L12229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L10581-L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L10581-L12229) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6381)

```diff
- declare var Uint16Array: Uint16ArrayConstructor;
+     function vX(mm) {
+       let xm = mm.facet(xQ).filter((mm => "function" != typeof mm)),
+         Qm = mm.facet(aQ).filter((mm => "function" != typeof mm));
+       return Qm.length && xm.push(am.C.join(Qm)), xm
+     }
+     class cX {
+       constructor(mm, xm, Qm) {
+         let am = 0,
+           Xm = 0,
+           Om = 0;
+         this.viewports = Qm.map((Qm => {
+           let {
+             from: Xm,
+             to: Om
+           } = Qm, nm = xm.lineAt(Xm, pa.ByPos, mm, 0, 0).top, gm = xm.lineAt(Om, pa.ByPos, mm, 0, 0).bottom;
+           return am += gm - nm, {
+ ... (1633 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6383` → after: `L12231-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12231-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L12231-L12264) · [Before (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6383)

```diff
- declare var Int32Array: Int32ArrayConstructor;
+     function CX() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [LX.of(mm), HX, xO, QO, px.of(!0)]
+     }
+ 
+     function RX(mm) {
+       return mm.startState.facet(LX) != mm.state.facet(LX)
+     }
+     const HX = zX({
+       above: !0,
+       markers(mm) {
+         let {
+           state: xm
+         } = mm, Qm = xm.facet(LX), Xm = [];
+         for (let Om of xm.selection.iy) {
+           let nm = Om == xm.selection.main;
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6385` → after: `L12266-L12515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12266-L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L12266-L12515) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6385)

```diff
- declare var Uint32Array: Uint32ArrayConstructor;
+     function mO(mm, xm) {
+       xm.style.animationDuration = mm.facet(LX).cursorBlinkRate + "ms"
+     }
+     const xO = zX({
+         above: !1,
+         markers(mm) {
+           let xm = [],
+             {
+               main: Qm,
+               iy: Xm
+             } = mm.state.selection;
+           for (let am of Xm)
+             if (!am.empty)
+               for (let Qm of MX.forRange(mm, "cm-selectionBackground", am)) xm.push(Qm);
+           if (km.ios && !Qm.empty && mm.state.facet(LX).iosSelectionHandles) {
+             for (let Xm of MX.forRange(mm, "cm-selectionHandle cm-selectionHandle-start", am.m.cursor(Qm.from, 1))) xm.push(Xm);
+ ... (234 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6387` → after: `L12517-L13313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L12517-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L12517-L13313) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6387)

```diff
- declare var Float32Array: Float32ArrayConstructor;
+     function FO() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [eO.of(mm), bO || (bO = Cx.fromClass(class {
+         constructor(mm) {
+           this.view = mm, this.hx = fm.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(mm.state.facet(eO)), this.hx = this.decorator.createDeco(mm)
+         }
+         makeDecorator(mm) {
+           return new YO({
+             regexp: mm.specialChars,
+             decoration: (xm, Qm, Xm) => {
+               let {
+                 doc: Om
+               } = Qm.state, nm = (0, am.Q)(xm[0], 0);
+               if (9 == nm) {
+                 let mm = Om.lineAt(Xm),
+                   xm = Qm.state.tabSize,
+ ... (781 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6389` → after: `L13315-L13398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13315-L13398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L13315-L13398) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6389)

```diff
- declare var Float64Array: Float64ArrayConstructor;
+     function CO(mm, xm) {
+       let Qm = mm.plugin(RO),
+         am = Qm ? Qm.specs.indexOf(xm) : -1;
+       return am > -1 ? Qm.panels[am] : null
+     }
+     const RO = Cx.fromClass(class {
+       constructor(mm) {
+         this.input = mm.state.facet(xn), this.specs = this.input.filter((mm => mm)), this.panels = this.specs.map((xm => xm(mm)));
+         let xm = mm.state.facet(LO);
+         this.top = new HO(mm, !0, xm.topContainer), this.bottom = new HO(mm, !1, xm.bottomContainer), this.top.sync(this.panels.filter((mm => mm.top))), this.bottom.sync(this.panels.filter((mm => !mm.top)));
+         for (let Qm of this.panels) Qm.dom.classList.add("cm-panel"), Qm.mount && Qm.mount()
+       }
+       update(mm) {
+         let xm = mm.state.facet(LO);
+         this.top.container != xm.topContainer && (this.top.sync([]), this.top = new HO(mm.view, !0, xm.topContainer)), this.bottom.container != xm.bottomContainer && (this.bottom.sync([]), this.bottom = new HO(mm.view, !1, xm.bottomContainer)), this.top.syncClasses(), this.bottom … [truncated]
+         let Qm = mm.state.facet(xn);
+ ... (68 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6391-L6395` → after: `L13400-L13505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13400-L13505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L13400-L13505) · [Before (L6391-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6391-L6395)

```diff
- /**
-  * Evaluates JavaScript code and executes it.
-  * @param x A String value that contains valid JavaScript code.
-  */
- declare function eval(x: string): any;
+     function Qn(mm, xm) {
+       let Qm, Xm = new Promise((mm => Qm = mm)),
+         Om = mm => function(mm, xm, Qm) {
+           let am = xm.content ? xm.content(mm, (() => nm(null))) : null;
+           if (!am) {
+             if (am = (0, ym.b)("form"), xm.input) {
+               let mm = (0, ym.b)("input", xm.input);
+               /^(text|password|number|email|tel|url)$/.test(mm.type) && mm.classList.add("cm-textfield"), mm.name || (mm.name = "input"), am.appendChild((0, ym.b)("label", (xm.label || "") + ": ", mm))
+             } else am.appendChild(document.createTextNode(xm.label || ""));
+             am.appendChild(document.createTextNode(" ")), am.appendChild((0, ym.b)("button", {
+               class: "cm-button",
+               type: "submit"
+             }, xm.submitLabel || "OK"))
+           }
+           let Xm = "FORM" == am.nodeName ? [am] : am.querySelectorAll("form");
+           for (let gm = 0; gm < Xm.length; gm++) {
+ ... (90 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6397-L6402` → after: `L13507-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13507-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L13507-L13594) · [Before (L6397-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6397-L6402)

```diff
- interface ErrorConstructor {
-     /**
-      * Indicates whether the argument provided is a built-in Error instance or not.
-      */
-     isError(error: unknown): error is Error;
- }
+     function en(mm) {
+       let xm = [Fn];
+       return mm && !1 === mm.fixed && xm.push(yn.of(!0)), xm
+     }
+     const Fn = Cx.fromClass(class {
+       constructor(mm) {
+         this.view = mm, this.domAfter = null, this.prevViewport = mm.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.vi … [truncated]
+         for (let xm of this.gutters) "after" == xm.config.side ? this.getDOMAfter().appendChild(xm.dom) : this.dom.appendChild(xm.dom);
+         this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), mm.scrollDOM.insertBefore(this.dom, mm.contentDOM)
+       }
+       getDOMAfter() {
+         return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domA … [truncated]
+       }
+       update(mm) {
+         if (this.updateGutters(mm)) {
+           let xm = this.prevViewport,
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6404-L6410` → after: `L13596-L17110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L13596-L17110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L13596-L17110) · [Before (L6404-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6404-L6410)

```diff
- interface Math {
-     /**
-      * Returns the nearest half precision float representation of a number.
-      * @param x A numeric expression.
-      */
-     f16round(x: number): number;
- }`
+     function bn(mm) {
+       return Array.isArray(mm) ? mm : [mm]
+     }
+ 
+     function Vn(mm, xm, Qm) {
+       for (; mm.value && mm.from <= Qm;) mm.from == Qm && xm.push(mm.value), mm.next()
+     }
+     class Dn {
+       constructor(mm, xm, Qm) {
+         this.gutter = mm, this.height = Qm, this.i = 0, this.cursor = am.C.iter(mm.markers, xm.from)
+       }
+       addElement(mm, xm, Qm) {
+         let {
+           gutter: am
+         } = this, Xm = (xm.top - this.height) / mm.scaleY, Om = xm.height / mm.scaleY;
+         if (this.i == am.elements.length) {
+ ... (3499 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6412` → after: `L17112-L17137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R17112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L17112-L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L17112-L17137) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6412)

```diff
-   55441: (mm, Hm, Um) => {
+   55096: (mm, xm, Qm) => {
+     function am() {
+       var mm = arguments[0];
+       "string" == typeof mm && (mm = document.createElement(mm));
+       var xm = 1,
+         Qm = arguments[1];
+       if (Qm && "object" == typeof Qm && null == Qm.nodeType && !Array.isArray(Qm)) {
+         for (var am in Qm)
+           if (Object.prototype.hasOwnProperty.call(Qm, am)) {
+             var Om = Qm[am];
+             "string" == typeof Om ? mm.setAttribute(am, Om) : null != Om && (mm[am] = Om)
+           } xm++
+       }
+       for (; xm < arguments.length; xm++) Xm(mm, arguments[xm]);
+       return mm
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6414` → after: `L17139-L17144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R17139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L17139-L17144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L17139-L17144) · [Before (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6414)

```diff
-       d: () => dm
+       b: () => am
+     })
+   },
+   55093: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => nm
```

#### 21. `bundles/bloxd.io/chunks/js/365.js` (Changed code · before: `L6416-L7475` → after: `L17146-L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999R17146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-fb3ba625e90f52a8f8b078f687a1fba5414c2e77238f694e283f302af3f86999) · [After (L17146-L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/365.js#L17146-L17228) · [Before (L6416-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/365.js#L6416-L7475)

```diff
-     const dm = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (1044 more removed lines; see GitHub link above)
+     const am = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       Xm = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       Om = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class nm {
+       constructor(mm, xm) {
+         this.rules = [];
+         let {
+           finish: Qm
+         } = xm || {};
+ 
+         function am(mm) {
+           return /^@/.test(mm) ? [mm] : mm.split(/,\s*/)
+         }
+ 
+         function Xm(mm, xm, Om, nm) {
+           let gm = [],
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/366.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/366.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c)

#### 1. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L9` → after: `L4-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L4-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L4-L1309) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L4-L9)

```diff
-   55456: (mm, Hm, Um) => {
-     function dm() {
-       return dm = Object.assign ? Object.assign.bind() : function(mm) {
-         for (var Hm = 1; Hm < arguments.length; Hm++) {
-           var Um = arguments[Hm];
-           for (var dm in Um)({}).hasOwnProperty.call(Um, dm) && (mm[dm] = Um[dm])
+   55085: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Px,
+       f: () => fm,
+       ChangeSet: () => hm,
+       j: () => sx,
+       m: () => lm,
+       o: () => Ux,
+       s: () => Wm,
+       u: () => Gm,
+       x: () => Ox,
+       C: () => lx,
+       B: () => Mx,
+       G: () => wx,
+       J: () => Ax,
+       K: () => Hm,
+ ... (1290 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L12` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1312) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L12)

```diff
-       }, dm.apply(null, arguments)
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L14-L18` → after: `L1314-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1314-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1314-L1439) · [Before (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L14-L18)

```diff
-     Um.d(Hm, {
-       d: () => bm,
-       f: () => Bm
-     });
-     var xm = !1;
+     Ax.reconfigure = Ax.define(), Ax.appendConfig = Ax.define();
+     class Zx {
+       constructor(mm, xm, Qm, am, Xm, Om) {
+         this.startState = mm, this.changes = xm, this.selection = Qm, this.effects = am, this.annotations = Xm, this.scrollIntoView = Om, this._doc = null, this._state = null, Qm && Mm(Qm, xm.newLength), Xm.some((mm => mm.type == Zx.time)) || (this.annotations = Xm.concat(Zx.time … [truncated]
+       }
+       static create(mm, xm, Qm, am, Xm, Om) {
+         return new Zx(mm, xm, Qm, am, Xm, Om)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L20` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1441) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L20)

```diff
-       xm = "undefined" !== typeof localStorage
+       fx = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
```

#### 5. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L22-L87` → after: `L1443-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1443-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1443-L1457) · [Before (L22-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L22-L87)

```diff
-     var Am = "undefined" !== typeof process,
-       Dm = xm && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Am && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(mm) {
-         return ""
-       };
- 
-     function Bm(mm, Hm, Um, xm, Am) {
-       void 0 === xm && (xm = {});
-       var Dm = dm({}, Fm(Um), xm),
- ... (50 more removed lines; see GitHub link above)
+ 
+     function hx(mm) {
+       return xm => {
+         if (!/\S/.test(xm)) return sx.Space;
+         if (function(mm) {
+             if (fx) return fx.test(mm);
+             for (let xm = 0; xm < mm.length; xm++) {
+               let Qm = mm[xm];
+               if (/\w/.test(Qm) || Qm > "\x80" && (Qm.toUpperCase() != Qm.toLowerCase() || Gx.test(Qm))) return !0
+             }
+             return !1
+           }(xm)) return sx.Word;
+         for (let Qm = 0; Qm < mm.length; Qm++)
+           if (xm.indexOf(mm[Qm]) > -1) return sx.Word;
+         return sx.Other
```

#### 6. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L89-L114` → after: `L1459-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1459-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1459-L1613) · [Before (L89-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: mm,
-         languageService: bm,
-         getSourceFile: function(mm) {
-           var Hm;
-           return null == (Hm = bm.getProgram()) ? void 0 : Hm.getSourceFile(mm)
-         },
-         createFile: function(mm, Hm) {
-           Lm(Um.createSourceFile(mm, Hm, Dm.target, !1))
-         },
-         updateFile: function(mm, Hm, dm) {
-           var xm = bm.getProgram().getSourceFile(mm);
-           if (!xm) throw new Error("Did not find a source file for " + mm);
-           var Am = xm.text,
-             Dm = null != dm ? dm : Um.createTextSpan(0, Am.length),
- ... (10 more removed lines; see GitHub link above)
+     }
+     class Ux {
+       constructor(mm, xm, Qm, am, Xm, Om) {
+         this.config = mm, this.doc = xm, this.selection = Qm, this.values = am, this.status = mm.statusTemplate.slice(), this.computeSlot = Xm, Om && (Om._state = this);
+         for (let nm = 0; nm < this.config.dynamicSlots.length; nm++) cx(this, nm << 1);
+         this.computeSlot = null
+       }
+       field(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qm = this.config.address[mm.id];
+         if (null != Qm) return cx(this, Qm), Kx(this, Qm);
+         if (xm) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var mm = arguments.length, xm = new Array(mm), Qm = 0; Qm < mm; Qm++) xm[Qm] = arguments[Qm];
+         return Tx(this, xm, !0)
+ ... (139 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L119-L120` → after: `L1624-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1624-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1624-L1657) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L119-L120)

```diff
-     function Pm(mm) {
-       throw new Error("Method '" + mm + "' is not implemented.")
+     function Nx(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         am = {};
+       for (let Xm of mm)
+         for (let mm of Object.keys(Xm)) {
+           let xm = Xm[mm],
+             Om = am[mm];
+           if (void 0 === Om) am[mm] = xm;
+           else if (Om === xm || void 0 === xm);
+           else {
+             if (!Object.hasOwnProperty.call(Qm, mm)) throw new Error("Config merge conflict for field " + mm);
+             am[mm] = Qm[mm](Om, xm)
+           }
+         }
+       for (let Xm in xm) void 0 === am[Xm] && (am[Xm] = xm[Xm]);
+       return am
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L124-L128` → after: `L1661-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1661-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1661-L1669) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L124-L128)

```diff
-       return function() {
-         for (var Um = arguments.length, dm = new Array(Um), xm = 0; xm < Um; xm++) dm[xm] = arguments[xm];
-         var Am = Hm.apply(void 0, dm),
-           Bm = "string" === typeof Am ? Am.slice(0, 80) + "..." : Am;
-         return Dm.apply(void 0, ["> " + mm].concat(dm)), Dm("< " + Bm), Am
+       return mm == xm || mm.constructor == xm.constructor && mm.eq(xm)
+     }
+     wx.prototype.startSide = wx.prototype.endSide = 0, wx.prototype.point = !1, wx.prototype.mapMode = Gm.TrackDel;
+     class Ex {
+       constructor(mm, xm, Qm) {
+         this.from = mm, this.to = xm, this.value = Qm
+       }
+       static create(mm, xm, Qm) {
+         return new Ex(mm, xm, Qm)
```

#### 9. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L150-L195` → after: `L1673-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1673-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1673-L1846) · [Before (L150-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L150-L195)

```diff
-     function bm(mm) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return Pm("createDirectory")
-         },
-         directoryExists: Lm("directoryExists", (function(Hm) {
-           return Array.from(mm.keys()).some((function(mm) {
-             return mm.startsWith(Hm)
-           }))
-         })),
-         exit: function() {
-           return Pm("exit")
-         },
-         fileExists: Lm("fileExists", (function(Hm) {
-           return mm.has(Hm) || mm.has(hm(Hm))
- ... (30 more removed lines; see GitHub link above)
+     function Bx(mm, xm) {
+       return mm.from - xm.from || mm.value.startSide - xm.value.startSide
+     }
+     class px {
+       constructor(mm, xm, Qm, am) {
+         this.from = mm, this.to = xm, this.value = Qm, this.maxPoint = am
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           Xm = Qm ? this.to : this.from;
+         for (let Om = am, nm = Xm.length;;) {
+           if (Om == nm) return Om;
+           let am = Om + nm >> 1,
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/366.js` (Changed code · before: `L201-L218` → after: `L1904-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558cR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-6ca078081a9281bc05844609209aedcd97dc97c9773be6cd731f941cea16558c) · [After (L1904-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/366.js#L1904-L1954) · [Before (L201-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/366.js#L201-L218)

```diff
-       var xm = new Map;
-       return {
-         compilerHost: dm({}, mm, {
-           getCanonicalFileName: function(mm) {
-             return mm
-           },
-           getDefaultLibFileName: function() {
-             return "/" + Um.getDefaultLibFileName(Hm)
-           },
-           getNewLine: function() {
-             return mm.newLine
-           },
-           getSourceFile: function(dm, Am) {
-             var Dm, Bm;
-             return xm.get(dm) || (Bm = Um.createSourceFile(dm, mm.readFile(dm), null != (Dm = null != Am ? Am : Hm.target) ? Dm : Fm(Um).target, !1), xm.set(Bm.fileName, Bm), Bm)
-           },
- ... (2 more removed lines; see GitHub link above)
+       let am = new Map;
+       for (let Om of mm)
+         for (let mm = 0; mm < Om.chunk.length; mm++) Om.chunk[mm].maxPoint <= 0 && am.set(Om.chunk[mm], Om.chunkPos[mm]);
+       let Xm = new Set;
+       for (let Om of xm)
+         for (let mm = 0; mm < Om.chunk.length; mm++) {
+           let xm = am.get(Om.chunk[mm]);
+           null == xm || (Qm ? Qm.mapPos(xm) : xm) != Om.chunkPos[mm] || (null === Qm || void 0 === Qm ? void 0 : Qm.touchesRange(xm, xm + Om.chunk[mm].length)) || Xm.add(Om.chunk[mm])
+         }
+       return Xm
+     }
+     class Wx {
+       constructor(mm, xm, Qm) {
+         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = mm, this.skip = xm, this.minPoint = Qm, this.rank = am
+       }
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/367.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/367.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4)

#### 1. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L22973` → after: `L4-L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L4-L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/367.js#L4-L6291) · [Before (L4-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/367.js#L4-L22973)

```diff
-   55469: (mm, Hm, Um) => {
-     var dm = "/index.js",
-       xm = {};
-     (mm => {
-       var Hm = Object.defineProperty,
-         xm = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (mm, Um) => {
-           for (var dm in Um) Hm(mm, dm, {
-             get: Um[dm],
-             enumerable: !0
-           })
-         }),
-         Am = {};
-       xm(Am, {
-         ANONYMOUS: () => O2,
-         AccessFlags: () => LA,
-         AssertionLevel: () => pU,
- ... (22954 more removed lines; see GitHub link above)
+   55154: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am
+     });
+     const am = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+ ... (6272 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L22975-L22977` → after: `L6293-L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6293-L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/367.js#L6293-L6298) · [Before (L22975-L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/367.js#L22975-L22977)

```diff
-       function Yo(mm) {
-         return 321 === mm.kind
-       }
+ /**
+  * Make all properties in T required
+  */
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
```

#### 3. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L22979-L22981` → after: `L6300-L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6300-L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/367.js#L6300-L6305) · [Before (L22979-L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/367.js#L22979-L22981)

```diff
-       function io(mm) {
-         return 323 === mm.kind
-       }
+ /**
+  * Make all properties in T readonly
+  */
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
```

#### 4. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L22983-L22985` → after: `L6307-L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6307-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/367.js#L6307-L6312) · [Before (L22983-L22985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/367.js#L22983-L22985)

```diff
-       function mz(mm) {
-         return 324 === mm.kind
-       }
+ /**
+  * From T, pick a set of properties whose keys are in the union K
+  */
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
```

#### 5. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L22987-L22989` → after: `L6314-L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6314-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/367.js#L6314-L6319) · [Before (L22987-L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/367.js#L22987-L22989)

```diff
-       function Hz(mm) {
-         return 329 === mm.kind
-       }
+ /**
+  * Construct a type with a set of properties K of type T
+  */
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
```

#### 6. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L22991-L22993` → after: `L6321-L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6321-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/367.js#L6321-L6324) · [Before (L22991-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/367.js#L22991-L22993)

```diff
-       function Uz(mm) {
-         return 331 === mm.kind
-       }
+ /**
+  * Exclude from T those types that are assignable to U
+  */
+ type Exclude<T, U> = T extends U ? never : T;
```

#### 7. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L22995-L22997` → after: `L6326-L6329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6326-L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/367.js#L6326-L6329) · [Before (L22995-L22997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/367.js#L22995-L22997)

```diff
-       function dz(mm) {
-         return 333 === mm.kind
-       }
+ /**
+  * Extract from T those types that are assignable to U
+  */
+ type Extract<T, U> = T extends U ? T : never;
```

#### 8. `bundles/bloxd.io/chunks/js/367.js` (Changed code · before: `L22999-L125586` → after: `L6331-L7475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4R6331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-d684c8c00a310adcc8e8056226608e7fc88c1f62ba5ef5830659fcfbeb9707a4) · [After (L6331-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/367.js#L6331-L7475) · [Before (L22999-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/367.js#L22999-L125586)

```diff
-       function xz(mm) {
-         return 339 === mm.kind
-       }
- 
-       function Az(mm) {
-         return 334 === mm.kind
-       }
- 
-       function Dz(mm) {
-         return 335 === mm.kind
-       }
- 
-       function Bz(mm) {
-         return 336 === mm.kind
-       }
- 
- ... (102572 more removed lines; see GitHub link above)
+ /**
+  * Construct a type with the properties of T except for those in type K.
+  */
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
+ /**
+  * Provides functionality common to all JavaScript objects.
+  */
+ declare var Object: ObjectConstructor;
+ 
+ ... (1129 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 1. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/368.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/368.js#L4)

```diff
-   55759: (mm, Hm, Um) => {
+   55161: (mm, xm, Qm) => {
+     function am() {
+       return am = Object.assign ? Object.assign.bind() : function(mm) {
+         for (var xm = 1; xm < arguments.length; xm++) {
+           var Qm = arguments[xm];
+           for (var am in Qm)({}).hasOwnProperty.call(Qm, am) && (mm[am] = Qm[am])
+         }
+         return mm
+       }, am.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/368.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/368.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => Lm
+       e: () => em,
+       g: () => gm
```

#### 3. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L11` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/368.js#L18-L117) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/368.js#L8-L11)

```diff
-     var dm = Um(4963),
-       xm = Um(43312),
-       Am = Um(55469),
-       Dm = Um.n(Am);
+     var Xm = !1;
+     try {
+       Xm = "undefined" !== typeof localStorage
+     } catch (bm) {}
+     var Om = "undefined" !== typeof process,
+       nm = Xm && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Om && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(mm) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L14-L22` → after: `L120-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L120-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/368.js#L120-L197) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/368.js#L14-L22)

```diff
-       return Dm().isImportDeclaration(mm) && Dm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
-         const Hm = mm.importClause;
-         if (!Hm) return !0;
-         if (Hm.isTypeOnly) return !1;
-         const Um = Hm.namedBindings;
-         return !(Um && !Dm().isNamespaceImport(Um)) || !!Hm.name || Um.elements.some((mm => !mm.isTypeOnly))
-       }(mm) || Dm().isExportDeclaration(mm) && mm.moduleSpecifier && Dm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
-         return !mm.isTypeOnly && (!mm.exportClause || !Dm().isNamedExports(mm.exportClause) || 0 === mm.exportClause.elements.length || mm.exportClause.elements.some((mm => !mm.isTypeOnly)))
-       }(mm) ? mm.moduleSpecifier.text : Dm().isImportEqualsDeclaration(mm) && !mm.isTypeOnly && Dm().isExternalModuleReference(mm.moduleReference) && mm.moduleReference.expression && Dm().isStringLiteral(mm.moduleReference.expression) ? mm.moduleReference.expression.text : Dm().i … [truncated]
+       throw new Error("Method '" + mm + "' is not implemented.")
+     }
+ 
+     function cm(mm, xm) {
+       return function() {
+         for (var Qm = arguments.length, am = new Array(Qm), Xm = 0; Xm < Qm; Xm++) am[Xm] = arguments[Xm];
+         var Om = xm.apply(void 0, am),
+           gm = "string" === typeof Om ? Om.slice(0, 80) + "..." : Om;
+         return nm.apply(void 0, ["> " + mm].concat(am)), nm("< " + gm), Om
+       }
+     }
+     var Km = function(mm) {
+         return am({}, mm.getDefaultCompilerOptions(), {
+           jsx: mm.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L26-L79` → after: `L201-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L201-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/368.js#L201-L231) · [Before (L26-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/368.js#L26-L79)

```diff
-       if (!Hm.startsWith("./") && !Hm.startsWith("../")) return;
-       const xm = ((mm.includes("/") ? mm.slice(0, mm.lastIndexOf("/") + 1) : "") + Hm).split("/"),
-         Am = [];
-       for (const dm of xm)
-         if ("" !== dm && "." !== dm)
-           if (".." !== dm) Am.push(dm);
-           else {
-             if (0 === Am.length) return;
-             Am.pop()
-           } const Dm = Am.join("/");
-       for (const Bm of [Dm, `${Dm}.ts`, `${Dm}.js`])
-         if (Bm in Um && !(0, dm.n)(Bm)) return Bm
-     }
- 
-     function Lm(mm) {
-       const Hm = new Set,
- ... (38 more removed lines; see GitHub link above)
+       var Xm = new Map;
+       return {
+         compilerHost: am({}, mm, {
+           getCanonicalFileName: function(mm) {
+             return mm
+           },
+           getDefaultLibFileName: function() {
+             return "/" + Qm.getDefaultLibFileName(xm)
+           },
+           getNewLine: function() {
+             return mm.newLine
+           },
+           getSourceFile: function(am, Om) {
+             var nm, gm;
+             return Xm.get(am) || (gm = Qm.createSourceFile(am, mm.readFile(am), null != (nm = null != Om ? Om : xm.target) ? nm : Km(Qm).target, !1), Xm.set(gm.fileName, gm), gm)
+           },
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L33` → after: `L4-L113816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4-L113816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L4-L113816) · [Before (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L4-L33)

```diff
-   55526: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       default: () => cm
-     });
-     var dm = Um(50),
-       xm = Um(8483),
-       Am = Um(2317),
-       Dm = Um(1319),
-       Bm = Um.n(Dm),
-       Pm = Um(1946),
-       Lm = Um(6100),
-       Fm = Um(1471),
-       hm = Um(8455),
-       bm = Um(8523),
-       am = Um(8470),
-       km = Um(8474),
- ... (14 more removed lines; see GitHub link above)
+   55175: (mm, xm, Qm) => {
+     var am = "/index.js",
+       Xm = {};
+     (mm => {
+       var xm = Object.defineProperty,
+         Xm = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (mm, Qm) => {
+           for (var am in Qm) xm(mm, am, {
+             get: Qm[am],
+             enumerable: !0
+           })
+         }),
+         Om = {};
+       Xm(Om, {
+         ANONYMOUS: () => q7,
+         AccessFlags: () => gO,
+         AssertionLevel: () => tQ,
+ ... (113797 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L36-L96` → after: `L113819-L122568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR113819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L113819-L122568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L113819-L122568) · [Before (L36-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L36-L96)

```diff
-       let Um = "";
-       const dm = [],
-         xm = "-" !== Hm[0].marker ? "ol" : "ul";
-       for (const {
-           indent: Am,
-           content: Dm
-         }
-         of Hm) {
-         for (; dm.length > 0 && Am < dm[dm.length - 1];) Um += `</${xm}></li>`, dm.pop();
-         (0 === dm.length || Am > dm[dm.length - 1]) && (dm.length > 0 && (Um = Um.replace(/<\/li>$/, "")), Um += `<${xm} class="DocsList">`, dm.push(Am)), Um += `<li class="DocsListItem">${Dm}</li>`
-       }
-       for (; dm.length > 0;) Um += `</${xm}>`, dm.pop(), dm.length > 0 && (Um += "</li>");
-       return Um
-     }
-     hm.e.registerLanguage("javascript", am.b), hm.e.registerLanguage("typescript", km.e);
- 
- ... (45 more removed lines; see GitHub link above)
+ 
+       function iDm(mm, xm, Qm, am) {
+         const Xm = ua.checkDefined(WDm.SmartIndenter.getContainingList(am, Qm)),
+           Om = GF(Xm, am);
+         ua.assert(-1 !== Om), 1 !== Xm.length ? (ua.assert(!xm.has(am), "Deleting a node twice"), xm.add(am), mm.deleteRange(Qm, {
+           pos: fDm(Qm, am),
+           end: Om === Xm.length - 1 ? TDm(Qm, am, {}) : hDm(Qm, am, Xm[Om - 1], Xm[Om + 1])
+         })) : MDm(mm, Qm, am)
+       }(mm => {
+         function xm(mm, xm, Qm) {
+           if (Qm.parent.name) {
+             const am = ua.checkDefined(A9(xm, Qm.pos - 1));
+             mm.deleteRange(xm, {
+               pos: am.getStart(xm),
+               end: Qm.end
+             })
+ ... (8734 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L98-L113` → after: `L122570-L124395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR122570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L122570-L124395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L122570-L124395) · [Before (L98-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L98-L113)

```diff
-       },
-       cm = (0, dm.memo)((function(mm) {
-         var Hm, Um, Dm, am, km, cm, Xm;
-         let {
-           popOutDocs: tm,
-           hideDocs: jm,
-           tutorialEnabled: Zm
-         } = mm;
-         const [Cm, nm] = (0, dm.useState)(xm.c[0].id), om = (0, dm.useRef)(null), zm = (0, dm.useRef)(null), [Jm, um] = (0, dm.useState)(""), [Tm, em] = (0, dm.useState)(0), [Sm, rm] = (0, dm.useState)(null), [gm, ym] = (0, dm.useState)(!1), [Em, Vm] = (0, dm.useState)(160), Wm = … [truncated]
-         (0, dm.useEffect)((() => {
-           Ym && Jm.length > 0 && (um(""), wm((mm => mm + 1)))
-         }), [Ym, Jm]);
-         const im = Jm.length > 0,
-           mH = (0, dm.useMemo)((() => function(mm) {
-             if (!mm) return [];
-             const Hm = mm.toLowerCase(),
+         return 1 === gm.size ? Jx(gm.values()) : gm;
+ 
+         function bm(mm, xm) {
+           const Qm = Om(mm, xm);
+           if (!Qm || !nm) return Qm;
+           for (const am of Qm) nm(am, (xm => {
+             const Qm = cm.getOriginalLocationEnsuringConfiguredProject(mm, xm);
+             if (!Qm) return;
+             const am = cm.getScriptInfo(Qm.fileName);
+             for (const mm of am.containingProjects) mm.isOrphan() || gm.has(mm) || Ym.enqueue({
+               project: mm,
+               location: Qm
+             });
+             const Xm = cm.getSymlinkedProjects(am);
+             Xm && Xm.forEach(((mm, xm) => {
+               for (const am of mm) am.isOrphan() || gm.has(am) || Ym.enqueue({
+ ... (1810 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L115-L130` → after: `L124397-L124420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR124397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L124397-L124420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L124397-L124420) · [Before (L115-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L115-L130)

```diff
-             for (const dm of xm.c) {
-               const mm = dm.content.toLowerCase();
-               let xm = 0,
-                 Am = -1,
-                 Dm = 0,
-                 Bm = mm.indexOf(Hm, Dm);
-               for (; - 1 !== Bm;) - 1 === Am && (Am = Bm), xm++, Dm = Bm + Hm.length, Bm = mm.indexOf(Hm, Dm);
-               if (0 === xm) continue;
-               const Pm = Math.max(0, Am - 40),
-                 Lm = Math.min(dm.content.length, Am + Hm.length + 40),
-                 Fm = (Pm > 0 ? "..." : "") + dm.content.slice(Pm, Lm).replace(/\n/g, " ") + (Lm < dm.content.length ? "..." : "");
-               Um.push({
-                 doc: dm,
-                 matchCount: xm,
-                 snippet: Fm
-               })
+             return this.projectService.loadAncestorProjectTree(), this.projectService.forEachEnabledProject((mm => {
+               const xm = mm.getLanguageService().getEditsForFileRename(Qm, am, Xm, Om),
+                 Ym = [];
+               for (const Qm of xm) nm.has(Qm.fileName) || (gm.push(Qm), Ym.push(Qm.fileName));
+               for (const Qm of Ym) nm.add(Qm)
+             })), xm ? gm.map((mm => this.mapTextChangeToCodeEdit(mm))) : gm
+           }
+           getCodeFixes(mm, xm) {
+             const {
+               file: Qm,
+               project: am
+             } = this.getFileAndProject(mm), Xm = am.getScriptInfoForNormalizedPath(Qm), {
+               startPosition: Om,
+               endPosition: nm
+             } = this.getStartAndEndPosition(mm, Xm);
+             let gm;
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L132-L151` → after: `L124422-L124532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR124422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L124422-L124532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L124422-L124532) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L132-L151)

```diff
-             return Um.sort(((mm, Hm) => Hm.matchCount - mm.matchCount)), Um
-           }(Jm)), [Jm]),
-           HH = im ? null !== (Hm = null !== (Um = null === (Dm = mH.find((mm => mm.doc.id === Cm))) || void 0 === Dm ? void 0 : Dm.doc) && void 0 !== Um ? Um : null === (am = mH[0]) || void 0 === am ? void 0 : am.doc) && void 0 !== Hm ? Hm : null : null !== (km = xm.c.find((mm => … [truncated]
-           {
-             t: UH
-           } = (0, Fm.I)(),
-           dH = UH("codeEditor:copySnippet"),
-           xH = (0, dm.useMemo)((() => HH ? function(mm, Hm, Um, dm) {
-             let xm = Hm;
-             xm = xm.replace(/\r\n/g, "\n");
-             const Am = [];
-             xm = xm.replace(/```(\w*)\n([\s\S]*?)```/g, ((mm, Hm, dm) => {
-               const xm = Am.length;
-               let Dm = lm(dm);
-               try {
-                 Dm = hm.e.highlight(dm.trimEnd(), {
- ... (4 more removed lines; see GitHub link above)
+             return xm ? gm.map((mm => this.mapCodeFixAction(mm))) : gm
+           }
+           getCombinedCodeFix(mm, xm) {
+             let {
+               scope: Qm,
+               fixId: am
+             } = mm;
+             ua.assert("file" === Qm.type);
+             const {
+               file: Xm,
+               project: Om
+             } = this.getFileAndProject(Qm.args), nm = Om.getLanguageService().getCombinedCodeFix({
+               type: "file",
+               fileName: Xm
+             }, am, this.getFormatOptions(Xm), this.getPreferences(Xm));
+             return xm ? {
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L153-L163` → after: `L124534-L124763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR124534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L124534-L124763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L124534-L124763) · [Before (L153-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L153-L163)

```diff
-               return Am.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${Hm}"><code>${Dm}</code></pre>${Nm(Um,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${xm}\0`
-             })), xm = xm.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((Hm, dm, xm) => {
-               const Dm = Am.length,
-                 Bm = 2 === dm.length ? xm.replace(/^ (.*) $/, "$1") : xm;
-               let Pm = lm(Bm);
-               try {
-                 "apiReference" !== mm && "callbacks" !== mm || (Pm = hm.e.highlight(Bm.trimEnd().replaceAll("\\|", "|"), {
-                   language: "typescript"
-                 }).value)
-               } catch (Lm) {
-                 console.warn("Could not highlight documentation snippet", Lm)
+             }(mm)
+           }
+           convertTextChangeToCodeEdit(mm, xm) {
+             return {
+               start: xm.positionToLineOffset(mm.span.start),
+               end: xm.positionToLineOffset(mm.span.start + mm.span.length),
+               qn: mm.qn ? mm.qn : ""
+             }
+           }
+           getBraceMatching(mm, xm) {
+             const {
+               file: Qm,
+               languageService: am
+             } = this.getFileAndLanguageServiceForSyntacticOperation(mm), Xm = this.projectService.getScriptInfoForNormalizedPath(Qm), Om = this.gJ(mm, Xm), nm = am.getBraceMatchingAtPosition(Qm, Om);
+             return nm ? xm ? nm.map((mm => HAm(mm, Xm))) : nm : void 0
+           }
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L165-L171` → after: `L124765-L124783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR124765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L124765-L124783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L124765-L124783) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L165-L171)

```diff
-               return Am.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${Pm}</code>${Nm(Um,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${Dm}\0`
-             })), xm = lm(xm), xm = xm.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), xm = xm.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), xm = xm.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), xm = xm.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'),  … [truncated]
-             for (let Dm = 0; Dm < Am.length; Dm++) xm = xm.replace(`\0PLACEHOLDER_${Dm}\0`, Am[Dm]);
-             if (dm) {
-               const mm = lm(dm).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
-                 Hm = new RegExp(mm, "gi");
-               xm = xm.replace(/([^<>]+)(?=<|$)/g, (mm => mm.replace(Hm, (mm => `<mark class="DocsHighlight">${mm}</mark>`))))
+               null == (Xm = QX) || Xm.instant(QX.Phase.Session, "response", {
+                 seq: Km.seq,
+                 command: Km.command,
+                 success: !!Om
+               }), Om ? this.doOutput(Om, Km.command, Km.seq, !0, gm) : nm && this.doOutput(void 0, Km.command, Km.seq, !1, gm, "No content available.")
+             } catch (Fm) {
+               if (null == (Om = QX) || Om.popAll(), Fm instanceof UX) return null == (nm = QX) || nm.instant(QX.Phase.Session, "commandCanceled", {
+                 seq: null == Km ? void 0 : Km.seq,
+                 command: null == Km ? void 0 : Km.command
+               }), void this.doOutput({
+                 canceled: !0
+               }, Km.command, Km.seq, !0, this.performanceData);
+               this.logErrorWorker(Fm, this.toStringMessage(mm), ym), null == (gm = QX) || gm.instant(QX.Phase.Session, "commandError", {
+                 seq: null == Km ? void 0 : Km.seq,
+                 command: null == Km ? void 0 : Km.command,
+                 message: Fm.message
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L174-L226` → after: `L124792-L125357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR124792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L124792-L125357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L124792-L125357) · [Before (L174-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L174-L226)

```diff
-           }(HH.id, HH.content, dH, im ? Jm : void 0) : ""), [HH, dH, im, Jm]);
-         (0, dm.useEffect)((() => {
-           const mm = zm.current;
-           if (!mm) return;
-           const Hm = mm => {
-             var Hm, Um, dm, xm, Am;
-             const Dm = null === (Hm = (Um = mm.target).closest) || void 0 === Hm ? void 0 : Hm.call(Um, ".DocsCopyButton");
-             if (!Dm) return;
-             mm.preventDefault(), mm.stopPropagation();
-             const Bm = null !== (dm = null === (xm = Dm.parentElement) || void 0 === xm || null === (Am = xm.querySelector("code")) || void 0 === Am ? void 0 : Am.textContent) && void 0 !== dm ? dm : "";
-             (0, Lm.g)(Bm.trimEnd()).then((() => {
-               Dm.classList.add("Copied"), setTimeout((() => {
-                 Dm.classList.remove("Copied")
-               }), 1500)
-             })).catch((mm => {
-               console.warn("Could not copy documentation code", mm)
- ... (37 more removed lines; see GitHub link above)
+           }
+           getFormatOptions(mm) {
+             return this.projectService.getFormatCodeOptions(mm)
+           }
+           getPreferences(mm) {
+             return this.projectService.getPreferences(mm)
+           }
+           getHostFormatOptions() {
+             return this.projectService.getHostFormatCodeOptions()
+           }
+           getHostPreferences() {
+             return this.projectService.getHostPreferences()
+           }
+         };
+ 
+       function RAm(mm) {
+ ... (550 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L228-L234` → after: `L125359-L125384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR125359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L125359-L125384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L125359-L125384) · [Before (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L228-L234)

```diff
-             const Um = Array.from((null === (Hm = zm.current) || void 0 === Hm ? void 0 : Hm.querySelectorAll(".DocsH2, .DocsH3")) || []).find((Hm => {
-               var Um;
-               return null === (Um = Hm.textContent) || void 0 === Um ? void 0 : Um.includes(mm)
-             }));
-             Um && Um.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
+             return F2.validatePackageName(mm) === F2.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (xm = this.typesRegistryCache) ? void 0 : xm.has(mm)))
+           }
+           installPackage(mm) {
+             this.packageInstallId++;
+             const xm = {
+                 kind: "installPackage",
+                 ...mm,
+                 id: this.packageInstallId
+               },
+               Qm = new Promise(((mm, xm) => {
+                 (this.packageInstalledPromise ?? (this.packageInstalledPromise = new Map)).set(this.packageInstallId, {
+                   resolve: mm,
+                   reject: xm
+                 })
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L236-L237` → after: `L125386-L125391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR125386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L125386-L125391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L125386-L125391) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L236-L237)

```diff
-           }), [zm]),
-           FH = (0, dm.useCallback)((mm => {
+           }
+           enqueueInstallTypingsRequest(mm, xm, Qm) {
+             const am = Jtm(mm, xm, Qm);
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${s2(am)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(am) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${am … [truncated]
+           }
+           handleMessage(mm) {
```

#### 11. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L239-L412` → after: `L125393-L125429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR125393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L125393-L125429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L125393-L125429) · [Before (L239-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L239-L412)

```diff
-             const dm = null !== (Hm = null === (Um = om.current) || void 0 === Um ? void 0 : Um.clientWidth) && void 0 !== Hm ? Hm : window.innerWidth,
-               xm = Math.max(120, dm - 200);
-             return Math.min(Math.max(mm, 120), xm)
-           }), []),
-           hH = (0, dm.useCallback)((() => {
-             var mm;
-             Wm.current && (Wm.current = !1, null === (mm = om.current) || void 0 === mm || mm.classList.remove("DocsSidebarResizing"))
-           }), []),
-           bH = (0, dm.useCallback)((mm => {
-             var Hm;
-             mm.preventDefault(), Wm.current = !0, null === (Hm = om.current) || void 0 === Hm || Hm.classList.add("DocsSidebarResizing")
-           }), []);
-         (0, dm.useEffect)((() => {
-           const mm = om.current,
-             Hm = mm => {
-               if (!Wm.current || !om.current) return;
- ... (158 more removed lines; see GitHub link above)
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${s2(mm)}`), mm.kind) {
+               case t2:
+                 this.typesRegistryCache = new Map(Object.entries(mm.typesRegistry));
+                 break;
+               case P2: {
+                 const am = null == (xm = this.packageInstalledPromise) ? void 0 : xm.get(mm.id);
+                 ua.assertIsDefined(am, "Should find the promise for package install"), null == (Qm = this.packageInstalledPromise) || Qm.delete(mm.id), mm.success ? am.resolve({
+                   successMessage: mm.message
+                 }) : am.reject(mm.message), this.projectService.updateTypingsForProject(mm), this.event(mm, "setTypings");
+                 break
+               }
+               case Z2: {
+                 const xm = {
+                     message: mm.message
+                   },
+                   Qm = "typesInstallerInitializationFailed";
+ ... (21 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L414-L420` → after: `L125431-L125451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR125431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L125431-L125451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L125431-L125451) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L414-L420)

```diff
-                     children: "\u25bc"
-                   })]
-                 }), (0, Rm.jsx)("div", {
-                   className: "DocsContent",
-                   ref: zm,
-                   dangerouslySetInnerHTML: {
-                     __html: xH
+                     Qm = "telemetry";
+                   this.event(xm, Qm)
+                 }
+                 const xm = {
+                     eventId: mm.eventId,
+                     packages: mm.packagesToInstall,
+                     success: mm.installSuccess
+                   },
+                   Qm = "endInstallTypes";
+                 this.event(xm, Qm);
+                 break
+               }
+               case u2:
+                 this.projectService.updateTypingsForProject(mm);
+                 break;
+               case D2:
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L422-L427` → after: `L125453-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR125453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L125453-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/369.js#L125453-L125586) · [Before (L422-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/369.js#L422-L427)

```diff
-                 })]
-               })]
-             })]
-           })
-         })
-       }))
+                   this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Skipping defunct request for: ${mm.projectName}`)
+                 }
+                 this.projectService.updateTypingsForProject(mm), this.event(mm, "setTypings");
+                 break;
+               case k2:
+                 this.projectService.watchTypingLocations(mm)
+             }
+           }
+           scheduleRequest(xm) {
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${xm.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
+               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${s2(xm)}`), this.installer.send(xm)
+             }), mm.requestDelayMillis, `${xm.projectName}::${xm.kind}`)
+           }
+         };
+       FZm.requestDelayMillis = 100;
+       var bZm = FZm,
+ ... (118 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/370.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/370.js#L4-L6)

```diff
-   55733: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       handleLobbyPromoMessage: () => Nm
+   55477: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       collectImportedWorldCodePluginNames: () => cm
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L8-L24` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/370.js#L8-L11) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/370.js#L8-L24)

```diff
-     var dm = Um(1739),
-       xm = Um(43289),
-       Am = Um(936),
-       Dm = Um(2803),
-       Bm = Um(2704),
-       Pm = Um(1712),
-       Lm = Um(1764),
-       Fm = Um(4125),
-       hm = Um(825);
-     let bm = null;
- 
-     function am() {
-       var mm;
-       null === (mm = bm) || void 0 === mm || mm(), bm = null
-     }
-     const km = 6e5,
- ... (1 more removed lines; see GitHub link above)
+     var am = Qm(5061),
+       Xm = Qm(42942),
+       Om = Qm(55175),
+       nm = Qm.n(Om);
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L27-L37` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/370.js#L14-L23) · [Before (L27-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/370.js#L27-L37)

```diff
-       if (null === (0, xm.k)(mm)) return;
-       const Hm = function() {
-         am();
-         let mm = !1,
-           Hm = null;
-         const {
-           websocketUrl: Um,
-           lobbyName: dm
-         } = Bm.gameBridge.latest("connectedGame"), xm = Bm.gameBridge.subscribe("connectedGame", (mm => {
-           mm.websocketUrl === Um && mm.lobbyName === dm || Am()
-         }));
+       return nm().isImportDeclaration(mm) && nm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
+         const xm = mm.importClause;
+         if (!xm) return !0;
+         if (xm.isTypeOnly) return !1;
+         const Qm = xm.namedBindings;
+         return !(Qm && !nm().isNamespaceImport(Qm)) || !!xm.name || Qm.elements.some((mm => !mm.isTypeOnly))
+       }(mm) || nm().isExportDeclaration(mm) && mm.moduleSpecifier && nm().isStringLiteral(mm.moduleSpecifier) && function(mm) {
+         return !mm.isTypeOnly && (!mm.exportClause || !nm().isNamedExports(mm.exportClause) || 0 === mm.exportClause.elements.length || mm.exportClause.elements.some((mm => !mm.isTypeOnly)))
+       }(mm) ? mm.moduleSpecifier.text : nm().isImportEqualsDeclaration(mm) && !mm.isTypeOnly && nm().isExternalModuleReference(mm.moduleReference) && mm.moduleReference.expression && nm().isStringLiteral(mm.moduleReference.expression) ? mm.moduleReference.expression.text : nm().i … [truncated]
+     }
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L39-L64` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/370.js#L25-L37) · [Before (L39-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/370.js#L39-L64)

```diff
-         function Am() {
-           var Um;
-           mm = !0, null === (Um = Hm) || void 0 === Um || Um(), xm()
-         }
-         return bm = Am, () => {
-           if (mm) return;
-           (0, hm.m)("lobby_promo_v1"), (0, Fm.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.exposure");
-           const Um = performance.now();
-           Hm = (0, Lm.p)((mm => {
-             let {
-               fps: Hm,
-               startMs: dm
-             } = mm;
-             dm >= Um && (Am(), (0, Fm.reportAbTestClickOncePerVisit)("lobby_promo_v1", "lobby_promo.fps", Hm.toFixed(1)))
-           }))
-         }
- ... (10 more removed lines; see GitHub link above)
+     function Ym(mm, xm, Qm) {
+       if (!xm.startsWith("./") && !xm.startsWith("../")) return;
+       const Xm = ((mm.includes("/") ? mm.slice(0, mm.lastIndexOf("/") + 1) : "") + xm).split("/"),
+         Om = [];
+       for (const am of Xm)
+         if ("" !== am && "." !== am)
+           if (".." !== am) Om.push(am);
+           else {
+             if (0 === Om.length) return;
+             Om.pop()
+           } const nm = Om.join("/");
+       for (const gm of [nm, `${nm}.ts`, `${nm}.js`])
+         if (gm in Qm && !(0, am.m)(gm)) return gm
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L68-L86` → after: `L40-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L40-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/370.js#L40-L63) · [Before (L68-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/370.js#L68-L86)

```diff
-     function Nm(mm, Hm) {
-       mm === xm.f ? lm(Hm) : mm === xm.h ? function(mm) {
-         const Hm = (0, xm.k)(mm);
-         null !== Hm && (Im = !0, Um.e(268).then((() => Um(66781))).then((mm => {
-           let {
-             openLobbyPromoPopup: Um
-           } = mm;
-           Um(Hm.pack)
-         })).catch((mm => {
-           console.error("Lobby promo popup failed to load", mm)
-         })))
-       }(Hm) : mm === xm.d && (am(), Im && Um.e(268).then((() => Um(66781))).then((mm => {
-         let {
-           closeLobbyPromoPopup: Hm
-         } = mm;
-         Hm()
- ... (3 more removed lines; see GitHub link above)
+     function cm(mm) {
+       const xm = new Set,
+         Qm = (0, Xm.d)(mm);
+       if (!Qm) return [];
+       const am = [Qm],
+         Om = new Set;
+       for (; am.length > 0;) {
+         const Qm = am.pop();
+         if (!Qm || Om.has(Qm)) continue;
+         Om.add(Qm);
+         const cm = nm().createSourceFile(Qm, mm[Qm], nm().ScriptTarget.Latest, !1),
+           Km = cm => {
+             const ym = gm(cm),
+               em = ym ? (0, Xm.r)(ym) : null;
+             if (em) xm.add(em);
+             else if (ym) {
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L88` → after: `L65-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L65-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/370.js#L65-L79) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/370.js#L88)

```diff
-   }
+   },
+   55213: mm => {
+     function xm(mm) {
+       var xm = new Error("Cannot find module '" + mm + "'");
+       throw xm.code = "MODULE_NOT_FOUND", xm
+     }
+     xm.keys = () => [], xm.resolve = xm, xm.id = 55213, mm.exports = xm
+   },
+   55205: () => {},
+   55184: () => {},
+   55215: () => {},
+   55198: () => {},
+   55193: () => {},
+   55177: () => {},
+   55211: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/371.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/371.js#L4)

```diff
-   55740: (mm, Hm, Um) => {
+   55233: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/371.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/371.js#L6)

```diff
-       openSeasonPassRewardsCreditedPopup: () => Dm
+       default: () => Sm
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L10` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/371.js#L8-L20) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/371.js#L8-L10)

```diff
-     var dm = Um(1814),
-       xm = Um(1820),
-       Am = Um(1361);
+     var am = Qm(54),
+       Xm = Qm(8462),
+       Om = Qm(2307),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(1934),
+       cm = Qm(5129),
+       Km = Qm(1469),
+       ym = Qm(8440),
+       em = Qm(8487),
+       Fm = Qm(8450),
+       bm = Qm(8453),
+       Vm = Qm(1375);
```

#### 4. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L13-L31` → after: `L23-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L23-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/371.js#L23-L189) · [Before (L13-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/371.js#L13-L31)

```diff
-       dm.NotificationProvider.showCustomPopup({
-         body: Hm => (0, Am.jsx)(xm.m, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: Hm
-           },
-           children: (0, Am.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: mm.map((mm => {
-               let {
-                 name: Hm,
-                 amount: Um
-               } = mm;
- ... (3 more removed lines; see GitHub link above)
+       return mm.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
+     }
+ 
+     function um(mm) {
+       const xm = [];
+       for (const Om of mm.split("\n")) {
+         const mm = Om.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         mm && xm.push({
+           indent: mm[1].replace(/\t/g, "  ").length,
+           marker: mm[2],
+           content: mm[3]
+         })
+       }
+       let Qm = "";
+       const am = [],
+         Xm = "-" !== xm[0].marker ? "ol" : "ul";
+ ... (151 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L34-L37` → after: `L213-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L213-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/371.js#L213-L427) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/371.js#L34-L37)

```diff
-         }),
-         unlockPointerKey: "seasonPassRewardsCredited"
-       })
-     }
+         }), [Bm, Xx]);
+         const gx = (0, am.useCallback)((mm => {
+             if (!Um.current) return;
+             const xm = Um.current.querySelectorAll(".DocsHighlight");
+             if (0 === xm.length) return;
+             const Qm = (Im + mm + xm.length) % xm.length;
+             Em(Qm), pm(Qm)
+           }), [Im]),
+           Yx = (0, am.useCallback)((mm => {
+             var xm;
+             const Qm = null === (xm = om[mm]) || void 0 === xm ? void 0 : xm.tabStep;
+             Qm && Qm === zm && (0, km.f)(Qm), mm !== Gm ? (Mm(!0), fm(mm), Em(0), Um.current && (Um.current.scrollTop = 0), Hm && pm(0)) : Mm(!lm)
+           }), [Hm, Gm, lm, zm]),
+           vx = (0, am.useCallback)((mm => {
+             var xm;
+             const Qm = Array.from((null === (xm = Um.current) || void 0 === xm ? void 0 : xm.querySelectorAll(".DocsH2, .DocsH3")) || []).find((xm => {
+ ... (199 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/372.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/372.js#L4-L6)

```diff
-   55766: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       ensureLocalBloxdTypes: () => Im
+   55457: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       handleLobbyPromoMessage: () => Pm
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L17` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/372.js#L8-L24) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/372.js#L8-L17)

```diff
-     var dm = Um(8532),
-       xm = Um(55447),
-       Am = Um(55441),
-       Dm = Um(43302),
-       Bm = Um(43312),
-       Pm = Um(43327);
-     const Lm = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var am = Qm(1567),
+       Xm = Qm(42914),
+       Om = Qm(941),
+       nm = Qm(2798),
+       gm = Qm(2695),
+       Ym = Qm(1700),
+       cm = Qm(1753),
+       Km = Qm(5653),
+       ym = Qm(798);
+     let em = null;
+ 
+     function Fm() {
+       var mm;
+       null === (mm = em) || void 0 === mm || mm(), em = null
+     }
+     const bm = 6e5,
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L20` → after: `L27-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L27-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/372.js#L27-L64) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/372.js#L20)

```diff
-       return mm.replace(/^\//, "")
+       if (null === (0, Xm.i)(mm)) return;
+       const xm = function() {
+         Fm();
+         let mm = !1,
+           xm = null;
+         const {
+           websocketUrl: Qm,
+           lobbyName: am
+         } = gm.gameBridge.latest("connectedGame"), Xm = gm.gameBridge.subscribe("connectedGame", (mm => {
+           mm.websocketUrl === Qm && mm.lobbyName === am || Om()
+         }));
+ 
+         function Om() {
+           var Qm;
+           mm = !0, null === (Qm = xm) || void 0 === Qm || Qm(), Xm()
+         }
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L23-L107` → after: `L68-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L68-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/372.js#L68-L86) · [Before (L23-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/372.js#L23-L107)

```diff
-     function hm(mm) {
-       return Fm((0, Bm.x)(mm.name, "")).replace(/\/$/, "")
-     }
- 
-     function bm(mm) {
-       return mm.typesVfsPath.slice(mm.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function am(mm) {
-       return JSON.stringify({
-         name: mm.specifier,
-         types: bm(mm)
-       }, null, "\t") + "\n"
-     }
-     async function km(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
- ... (69 more removed lines; see GitHub link above)
+     function Pm(mm, xm) {
+       mm === Xm.d ? Dm(xm) : mm === Xm.g ? function(mm) {
+         const xm = (0, Xm.i)(mm);
+         null !== xm && (um = !0, Qm.e(270).then((() => Qm(66542))).then((mm => {
+           let {
+             openLobbyPromoPopup: Qm
+           } = mm;
+           Qm(xm.pack)
+         })).catch((mm => {
+           console.error("Lobby promo popup failed to load", mm)
+         })))
+       }(xm) : mm === Xm.c && (Fm(), um && Qm.e(270).then((() => Qm(66542))).then((mm => {
+         let {
+           closeLobbyPromoPopup: xm
+         } = mm;
+         xm()
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/373.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/373.js#L4-L6)

```diff
-   55784: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Lm
+   55466: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       openSeasonPassRewardsCreditedPopup: () => nm
```

#### 2. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L156` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/373.js#L8-L10) · [Before (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/373.js#L8-L156)

```diff
-     var dm = Um(44226),
-       xm = Um(44246),
-       Am = Um(44219),
-       Dm = Um(44234),
-       Bm = Um(44287);
-     class Pm {
-       constructor(mm, Hm, Um, dm) {
-         this.name = mm, this.worldAxisForNormal = Hm, this.worldAxisForFileX = Um, this.worldAxisForFileY = dm
-       }
-     }
-     class Lm {
-       static _NearestPow2Floor(mm) {
-         return mm <= 1 ? 1 : 1 << Math.floor(Math.log2(mm))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(mm) {
-         if (!mm.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var am = Qm(1805),
+       Xm = Qm(1807),
+       Om = Qm(1375);
```

#### 3. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L159` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/373.js#L13-L36) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/373.js#L159)

```diff
-       return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
+       am.NotificationProvider.showCustomPopup({
+         body: xm => (0, Om.jsx)(Xm.j, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: xm
+           },
+           children: (0, Om.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: mm.map((mm => {
+               let {
+                 name: xm,
+                 amount: Qm
+               } = mm;
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/374.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/374.js#L2)

```diff
- export const ids = [373, 374];
+ export const ids = [374];
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/374.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/374.js#L4-L6)

```diff
-   55790: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       _DDSTextureLoader: () => Am
+   55482: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       ensureLocalBloxdTypes: () => um
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L12` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/374.js#L8-L42) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/374.js#L8-L12)

```diff
-     var dm = Um(44219),
-       xm = Um(55782);
-     class Am {
-       constructor() {
-         this.supportCascades = !0
+     var am = Qm(8491),
+       Xm = Qm(55154),
+       Om = Qm(55150),
+       nm = Qm(42927),
+       gm = Qm(42942),
+       Ym = Qm(42955);
+     const cm = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function Km(mm) {
+       return mm.replace(/^\//, "")
+     }
+ 
+     function ym(mm) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L14-L32` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/374.js#L44-L59) · [Before (L14-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/374.js#L14-L32)

```diff
-       loadCubeData(mm, Hm, Um, Am) {
-         const Dm = Hm.JR();
-         let Bm, Pm = !1,
-           Lm = 1e3;
-         if (Array.isArray(mm))
-           for (let dm = 0; dm < mm.length; dm++) {
-             const Um = mm[dm];
-             Bm = xm.DDSTools.GetDDSInfo(Um), Hm.width = Bm.width, Hm.height = Bm.height, Pm = (Bm.isRGB || Bm.isLuminance || Bm.mipmapCount > 1) && Hm.generateMipMaps, Dm._unpackFlipY(Bm.isCompressed), xm.DDSTools.UploadDDSLevels(Dm, Hm, Um, Bm, Pm, 6, -1, dm), Bm.isFourCC || 1 ! … [truncated]
-           } else {
-             const Am = mm;
-             Bm = xm.DDSTools.GetDDSInfo(Am), Hm.width = Bm.width, Hm.height = Bm.height, Um && (Bm.sphericalPolynomial = new dm.f), Pm = (Bm.isRGB || Bm.isLuminance || Bm.mipmapCount > 1) && Hm.generateMipMaps, Dm._unpackFlipY(Bm.isCompressed), xm.DDSTools.UploadDDSLevels(Dm, Hm, … [truncated]
-           }
-         Dm._setCubeMapTextureParams(Hm, Pm, Lm), Hm.isReady = !0, Hm.onLoadedObservable.notifyObservers(Hm), Hm.onLoadedObservable.clear(), Am && Am({
-           isDDS: !0,
-           width: Hm.width,
-           info: Bm,
- ... (3 more removed lines; see GitHub link above)
+       return Qm
+     }
+     async function Vm(mm, xm, Qm) {
+       const am = ym(xm),
+         Xm = await (0, Ym.j)(mm, am);
+       if (!Xm) return;
+       const Om = new Set([em(xm), "package.json"]);
+       if (Qm)
+         for (const Ym of Object.keys(xm.files)) Om.add(Ym);
+       const nm = await bm(Xm),
+         gm = new Set;
+       for (const ym of nm) {
+         if (Om.has(ym)) continue;
+         await (0, Ym.w)(mm, `${am}/${ym}`);
+         const xm = ym.split("/");
+         for (let mm = 1; mm < xm.length; mm++) gm.add(xm.slice(0, mm).join("/"))
```

#### 5. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L34-L39` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/374.js#L61-L66) · [Before (L34-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/374.js#L34-L39)

```diff
-       loadData(mm, Hm, Um) {
-         const dm = xm.DDSTools.GetDDSInfo(mm),
-           Am = (dm.isRGB || dm.isLuminance || dm.mipmapCount > 1) && Hm.generateMipMaps && Math.max(dm.width, dm.height) >> dm.mipmapCount - 1 === 1;
-         Um(dm.width, dm.height, Am, dm.isFourCC, (() => {
-           xm.DDSTools.UploadDDSLevels(Hm.JR(), Hm, mm, dm, Am, 1)
-         }))
+       const cm = [...gm].sort(((mm, xm) => xm.split("/").length - mm.split("/").length));
+       for (const ym of cm) try {
+         await (0, Ym.w)(mm, `${am}/${ym}`)
+       } catch (Km) {
+         if (Km instanceof DOMException && "InvalidModificationError" === Km.name) continue;
+         throw Km
```

#### 6. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L198` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/374.js#L71-L94) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/374.js#L198)

```diff
-       return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
+       const xm = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const am of Object.values(nm.e)) xm[am.specifier] = [`.${am.typesVfsPath}`];
+       const Qm = [];
+       for (const am of mm)
+         for (const mm of Object.keys(am.files)) Qm.push(Km((0, gm.t)(am.name, mm)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L200-L466` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/374.js#L96-L107) · [Before (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/374.js#L200-L466)

```diff
-     const Fm = Lm("DXT1"),
-       hm = Lm("DXT3"),
-       bm = Lm("DXT5"),
-       am = Lm("DX10");
-     class km {
-       static GetDDSInfo(mm) {
-         const Hm = new Int32Array(mm.buffer, mm.byteOffset, 31),
-           Um = new Int32Array(mm.buffer, mm.byteOffset, 35);
-         let dm = 1;
-         Hm[2] & Bm && (dm = Math.max(1, Hm[7]));
-         const xm = Hm[21],
-           Am = xm === am ? Um[32] : 0;
-         let Dm = 0;
-         switch (xm) {
-           case 113:
-             Dm = 2;
- ... (251 more removed lines; see GitHub link above)
+     async function um(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const Qm = new Set(xm.map((mm => mm.name))),
+         em = Object.values(nm.e).flatMap((xm => {
+           const am = Km(xm.typesVfsPath),
+             Xm = `${ym(xm)}/package.json`;
+           return [...Qm.has(xm.name) ? Object.entries(xm.files).map((Qm => {
+             let [am, Xm] = Qm;
+             return (0, Ym.C)(mm, Km((0, gm.t)(xm.name, am)), Xm)
+           })) : [], (0, Ym.C)(mm, am, xm.types), (0, Ym.C)(mm, Xm, Fm(xm))]
+         }));
+       await Promise.all([(0, Ym.C)(mm, "node_modules/@bloxd/index.d.ts", am.default), (0, Ym.C)(mm, "node_modules/@bloxd/globals.d.ts", Om.e), (0, Ym.C)(mm, "node_modules/@bloxd/lib.d.ts", Xm.c), (0, Ym.C)(mm, "node_modules/@bloxd/package.json", cm), (0, Ym.C)(mm, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L1668` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L4) · [Before (L4-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L4-L1668)

```diff
-   55810: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       _ENVTextureLoader: () => mH
-     });
-     var dm = Um(44196),
-       xm = Um(44226),
-       Am = Um(44246),
-       Dm = Um(44219),
-       Bm = Um(44079),
-       Pm = Um(44255),
-       Lm = (Um(44323), Um(44259)),
-       Fm = Um(44351),
-       hm = Um(44085),
-       bm = Um(44105),
-       am = Um(44264),
-       km = Um(44282),
- ... (1649 more removed lines; see GitHub link above)
+   55502: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1670-L1671` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L6) · [Before (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L1670-L1671)

```diff
-       c: () => Lm,
-       g: () => Fm
+       e: () => cm
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1673-L1865` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L8-L12) · [Before (L1673-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L1673-L1865)

```diff
-     var dm = Um(44380),
-       xm = Um(44466),
-       Am = Um(44085),
-       Dm = Um(44105),
-       Bm = Um(44509);
-     const Pm = {
-       positions: [1, 1, -1, 1, -1, -1, 1, -1],
-       indices: [0, 1, 2, 0, 2, 3]
-     };
-     class Lm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm;
-         this._fullscreenViewport = new xm.c(0, 0, 1, 1);
-         const Um = Hm.positions ?? Pm.positions,
-           Am = Hm.indices ?? Pm.indices;
-         this.engine = mm, this._vertexBuffers = {
- ... (177 more removed lines; see GitHub link above)
+     var am = Qm(43874),
+       Xm = Qm(43891),
+       Om = Qm(43868),
+       nm = Qm(43881),
+       gm = Qm(43950);
```

#### 4. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1877` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L24) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L1877)

```diff
-         mm.xUm()?.JR().flushFramebuffer();
+         mm.Vxm()?.mD().flushFramebuffer();
```

#### 5. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1959` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L106) · [Before (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L1959)

```diff
-         const dm = new Am.d;
+         const am = new Om.e;
```

#### 6. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1979` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L126) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L1979)

```diff
-               isNaN(Im) && (Im = 0), isNaN(Nm) && (Nm = 0), isNaN(sm) && (sm = 0), 0 === mm.type && (Im /= 255, Nm /= 255, sm /= 255), mm.gammaSpace && (Im = Math.pow((0, xm.c)(Im), Dm.j), Nm = Math.pow((0, xm.c)(Nm), Dm.j), sm = Math.pow((0, xm.c)(sm), Dm.j));
+               isNaN(um) && (um = 0), isNaN(Pm) && (Pm = 0), isNaN(tm) && (tm = 0), 0 === mm.type && (um /= 255, Pm /= 255, tm /= 255), mm.gammaSpace && (um = Math.pow((0, Xm.c)(um), nm.h), Pm = Math.pow((0, Xm.c)(Pm), nm.h), tm = Math.pow((0, Xm.c)(tm), nm.h));
```

#### 7. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1988` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L135) · [Before (L1988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L1988)

```diff
-               const Mm = new Bm.c(Im, Nm, sm);
+               const Am = new gm.e(um, Pm, tm);
```

#### 8. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1995` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L142) · [Before (L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L1995)

```diff
-         return dm.scaleInPlace(am), dm.convertIncidentRadianceToIrradiance(), dm.convertIrradianceToLambertianRadiance(), Am.f.FromHarmonics(dm)
+         return am.scaleInPlace(Fm), am.convertIncidentRadianceToIrradiance(), am.convertIrradianceToLambertianRadiance(), Om.h.FromHarmonics(am)
```

#### 9. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L1998` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L145) · [Before (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L1998)

```diff
-     Lm._FileFaces = [new Pm("right", new dm.m(1, 0, 0), new dm.m(0, 0, -1), new dm.m(0, -1, 0)), new Pm("left", new dm.m(-1, 0, 0), new dm.m(0, 0, 1), new dm.m(0, -1, 0)), new Pm("up", new dm.m(0, 1, 0), new dm.m(1, 0, 0), new dm.m(0, 0, 1)), new Pm("down", new dm.m(0, -1, 0), ne … [truncated]
+     cm._FileFaces = [new Ym("right", new am.n(1, 0, 0), new am.n(0, 0, -1), new am.n(0, -1, 0)), new Ym("left", new am.n(-1, 0, 0), new am.n(0, 0, 1), new am.n(0, -1, 0)), new Ym("up", new am.n(0, 1, 0), new am.n(1, 0, 0), new am.n(0, 0, 1)), new Ym("down", new am.n(0, -1, 0), ne … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L2000-L2008` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L147-L149) · [Before (L2000-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L2000-L2008)

```diff
-   55825: (mm, Hm, Um) => {
-     Um.r(Hm), Um.d(Hm, {
-       Dispose: () => Nm,
-       DumpData: () => Im,
-       DumpDataAsync: () => lm,
-       DumpFramebuffer: () => Rm,
-       DumpTools: () => sm,
-       EncodeImageAsync: () => km,
-       RegisterDumpTools: () => Mm
+   55500: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       DDSTools: () => bm
```

#### 11. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L2010-L2048` → after: `L151-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L151-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L151-L190) · [Before (L2010-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L2010-L2048)

```diff
-     var dm = Um(44259),
-       xm = Um(55819),
-       Am = Um(44330),
-       Dm = Um(44246),
-       Bm = Um(44094),
-       Pm = Um(44114),
-       Lm = Um(44299),
-       Fm = Um(44264);
-     let hm = null;
-     async function bm() {
-       return hm || (hm = async function() {
-         const mm = Bm.e.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
-         mm instanceof OffscreenCanvas && Pm.c.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
-         const {
-           ThinEngine: Hm
-         } = await Promise.resolve().then((() => Um(44097)));
- ... (23 more removed lines; see GitHub link above)
+     var am = Qm(43891),
+       Xm = Qm(43756),
+       Om = Qm(55502),
+       nm = Qm(43987);
+     const gm = 131072,
+       Ym = 131072;
+ 
+     function cm(mm) {
+       return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
+     }
+     const Km = cm("DXT1"),
+       ym = cm("DXT3"),
+       em = cm("DXT5"),
+       Fm = cm("DX10");
+     class bm {
+       static GetDDSInfo(mm) {
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L2050-L2054` → after: `L192-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L192-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L192-L211) · [Before (L2050-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L2050-L2054)

```diff
-           canvas: mm,
-           dumpEngine: {
-             engine: dm,
-             renderer: Am,
-             wrapper: Lm
+           width: xm[4],
+           height: xm[3],
+           mipmapCount: am,
+           isFourCC: 4 === (4 & xm[20]),
+           isRGB: 64 === (64 & xm[20]),
+           isLuminance: (xm[20] & Ym) === Ym,
+           isCube: 512 === (512 & xm[28]),
+           isCompressed: Xm === Km || Xm === ym || Xm === em,
+           dxgiFormat: Om,
+           textureType: nm
+         }
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
+         const gm = new Float32Array(am),
+           Ym = new Uint16Array(Xm, Qm);
+         let cm = 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L2057-L2072` → after: `L227-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L227-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L227-L239) · [Before (L2057-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L2057-L2072)

```diff
-       }()), await hm
-     }
-     let am = (() => {
-       var mm;
-       let Hm, Um = [];
-       return mm = class {
-         static async EncodeImageAsync(mm, Hm, Um, dm, xm, Dm) {
-           const Bm = await bm(),
-             Pm = Bm.dumpEngine;
-           Pm.engine.setSize(Hm, Um, !0);
-           const Lm = Pm.engine.createRawTexture(mm, Hm, Um, 5, !1, !xm, 1);
-           return Pm.renderer.setViewport(), Pm.renderer.applyEffectWrapper(Pm.wrapper), Pm.wrapper.effect._bindTexture("textureSampler", Lm), Pm.renderer.draw(), Lm.dispose(), await new Promise(((mm, Hm) => {
-             Am.g.ToBlob(Bm.canvas, (Um => {
-               Um ? mm(Um) : Hm(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), dm, Dm)
-           }))
+         return new Uint16Array(Xm, Qm, am)
+       }
+       static _GetFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
+         if (bm.StoreLODInAlphaChannel) {
+           const nm = new Float32Array(am),
+             gm = new Float32Array(Xm, Qm);
+           let Ym = 0;
+           for (let Qm = 0; Qm < xm; Qm++)
+             for (let xm = 0; xm < mm; xm++) {
+               const am = 4 * (xm + Qm * mm);
+               nm[Ym] = gm[am], nm[Ym + 1] = gm[am + 1], nm[Ym + 2] = gm[am + 2], nm[Ym + 3] = Om, Ym += 4
+             }
+           return nm
```

#### 14. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L2074-L2113` → after: `L241-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L241-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L241-L359) · [Before (L2074-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L2074-L2113)

```diff
-       }, (() => {
-         const xm = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Hm = [Fm.e], (0, dm.h)(mm, null, Hm, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: mm => "EncodeImageAsync" in mm,
-             get: mm => mm.EncodeImageAsync
-           },
-           metadata: xm
-         }, null, Um), xm && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
- ... (24 more removed lines; see GitHub link above)
+         return new Float32Array(Xm, Qm, am)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(mm, xm, Qm, am, Xm, Om) {
+         const gm = new Uint16Array(am),
+           Ym = new Float32Array(Xm, Qm);
+         let cm = 0;
+         for (let Km = 0; Km < xm; Km++)
+           for (let xm = 0; xm < mm; xm++) gm[cm] = (0, nm.h)(Ym[cm]), gm[cm + 1] = (0, nm.h)(Ym[cm + 1]), gm[cm + 2] = (0, nm.h)(Ym[cm + 2]), bm.StoreLODInAlphaChannel ? gm[cm + 3] = (0, nm.h)(Om) : gm[cm + 3] = (0, nm.h)(Ym[cm + 3]), cm += 4;
+         return gm
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(mm, xm, Qm, Xm, Om, nm) {
+         const gm = new Uint8Array(Xm),
+           Ym = new Float32Array(Om, Qm);
+         let cm = 0;
+         for (let Km = 0; Km < xm; Km++)
+           for (let xm = 0; xm < mm; xm++) {
+ ... (103 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L2115` → after: `L361-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L361-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/375.js#L361-L426) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/375.js#L2115)

```diff
-         Um = mm
+         var hm;
+         const Um = bm._ExtractLongWordOrder(tm[23]),
+           Nm = bm._ExtractLongWordOrder(tm[24]),
+           wm = bm._ExtractLongWordOrder(tm[25]),
+           Im = bm._ExtractLongWordOrder(tm[26]);
+         fm && (dm = mm._getRGBABufferInternalSizedFormat(am.textureType)), Sm = 1, tm[2] & gm && !1 !== nm && (Sm = Math.max(1, tm[7]));
+         const Em = Vm || 0,
+           Bm = mm.getCaps();
+         for (let Xm = Em; Xm < Ym; Xm++) {
+           for (Am = tm[4], Zm = tm[3], Tm = 0; Tm < Sm; ++Tm) {
+             if (-1 === cm || cm === Tm) {
+               const Om = -1 === cm ? Tm : 0;
+               if (!am.isCompressed && am.isFourCC) {
+                 xm.format = 5, rm = Am * Zm * 4;
+                 let am = null;
+                 if (mm._badOS || mm._badDesktopOS || !Bm.textureHalfFloat && !Bm.textureFloat) 128 === Gm ? (am = bm._GetFloatAsUIntRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, Qm.buffer, Om), um && 0 == Om && um.push(bm._GetFloatRGBAArrayBuffer(Am, Zm, Qm.byteOffset + km, rm, … [truncated]
+ ... (50 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/376.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/376.js#L2)

```diff
- export const ids = [376];
+ export const ids = [375, 376];
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/376.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/376.js#L4)

```diff
-   55786: (mm, Hm, Um) => {
+   55514: (mm, xm, Qm) => {
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/376.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/376.js#L6)

```diff
-       _IESTextureLoader: () => Bm
+       _DDSTextureLoader: () => Om
```

#### 4. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/376.js#L8-L195) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/376.js#L8)

```diff
-     var dm = Um(44246);
+     var am = Qm(43868),
+       Xm = Qm(55500);
+     class Om {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(mm, xm, Qm, Om) {
+         const nm = xm.mD();
+         let gm, Ym = !1,
+           cm = 1e3;
+         if (Array.isArray(mm))
+           for (let am = 0; am < mm.length; am++) {
+             const Qm = mm[am];
+             gm = Xm.DDSTools.GetDDSInfo(Qm), xm.width = gm.width, xm.height = gm.height, Ym = (gm.isRGB || gm.isLuminance || gm.mipmapCount > 1) && xm.generateMipMaps, nm._unpackFlipY(gm.isCompressed), Xm.DDSTools.UploadDDSLevels(nm, xm, Qm, gm, Ym, 6, -1, am), gm.isFourCC || 1 ! … [truncated]
+           } else {
+             const Om = mm;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L11` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/376.js#L198) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/376.js#L11)

```diff
-       return mm.split(" ").filter((mm => "" !== mm)).map((mm => parseFloat(mm)))
+       return mm.charCodeAt(0) + (mm.charCodeAt(1) << 8) + (mm.charCodeAt(2) << 16) + (mm.charCodeAt(3) << 24)
```

#### 6. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L13-L17` → after: `L200-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L200-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/376.js#L200-L465) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/376.js#L13-L17)

```diff
- 
-     function Am(mm, Hm, Um) {
-       for (; Um.length !== Hm;) {
-         const Hm = xm(mm.lines[mm.index++]);
-         Um.push(...Hm)
+     const Km = cm("DXT1"),
+       ym = cm("DXT3"),
+       em = cm("DXT5"),
+       Fm = cm("DX10");
+     class bm {
+       static GetDDSInfo(mm) {
+         const xm = new Int32Array(mm.buffer, mm.byteOffset, 31),
+           Qm = new Int32Array(mm.buffer, mm.byteOffset, 35);
+         let am = 1;
+         xm[2] & gm && (am = Math.max(1, xm[7]));
+         const Xm = xm[21],
+           Om = Xm === Fm ? Qm[32] : 0;
+         let nm = 0;
+         switch (Xm) {
+           case 113:
+             nm = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L20-L101` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/376.js#L468) · [Before (L20-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/376.js#L20-L101)

```diff
- 
-     function Dm(mm, Hm, Um) {
-       let xm = 0,
-         Am = 0,
-         Dm = 0,
-         Bm = 0,
-         Pm = 0,
-         Lm = 0;
-       for (let dm = 0; dm < mm.numberOfHorizontalAngles - 1; dm++)
-         if (Um < mm.horizontalAngles[dm + 1] || dm === mm.numberOfHorizontalAngles - 2) {
-           Am = dm, Dm = mm.horizontalAngles[dm], Bm = mm.horizontalAngles[dm + 1];
-           break
-         } for (let dm = 0; dm < mm.numberOfVerticalAngles - 1; dm++)
-         if (Hm < mm.verticalAngles[dm + 1] || dm === mm.numberOfVerticalAngles - 2) {
-           xm = dm, Pm = mm.verticalAngles[dm], Lm = mm.verticalAngles[dm + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     bm.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (sc9uua.5741bbec → f61kqq.249dffbe)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L4)

```diff
-   55796: (mm, Hm, Um) => {
+   55532: (mm, xm, Qm) => {
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L6)

```diff
-       _BasisTextureLoader: () => Nm
+       _ENVTextureLoader: () => mx
```

#### 3. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L11` → after: `L8-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L8-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L8-L553) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L8-L11)

```diff
-     var dm, xm = Um(44330),
-       Am = Um(44114),
-       Dm = Um(55804),
-       Bm = Um(44079);
+     var am = Qm(43837),
+       Xm = Qm(43874),
+       Om = Qm(43891),
+       nm = Qm(43868),
+       gm = Qm(43734),
+       Ym = Qm(43912),
+       cm = (Qm(43994), Qm(43914)),
+       Km = Qm(44014),
+       ym = Qm(43736),
+       em = Qm(43753),
+       Fm = Qm(43921),
+       bm = Qm(43934),
+       Vm = Qm(43903),
+       Dm = Qm(43796),
+       um = Qm(55535);
+     let Pm = (() => {
+ ... (530 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L14-L43` → after: `L556-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L556-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L556-L759) · [Before (L14-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L14-L43)

```diff
-       const mm = 0,
-         Hm = 1,
-         Um = 2,
-         dm = 3,
-         xm = 6,
-         Am = 8,
-         Dm = 9,
-         Bm = 10,
-         Pm = 14;
-       let Lm = null;
- 
-       function Fm(mm, Hm, Um, dm, xm) {
-         const Am = mm.getImageTranscodedSizeInBytes(Hm, Um, dm);
-         let Dm = new Uint8Array(Am);
-         if (!mm.transcodeImage(Dm, Hm, Um, dm, 1, 0)) return null;
-         if (xm) {
- ... (14 more removed lines; see GitHub link above)
+       tm || (tm = !0, Dm.d.prototype.setTextureFromPostProcess = function(mm, xm, Qm) {
+         let am = null;
+         xm && (xm._forcedOutputTexture ? am = xm._forcedOutputTexture : xm._textures.data[xm._currentRenderTextureInd] && (am = xm._textures.data[xm._currentRenderTextureInd])), this._bindTexture(mm, am?.texture ?? null, Qm)
+       }, Dm.d.prototype.setTextureFromPostProcessOutput = function(mm, xm, Qm) {
+         this._bindTexture(mm, xm?._outputTexture?.texture ?? null, Qm)
+       }, em.b.prototype.setTextureFromPostProcess = function(mm, xm) {
+         this._engine.setTextureFromPostProcess(this._samplers[mm], xm, mm)
+       }, em.b.prototype.setTextureFromPostProcessOutput = function(mm, xm) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[mm], xm, mm)
+       }, (0, Vm.g)("BABYLON.PostProcess", Pm))
+     }
+     var Am = Qm(43756),
+       Zm = Qm(55524),
+       km = Qm(44039),
+       om = Qm(44022),
+       Sm = Qm(44053),
+ ... (188 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L45-L46` → after: `L761-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L761-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L761-L782) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L45-L46)

```diff
-             return Am
-           }(Dm, 0, mm.getImageWidth(Hm, Um) + 3 & -4, mm.getImageHeight(Hm, Um) + 3 & -4)
+             } else if (!xm.isReady(!0)) {
+               Qm = !1;
+               continue
+             }
+             let am = xm._edgesRenderer,
+               Xm = xm.hasThinInstances;
+             if (xm.isAnInstance) {
+               const mm = xm.sourceMesh;
+               mm.edgesShareWithInstances && mm._edgesRenderer?.isEnabled && (am = mm._edgesRenderer, Xm = !0)
+             } else xm.hasInstances && xm.edgesShareWithInstances && (Xm = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && am?.isEnabled && (am.isReady(Xm) || (Qm = !1))
+           }
+           if (this.renderParticles && mm.particlesEnabled) {
+             const xm = this.particleSystemList || mm.particleSystems;
+             for (const mm of xm) mm.isReady() || (Qm = !1)
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L48` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L784) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L48)

```diff
-         return Dm
+         return this._engine.currentRenderPassId = xm, Qm
```

#### 7. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L50-L85` → after: `L786-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L786-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L786-L820) · [Before (L50-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L50-L85)

```diff
-       onmessage = hm => {
-         if ("init" === hm.data.action) {
-           if (hm.data.url) try {
-             importScripts(hm.data.url)
-           } catch (bm) {
-             postMessage({
-               action: "error",
-               error: bm
-             })
-           }
-           Lm || (Lm = BASIS({
-             wasmBinary: hm.data.wasmBinary
-           })), null !== Lm && Lm.then((mm => {
-             BASIS = mm, mm.initializeBasis(), postMessage({
-               action: "init"
-             })
- ... (20 more removed lines; see GitHub link above)
+       _prepareRenderingManager() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = this._scene;
+         let am, Xm, Om = null;
+         const nm = this.renderList ? this.renderList : Qm.frameGraph ? Qm.meshes : Qm.getActiveMeshes().data,
+           gm = this.renderList || Qm.frameGraph ? nm.length : Qm.getActiveMeshes().length;
+         if (this.getCustomRenderList && (Om = this.getCustomRenderList(mm, nm, gm)), Om) am = Om.length, Xm = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !xm && !this._engine.isWebGPU) return nm;
+           this._defaultRenderListPrepared = !0, Om = nm, am = gm, Xm = !this.renderList || this.forceLayerMaskCheck
+         }
+         const Ym = Qm.activeCamera,
+           cm = this.cameraForLOD ?? Ym,
+           Km = Qm.getBoundingBoxRenderer?.();
+         if (Qm._activeMeshesFrozen && this._isFrozen) {
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L87-L91` → after: `L822-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L822-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L822-L824) · [Before (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L87-L91)

```diff
-                 dm.push(Hm)
-               }
-               return {
-                 hasAlpha: Hm,
-                 images: dm
+               } else if (!am.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
```

#### 9. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L93-L114` → after: `L826-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L826-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L826-L838) · [Before (L93-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L93-L114)

```diff
-             }(am);
-           let Rm = hm.data.ignoreSupportedFormats ? null : function(Lm, Fm) {
-               let hm = null;
-               Lm.supportedCompressionFormats && (hm = Lm.supportedCompressionFormats.astc ? Bm : Lm.supportedCompressionFormats.bc7 ? xm : Lm.supportedCompressionFormats.s3tc ? Fm.hasAlpha ? dm : Um : Lm.supportedCompressionFormats.pvrtc ? Fm.hasAlpha ? Dm : Am : Lm.supportedComp … [truncated]
-               return hm
-             }(hm.data.config, km),
-             lm = !1;
-           null === Rm && (lm = !0, Rm = km.hasAlpha ? dm : Um);
-           let Im = !0;
-           am.startTranscoding() || (Im = !1);
-           const Nm = [];
-           for (let mm = 0; mm < km.images.length && Im; mm++) {
-             const Hm = km.images[mm];
-             if (void 0 === Lm.loadSingleImage || Lm.loadSingleImage === mm) {
-               let Um = Hm.levels.length;
-               !1 === Lm.loadMipmapLevels && (Um = 1);
- ... (6 more removed lines; see GitHub link above)
+               let Om, nm;
+               if (cm) {
+                 const mm = am._internalAbstractMeshDataInfo._currentLOD.get(cm);
+                 mm && mm[1] === xm ? Om = mm[0] : (Om = Qm.customLODSelector ? Qm.customLODSelector(am, cm) : am.getLOD(cm), mm ? (mm[0] = Om, mm[1] = xm) : am._internalAbstractMeshDataInfo._currentLOD.set(cm, [Om, xm]))
+               } else Om = am;
+               if (!Om) continue;
+               if (Om !== am && 0 !== Om.billboardMode && Om.computeWorldMatrix(), Om._preActivateForIntermediateRendering(mm), nm = !(!Xm || !Ym) && 0 === (am.layerMask & Ym.layerMask), am.isEnabled() && am.isVisible && am.uxm && !nm) {
+                 if (this._activeMeshes.push(am), Om._internalAbstractMeshDataInfo._wasActiveLastFrame = !0, Om !== am && Om._activate(mm, !0), this.enableBoundingBoxRendering && Km && Km._preActiveMesh(am), am._activate(mm, !0) && am.uxm.length) {
+                   am.isAnInstance ? am._internalAbstractMeshDataInfo._actAsRegularMesh && (Om = am) : Om._internalAbstractMeshDataInfo._onlyForInstancesIntermediate = !1, Om._internalAbstractMeshDataInfo._isActiveIntermediate = !0, Qm._prepareSkeleton(Om);
+                   for (let mm = 0; mm < Om.uxm.length; mm++) {
+                     const xm = Om.uxm[mm];
+                     this.enableBoundingBoxRendering && Km && Km._evaluateSubMesh(am, xm), this._renderingManager.dispatch(xm, Om)
+                   }
```

#### 10. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L116` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L840) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L116)

```diff
-                 Um.transcodedPixels = xm, Nm.push(Um.transcodedPixels.buffer)
+                 am._postActivate()
```

#### 11. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L133-L180` → after: `L862-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L862-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/377.js#L862-L1240) · [Before (L133-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/377.js#L133-L180)

```diff
-     }! function(mm) {
-       mm[mm.cTFETC1 = 0] = "cTFETC1", mm[mm.cTFETC2 = 1] = "cTFETC2", mm[mm.cTFBC1 = 2] = "cTFBC1", mm[mm.cTFBC3 = 3] = "cTFBC3", mm[mm.cTFBC4 = 4] = "cTFBC4", mm[mm.cTFBC5 = 5] = "cTFBC5", mm[mm.cTFBC7 = 6] = "cTFBC7", mm[mm.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", mm[mm.cTFPVR … [truncated]
-     }(dm || (dm = {}));
-     const Lm = {
-       JSModuleURL: `${xm.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${xm.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let Fm = null,
-       hm = null,
-       bm = 0;
-     const am = async () => (Fm || (Fm = new Promise(((mm, Hm) => {
-       hm ? mm(hm) : xm.g.LoadFileAsync(xm.g.GetBabylonScriptURL(Lm.WasmModuleURL)).then((Um => {
-         if ("function" !== typeof URL) return Hm("Basis transcoder requires an environment with a URL constructor");
-         const dm = URL.createObjectURL(new Blob([`(${Pm})()`], {
-           type: "application/javascript"
-         }));
- ... (32 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(mm, xm, Qm, am)
+       }
+       setRenderingAutoClearDepthStencil(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(mm, xm, Qm, am), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const mm = new sm(this.name, this._scene, this.options);
+ ... (363 more added lines; see GitHub link above)
```
