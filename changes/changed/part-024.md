# Changed — Bundle Modifications Report (Part 024 / 168)

- **Updated at**: `2026-12-09T10:25 JST`
- **Part**: `24 / 168` (**378** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 023](part-023.md) · [Part 025 →](part-025.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (i61msn.7a9e44af → pj3onf.6e808522 · continued)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (2817 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1129. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14302-L14326` → after: `L14302-L14326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14302-L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14302-L14326) · [Before (L14302-L14326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14302-L14326)

```diff
-                                 start: RP,
-                                 shift: AP
-                               } = JP;
-                               return RP < vP.at ? PP + AP : PP
-                             }), vP.at),
-                             RP = SP.slice(0, JP),
-                             AP = RP.slice(0, vP.start) + RP.slice(vP.end + zP);
-                           if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(AP) || NH.test(AP)) continue;
-                           const wP = "" === PP.subject.category ? "" : ` in ${PP.subject.category}`,
-                             IP = void 0 !== (null === sP || void 0 === sP ? void 0 : sP[3]),
-                             gP = null === sP ? "" : `${null!==(jP=sP[1])&&void 0!==jP?jP:""}${IP?" (":", "}where the most \`${PP.subject.event}\` events${wP} happen${IP&&sP[0].endsWith(")")?")":""}`,
-                             yP = null !== sP && !IP && /^\s+[a-z]/i.test(SP.slice(vP.end + zP)),
-                             pP = PP.subject.text + gP + (yP ? "," : "");
-                           fP.push({
-                             from: SP.slice(vP.start, vP.end + zP),
-                             to: pP,
- ... (9 more removed lines; see GitHub link above)
+                                 start: je,
+                                 shift: le
+                               } = Qe;
+                               return je < Ae.at ? ee + le : ee
+                             }), Ae.at),
+                             je = Re.slice(0, Qe),
+                             le = je.slice(0, Ae.start) + je.slice(Ae.end + fe);
+                           if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(le) || Hp.test(le)) continue;
+                           const re = "" === ee.subject.category ? "" : ` in ${ee.subject.category}`,
+                             oe = void 0 !== (null === ae || void 0 === ae ? void 0 : ae[3]),
+                             Ke = null === ae ? "" : `${null!==(ie=ae[1])&&void 0!==ie?ie:""}${oe?" (":", "}where the most \`${ee.subject.event}\` events${re} happen${oe&&ae[0].endsWith(")")?")":""}`,
+                             we = null !== ae && !oe && /^\s+[a-z]/i.test(Re.slice(Ae.end + fe)),
+                             Ne = ee.subject.text + Ke + (we ? "," : "");
+                           Me.push({
+                             from: Re.slice(Ae.start, Ae.end + fe),
+                             to: Ne,
+ ... (9 more added lines; see GitHub link above)
```

#### 1130. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14329` → after: `L14329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14329) · [Before (L14329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14329)

```diff
-                           }), lP(JP, vP.end + zP + RP, "")
+                           }), Ye(Qe, Ae.end + fe + je, "")
```

#### 1131. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14332-L14333` → after: `L14332-L14333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14332-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14332-L14333) · [Before (L14332-L14333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14332-L14333)

```diff
-                       return SP
-                     }(PP, JP, RP, AP, fP)));
+                       return Re
+                     }(ee, Qe, je, le, Me)));
```

#### 1132. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14335-L14336` → after: `L14335-L14336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14335-L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14335-L14336) · [Before (L14335-L14336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14335-L14336)

```diff
-                     markdown: 0 === fP.length ? PP : sP,
-                     repairs: fP
+                     markdown: 0 === Me.length ? ee : ae,
+                     repairs: Me
```

#### 1133. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14339` → after: `L14339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14339) · [Before (L14339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14339)

```diff
-                 const JZ = "\\d{1,3}(?:,\\d{3})+|\\d+", RZ = new RegExp(`\\bof (${JZ}) players(?: \\([^)]*\\))? at (.+?), (${JZ}) reached (.+?)(?: or a later one)? \\(`, "g"), AZ = new RegExp(`^- (.+?) \u2192 (.+?): (${JZ}) of (${JZ}) players\\b`), fZ = /\bsince logging began\b|\ … [truncated]
+                 const nc = "\\d{1,3}(?:,\\d{3})+|\\d+", Yc = new RegExp(`\\bof (${nc}) players(?: \\([^)]*\\))? at (.+?), (${nc}) reached (.+?)(?: or a later one)? \\(`, "g"), rc = new RegExp(`^- (.+?) \u2192 (.+?): (${nc}) of (${nc}) players\\b`), oc = /\bsince logging began\b|\ … [truncated]
```

#### 1134. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14341-L14342` → after: `L14341-L14342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14341-L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14341-L14342) · [Before (L14341-L14342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14341-L14342)

```diff
-                 function GZ(PP) {
-                   return Number(PP.replace(/,/g, ""))
+                 function Ac(ee) {
+                   return Number(ee.replace(/,/g, ""))
```

#### 1135. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14345-L14346` → after: `L14345-L14346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14345-L14346) · [Before (L14345-L14346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14345-L14346)

```diff
-                 function lZ(PP) {
-                   return Pg(PP).trim().toLowerCase()
+                 function wc(ee) {
+                   return eK(ee).trim().toLowerCase()
```

#### 1136. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14349-L14354` → after: `L14349-L14354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14349-L14354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14349-L14354) · [Before (L14349-L14354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14349-L14354)

```diff
-                 function wZ(PP, JP) {
-                   var RP, AP, fP, sP, SP;
-                   const GP = null === (RP = PP[JP.event]) || void 0 === RP ? void 0 : RP.trim(),
-                     lP = -1 === JP.value ? "" : null !== (AP = null === (fP = PP[JP.value]) || void 0 === fP ? void 0 : fP.trim()) && void 0 !== AP ? AP : "",
-                     wP = new RegExp(`^(${JZ})\\b`).exec(null !== (sP = null === (SP = PP[JP.players]) || void 0 === SP ? void 0 : SP.trim()) && void 0 !== sP ? sP : "");
-                   return void 0 === GP || "" === GP || null === wP ? null : [GZ(wP[1]), "" === lP ? GP : `${GP}: ${lP}`]
+                 function fc(ee, Qe) {
+                   var je, le, Me, ae, Re;
+                   const ne = null === (je = ee[Qe.event]) || void 0 === je ? void 0 : je.trim(),
+                     Ye = -1 === Qe.value ? "" : null !== (le = null === (Me = ee[Qe.value]) || void 0 === Me ? void 0 : Me.trim()) && void 0 !== le ? le : "",
+                     re = new RegExp(`^(${nc})\\b`).exec(null !== (ae = null === (Re = ee[Qe.players]) || void 0 === Re ? void 0 : Re.trim()) && void 0 !== ae ? ae : "");
+                   return void 0 === ne || "" === ne || null === re ? null : [Ac(re[1]), "" === Ye ? ne : `${ne}: ${Ye}`]
```

#### 1137. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14357-L14364` → after: `L14357-L14364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14357-L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14357-L14364) · [Before (L14357-L14364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14357-L14364)

```diff
-                 function IZ(PP) {
-                   const JP = new Map,
-                     RP = new Map,
-                     AP = new Set,
-                     fP = (PP, JP) => {
-                       var AP;
-                       const fP = null !== (AP = RP.get(PP)) && void 0 !== AP ? AP : [];
-                       fP.includes(JP) || RP.set(PP, [...fP, JP])
+                 function Nc(ee) {
+                   const Qe = new Map,
+                     je = new Map,
+                     le = new Set,
+                     Me = (ee, Qe) => {
+                       var le;
+                       const Me = null !== (le = je.get(ee)) && void 0 !== le ? le : [];
+                       Me.includes(Qe) || je.set(ee, [...Me, Qe])
```

#### 1138. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14366-L14367` → after: `L14366-L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14366-L14367) · [Before (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14366-L14367)

```diff
-                     sP = PP => {
-                       JP.set(`${lZ(PP.from)} > ${lZ(PP.to)}`, PP)
+                     ae = ee => {
+                       Qe.set(`${wc(ee.from)} > ${wc(ee.to)}`, ee)
```

#### 1139. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14369-L14380` → after: `L14369-L14380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14369-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14369-L14380) · [Before (L14369-L14380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14369-L14380)

```diff
-                   let SP = null;
-                   for (const GP of PP.split(/\r?\n/)) {
-                     for (const JP of (0, Bs.d)(GP, SZ, Bs.n)) AP.add(Number(JP[1]));
-                     if (GP.startsWith("|")) {
-                       const PP = GP.split("|"),
-                         JP = PP.findIndex((PP => fZ.test(PP))),
-                         RP = PP.findIndex((PP => /^\s*event\s*$/i.test(PP)));
-                       if (-1 !== JP && -1 !== RP) {
-                         SP = {
-                           event: RP,
-                           value: PP.findIndex((PP => /^\s*value\s*$/i.test(PP))),
-                           players: JP
+                   let Re = null;
+                   for (const ne of ee.split(/\r?\n/)) {
+                     for (const Qe of (0, Ia.g)(ne, ic, Ia.t)) le.add(Number(Qe[1]));
+                     if (ne.startsWith("|")) {
+                       const ee = ne.split("|"),
+                         Qe = ee.findIndex((ee => oc.test(ee))),
+                         je = ee.findIndex((ee => /^\s*event\s*$/i.test(ee)));
+                       if (-1 !== Qe && -1 !== je) {
+                         Re = {
+                           event: je,
+                           value: ee.findIndex((ee => /^\s*value\s*$/i.test(ee))),
+                           players: Qe
```

#### 1140. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14384-L14385` → after: `L14384-L14385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14384-L14385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14384-L14385) · [Before (L14384-L14385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14384-L14385)

```diff
-                       const AP = null === SP ? null : wZ(PP, SP);
-                       null !== AP && fP(...AP);
+                       const le = null === Re ? null : fc(ee, Re);
+                       null !== le && Me(...le);
```

#### 1141. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14388-L14394` → after: `L14388-L14394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14388-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14388-L14394) · [Before (L14388-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14388-L14394)

```diff
-                     SP = null;
-                     const PP = AZ.exec(GP);
-                     null !== PP && sP({
-                       from: PP[1],
-                       to: PP[2],
-                       fromPlayers: GZ(PP[4]),
-                       toPlayers: GZ(PP[3])
+                     Re = null;
+                     const ee = rc.exec(ne);
+                     null !== ee && ae({
+                       from: ee[1],
+                       to: ee[2],
+                       fromPlayers: Ac(ee[4]),
+                       toPlayers: Ac(ee[3])
```

#### 1142. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14396-L14400` → after: `L14396-L14400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14396-L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14396-L14400) · [Before (L14396-L14400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14396-L14400)

```diff
-                     for (const JP of GP.matchAll(RZ)) sP({
-                       from: JP[2],
-                       to: JP[4],
-                       fromPlayers: GZ(JP[1]),
-                       toPlayers: GZ(JP[3])
+                     for (const Qe of ne.matchAll(Yc)) ae({
+                       from: Qe[2],
+                       to: Qe[4],
+                       fromPlayers: Ac(Qe[1]),
+                       toPlayers: Ac(Qe[3])
```

#### 1143. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14402-L14404` → after: `L14402-L14404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14402-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14402-L14404) · [Before (L14402-L14404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14402-L14404)

```diff
-                     for (const JP of (0, Bs.s)(GP, /\s+(?=[A-Z])/g, (0, Bs.p)(".;")))
-                       if (fZ.test(JP))
-                         for (const PP of JP.matchAll(sZ)) fP(GZ(PP[2]), PP[1].trim())
+                     for (const Qe of (0, Ia.z)(ne, /\s+(?=[A-Z])/g, (0, Ia.v)(".;")))
+                       if (oc.test(Qe))
+                         for (const ee of Qe.matchAll(Kc)) Me(Ac(ee[2]), ee[1].trim())
```

#### 1144. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14407-L14409` → after: `L14407-L14409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14407-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14407-L14409) · [Before (L14407-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14407-L14409)

```diff
-                     steps: [...JP.values()],
-                     allTimeEvents: RP,
-                     ratios: AP
+                     steps: [...Qe.values()],
+                     allTimeEvents: je,
+                     ratios: le
```

#### 1145. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14413-L14419` → after: `L14413-L14419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14413-L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14413-L14419) · [Before (L14413-L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14413-L14419)

```diff
-                 function gZ(PP) {
-                   const JP = Pg(PP).trim(),
-                     RP = JP.lastIndexOf(": ");
-                   if (RP <= 0) return [JP];
-                   const AP = JP.slice(0, RP),
-                     fP = JP.slice(RP + 2);
-                   return /^-?\d+$/.test(fP) ? [JP, ...fS(AP, fP)] : /[a-z]{3}/i.test(fP) ? [JP, fP] : [JP]
+                 function Pc(ee) {
+                   const Qe = eK(ee).trim(),
+                     je = Qe.lastIndexOf(": ");
+                   if (je <= 0) return [Qe];
+                   const le = Qe.slice(0, je),
+                     Me = Qe.slice(je + 2);
+                   return /^-?\d+$/.test(Me) ? [Qe, ...eR(le, Me)] : /[a-z]{3}/i.test(Me) ? [Qe, Me] : [Qe]
```

#### 1146. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14422-L14423` → after: `L14422-L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14422-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14422-L14423) · [Before (L14422-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14422-L14423)

```diff
-                 function jZ(PP, JP) {
-                   return gZ(JP).some((JP => (0, Bs.d)(PP, new RegExp(`\`?${sS(JP)}(?![\\w]|\\.\\d)`, "i"), (0, Bs.h)("\\w")).length > 0))
+                 function mc(ee, Qe) {
+                   return Pc(Qe).some((Qe => (0, Ia.g)(ee, new RegExp(`\`?${QR(Qe)}(?![\\w]|\\.\\d)`, "i"), (0, Ia.o)("\\w")).length > 0))
```

#### 1147. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14425` → after: `L14425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14425) · [Before (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14425)

```diff
-                 const vZ = new RegExp(`(${JZ})(?![\\w%]|[.,:]\\d|\\s*%)`, "g"), yZ = (0, Bs.h)("\\w.,:%$#-"), zZ = new RegExp(`\\s*\\((?:about |around |over |nearly )?(?:${JZ})(?:\\s+[a-z]+){0,2}(?:,\\s*all[- ]time)?\\)$`, "i"), pZ = /^\s+(?:[A-Za-z_:`]+\s+){0,2}?(?:players?|peop … [truncated]
+                 const pc = new RegExp(`(${nc})(?![\\w%]|[.,:]\\d|\\s*%)`, "g"), cc = (0, Ia.o)("\\w.,:%$#-"), vc = new RegExp(`\\s*\\((?:about |around |over |nearly )?(?:${nc})(?:\\s+[a-z]+){0,2}(?:,\\s*all[- ]time)?\\)$`, "i"), Sc = /^\s+(?:[A-Za-z_:`]+\s+){0,2}?(?:players?|peop … [truncated]
```

#### 1148. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14427-L14434` → after: `L14427-L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14427-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14427-L14434) · [Before (L14427-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14427-L14434)

```diff
-                 function LZ(PP, JP, RP, AP) {
-                   return 0 === JP.size || 0 === RP.steps.length ? [] : (0, Bs.d)(PP, vZ, yZ).flatMap((fP => {
-                     const sP = fP.index,
-                       SP = sP + fP[0].length,
-                       GP = GZ(fP[1]),
-                       lP = AP.every((PP => {
-                         let [JP, RP] = PP;
-                         return RP <= sP || JP >= SP
+                 function Gc(ee, Qe, je, le) {
+                   return 0 === Qe.size || 0 === je.steps.length ? [] : (0, Ia.g)(ee, pc, cc).flatMap((Me => {
+                     const ae = Me.index,
+                       Re = ae + Me[0].length,
+                       ne = Ac(Me[1]),
+                       Ye = le.every((ee => {
+                         let [Qe, je] = ee;
+                         return je <= ae || Qe >= Re
```

#### 1149. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14436-L14442` → after: `L14436-L14442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14436-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14436-L14442) · [Before (L14436-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14436-L14442)

```diff
-                       wP = RP.allTimeEvents.get(GP);
-                     if (!lP || !JP.has(GP) || void 0 === wP) return [];
-                     const IP = PP.slice(...Es(PP, sP)),
-                       gP = new Set((0, Bs.d)(IP, vZ, yZ).flatMap((PP => {
-                         var AP;
-                         const fP = GZ(PP[1]);
-                         return JP.has(fP) ? (null !== (AP = RP.allTimeEvents.get(fP)) && void 0 !== AP ? AP : []).map(lZ) : []
+                       re = je.allTimeEvents.get(ne);
+                     if (!Ye || !Qe.has(ne) || void 0 === re) return [];
+                     const oe = ee.slice(...xa(ee, ae)),
+                       Ke = new Set((0, Ia.g)(oe, pc, cc).flatMap((ee => {
+                         var le;
+                         const Me = Ac(ee[1]);
+                         return Qe.has(Me) ? (null !== (le = je.allTimeEvents.get(Me)) && void 0 !== le ? le : []).map(wc) : []
```

#### 1150. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14444-L14447` → after: `L14444-L14447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14444-L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14444-L14447) · [Before (L14444-L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14444-L14447)

```diff
-                       jP = new Set(wP.map(lZ)),
-                       vP = RP.steps.find((PP => {
-                         const JP = jZ(IP, PP.to) && !gP.has(lZ(PP.to));
-                         return jP.has(lZ(PP.from)) && (JP || (0, Bs.d)(IP, new RegExp(`${PP.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, Bs.h)("\\d,")).length > 0)
+                       ie = new Set(re.map(wc)),
+                       Ae = je.steps.find((ee => {
+                         const Qe = mc(oe, ee.to) && !Ke.has(wc(ee.to));
+                         return ie.has(wc(ee.from)) && (Qe || (0, Ia.g)(oe, new RegExp(`${ee.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, Ia.o)("\\d,")).length > 0)
```

#### 1151. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14449-L14452` → after: `L14449-L14452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14449-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14449-L14452) · [Before (L14449-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14449-L14452)

```diff
-                     if (void 0 !== vP) return vP.fromPlayers === GP ? [] : [{
-                       start: sP,
-                       end: SP,
-                       text: vP.fromPlayers.toLocaleString("en-US")
+                     if (void 0 !== Ae) return Ae.fromPlayers === ne ? [] : [{
+                       start: ae,
+                       end: Re,
+                       text: Ae.fromPlayers.toLocaleString("en-US")
```

#### 1152. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14454-L14466` → after: `L14454-L14466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14454-L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14454-L14466) · [Before (L14454-L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14454-L14466)

```diff
-                     const yP = RP.steps.some((PP => [PP.from, PP.to].some((PP => function(PP, JP) {
-                         return gZ(JP).some((JP => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${sS(JP)}(?![\\w]|\\.\\d)`, "i").test(PP)))
-                       }(IP, PP))))),
-                       zP = RP.steps.some((PP => [PP.from, PP.to].some((PP => gP.has(lZ(PP)) && jZ(IP, PP)))));
-                     if (!yP || zP || /\bthan\b/i.test(IP)) return [];
-                     const pP = function(PP, JP, RP) {
-                       const AP = PP.lastIndexOf("(", JP),
-                         fP = PP.indexOf(")", RP);
-                       if (-1 !== AP && -1 !== fP && !PP.slice(AP, fP).includes(")")) {
-                         const JP = zZ.exec(PP.slice(0, fP + 1));
-                         if (null !== JP && JP.index <= AP && JP.index + JP[0].length === fP + 1) return {
-                           start: JP.index,
-                           end: fP + 1,
+                     const we = je.steps.some((ee => [ee.from, ee.to].some((ee => function(ee, Qe) {
+                         return Pc(Qe).some((Qe => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${QR(Qe)}(?![\\w]|\\.\\d)`, "i").test(ee)))
+                       }(oe, ee))))),
+                       fe = je.steps.some((ee => [ee.from, ee.to].some((ee => Ke.has(wc(ee)) && mc(oe, ee)))));
+                     if (!we || fe || /\bthan\b/i.test(oe)) return [];
+                     const Ne = function(ee, Qe, je) {
+                       const le = ee.lastIndexOf("(", Qe),
+                         Me = ee.indexOf(")", je);
+                       if (-1 !== le && -1 !== Me && !ee.slice(le, Me).includes(")")) {
+                         const Qe = vc.exec(ee.slice(0, Me + 1));
+                         if (null !== Qe && Qe.index <= le && Qe.index + Qe[0].length === Me + 1) return {
+                           start: Qe.index,
+                           end: Me + 1,
```

#### 1153. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14470-L14479` → after: `L14470-L14479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14470-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14470-L14479) · [Before (L14470-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14470-L14479)

```diff
-                       if (!pZ.test(PP.slice(RP))) return null;
-                       const sP = xZ.exec(PP.slice(0, JP)),
-                         SP = null === sP ? JP : sP.index,
-                         GP = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(PP.slice(0, SP)),
-                         lP = PP.slice(RP).replace(/^\s+(?:of\s+)?/i, ""),
-                         wP = PP.length - lP.length;
-                       return GP ? {
-                         start: SP,
-                         end: wP + 1,
-                         text: lP.charAt(0).toUpperCase()
+                       if (!Sc.test(ee.slice(je))) return null;
+                       const ae = hc.exec(ee.slice(0, Qe)),
+                         Re = null === ae ? Qe : ae.index,
+                         ne = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(ee.slice(0, Re)),
+                         Ye = ee.slice(je).replace(/^\s+(?:of\s+)?/i, ""),
+                         re = ee.length - Ye.length;
+                       return ne ? {
+                         start: Re,
+                         end: re + 1,
+                         text: Ye.charAt(0).toUpperCase()
```

#### 1154. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14481-L14482` → after: `L14481-L14482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14481-L14482) · [Before (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14481-L14482)

```diff
-                         start: SP,
-                         end: wP,
+                         start: Re,
+                         end: re,
```

#### 1155. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14485-L14486` → after: `L14485-L14486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14485-L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14485-L14486) · [Before (L14485-L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14485-L14486)

```diff
-                     }(PP, sP, SP);
-                     return null === pP ? [] : [pP]
+                     }(ee, ae, Re);
+                     return null === Ne ? [] : [Ne]
```

#### 1156. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14489` → after: `L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14489) · [Before (L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14489)

```diff
-                 const HZ = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i, ZZ = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+                 const Fc = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i, gc = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
```

#### 1157. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14491-L14498` → after: `L14491-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14491-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14491-L14498) · [Before (L14491-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14491-L14498)

```diff
-                 function nZ(PP, JP, RP) {
-                   return 0 === JP.ratios.size ? [] : (0, Bs.d)(PP, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, Bs.n).flatMap((AP => {
-                     var fP;
-                     const sP = AP.index + AP[0].length,
-                       SP = HZ.exec(PP.slice(sP)),
-                       GP = RP.every((PP => {
-                         let [JP, RP] = PP;
-                         return RP <= AP.index || JP >= sP
+                 function tc(ee, Qe, je) {
+                   return 0 === Qe.ratios.size ? [] : (0, Ia.g)(ee, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, Ia.t).flatMap((le => {
+                     var Me;
+                     const ae = le.index + le[0].length,
+                       Re = Fc.exec(ee.slice(ae)),
+                       ne = je.every((ee => {
+                         let [Qe, je] = ee;
+                         return je <= le.index || Qe >= ae
```

#### 1158. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14500-L14505` → after: `L14500-L14505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14500-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14500-L14505) · [Before (L14500-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14500-L14505)

```diff
-                     if (null === SP || !GP || !JP.ratios.has(Number(AP[1]))) return [];
-                     const lP = null !== (fP = SP[2]) && void 0 !== fP ? fP : "";
-                     return ("" === lP || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(lP)) && ("" !== lP || ZZ.test(PP.slice(Math.max(0, AP.index - 80), AP.index))) ? [{
-                       start: sP,
-                       end: sP + SP[0].length,
-                       text: `${SP[1]}as many${lP} as`
+                     if (null === Re || !ne || !Qe.ratios.has(Number(le[1]))) return [];
+                     const Ye = null !== (Me = Re[2]) && void 0 !== Me ? Me : "";
+                     return ("" === Ye || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(Ye)) && ("" !== Ye || gc.test(ee.slice(Math.max(0, le.index - 80), le.index))) ? [{
+                       start: ae,
+                       end: ae + Re[0].length,
+                       text: `${Re[1]}as many${Ye} as`
```

#### 1159. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14509-L14525` → after: `L14509-L14525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14509-L14525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14509-L14525) · [Before (L14509-L14525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14509-L14525)

```diff
-                 const DZ = 50, TZ = fg, hZ = 3, aZ = .1, YZ = .05, iZ = 2, WZ = 7, mZ = 7, OZ = 14, rZ = 7, XZ = 2;
- 
-                 function oZ(PP) {
-                   var JP, RP, AP, fP, sP, SP, GP, lP, wP, IP, gP, jP;
-                   const vP = Gp(PP),
-                     yP = PP.stats,
-                     zP = null === yP ? null : (0, fJ.S)(yP.rankingWindow),
-                     pP = null !== (JP = null === (RP = PP.baseline) || void 0 === RP ? void 0 : RP.rankingWindow) && void 0 !== JP ? JP : null,
-                     xP = null !== (AP = null === yP || void 0 === yP ? void 0 : yP.sessionDurationHistogram) && void 0 !== AP ? AP : null,
-                     LP = null === xP ? null : (0, fJ.W)(xP.sessionCounts, xP.maxBucketMinute),
-                     HP = vP.biggestProblem,
-                     ZP = (null !== (fP = null === (sP = vP.flow) || void 0 === sP ? void 0 : sP.steps) && void 0 !== fP ? fP : []).flatMap((PP => PP.isPastNearer ? [] : [{
-                       from: Pg(PP.from),
-                       to: Pg(PP.to),
-                       fromPlayers: PP.fromPlayers,
-                       toPlayers: PP.players,
- ... (1 more removed lines; see GitHub link above)
+                 const Bc = 50, zc = MK, Lc = 3, Tc = .1, Uc = .05, qc = 2, Jc = 7, Wc = 7, Cc = 14, yc = 7, Ic = 2;
+ 
+                 function Hc(ee) {
+                   var Qe, je, le, Me, ae, Re, ne, Ye, re, oe, Ke, ie;
+                   const Ae = iN(ee),
+                     we = ee.stats,
+                     fe = null === we ? null : (0, MQ.U)(we.rankingWindow),
+                     Ne = null !== (Qe = null === (je = ee.baseline) || void 0 === je ? void 0 : je.rankingWindow) && void 0 !== Qe ? Qe : null,
+                     Pe = null !== (le = null === we || void 0 === we ? void 0 : we.sessionDurationHistogram) && void 0 !== le ? le : null,
+                     me = null === Pe ? null : (0, MQ.ab)(Pe.sessionCounts, Pe.maxBucketMinute),
+                     pe = Ae.biggestProblem,
+                     ce = (null !== (Me = null === (ae = Ae.flow) || void 0 === ae ? void 0 : ae.steps) && void 0 !== Me ? Me : []).flatMap((ee => ee.isPastNearer ? [] : [{
+                       from: eK(ee.from),
+                       to: eK(ee.to),
+                       fromPlayers: ee.fromPlayers,
+                       toPlayers: ee.players,
+ ... (1 more added lines; see GitHub link above)
```

#### 1160. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14527-L14528` → after: `L14527-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14527-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14527-L14528) · [Before (L14527-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14527-L14528)

```diff
-                       isBranch: !PP.isChain,
-                       isOrLater: PP.isOrLater,
+                       isBranch: !ee.isChain,
+                       isOrLater: ee.isOrLater,
```

#### 1161. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14531-L14539` → after: `L14531-L14539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14531-L14539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14531-L14539) · [Before (L14531-L14539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14531-L14539)

```diff
-                     nP = vP.progressions.flatMap((PP => {
-                       const JP = JP => Jg(PP.eventType, JP);
-                       return PP.steps.flatMap((RP => RP.reached !== RP.to.players ? [] : [{
-                         from: JP(RP.from.value),
-                         to: JP(RP.to.value),
-                         fromPlayers: RP.from.players,
-                         toPlayers: RP.to.players,
-                         share: 100 * RP.share,
-                         group: `${PP.gameCategory}/${PP.eventType}`,
+                     ve = Ae.progressions.flatMap((ee => {
+                       const Qe = Qe => QK(ee.eventType, Qe);
+                       return ee.steps.flatMap((je => je.reached !== je.to.players ? [] : [{
+                         from: Qe(je.from.value),
+                         to: Qe(je.to.value),
+                         fromPlayers: je.from.players,
+                         toPlayers: je.to.players,
+                         share: 100 * je.share,
+                         group: `${ee.gameCategory}/${ee.eventType}`,
```

#### 1162. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14543-L14544` → after: `L14543-L14544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14543-L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14543-L14544) · [Before (L14543-L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14543-L14544)

```diff
-                           gameCategory: PP.gameCategory,
-                           eventType: PP.eventType,
+                           gameCategory: ee.gameCategory,
+                           eventType: ee.eventType,
```

#### 1163. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14549-L14550` → after: `L14549-L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14549-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14549-L14550) · [Before (L14549-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14549-L14550)

```diff
-                   let DP = null;
-                   if ("dropoff" === (null === HP || void 0 === HP ? void 0 : HP.kind)) DP = {
+                   let Se = null;
+                   if ("dropoff" === (null === pe || void 0 === pe ? void 0 : pe.kind)) Se = {
```

#### 1164. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14552` → after: `L14552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14552) · [Before (L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14552)

```diff
-                     minute: HP.minute.minute
+                     minute: pe.minute.minute
```

#### 1165. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14554` → after: `L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14554) · [Before (L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14554)

```diff
-                   else if ("flowStep" === (null === HP || void 0 === HP ? void 0 : HP.kind)) DP = {
+                   else if ("flowStep" === (null === pe || void 0 === pe ? void 0 : pe.kind)) Se = {
```

#### 1166. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14556-L14557` → after: `L14556-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14556-L14557) · [Before (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14556-L14557)

```diff
-                     from: Pg(HP.step.from),
-                     to: Pg(HP.step.to)
+                     from: eK(pe.step.from),
+                     to: eK(pe.step.to)
```

#### 1167. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14559` → after: `L14559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14559) · [Before (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14559)

```diff
-                   else if ("progressStep" === (null === HP || void 0 === HP ? void 0 : HP.kind)) {
+                   else if ("progressStep" === (null === pe || void 0 === pe ? void 0 : pe.kind)) {
```

#### 1168. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14561-L14563` → after: `L14561-L14563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14561-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14561-L14563) · [Before (L14561-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14561-L14563)

```diff
-                       eventType: PP
-                     } = HP.progression;
-                     DP = {
+                       eventType: ee
+                     } = pe.progression;
+                     Se = {
```

#### 1169. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14565-L14566` → after: `L14565-L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14565-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14565-L14566) · [Before (L14565-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14565-L14566)

```diff
-                       from: Jg(PP, HP.step.from.value),
-                       to: Jg(PP, HP.step.to.value)
+                       from: QK(ee, pe.step.from.value),
+                       to: QK(ee, pe.step.to.value)
```

#### 1170. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14568` → after: `L14568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14568) · [Before (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14568)

```diff
-                   } else "playsFalling" === (null === HP || void 0 === HP ? void 0 : HP.kind) && (DP = {
+                   } else "playsFalling" === (null === pe || void 0 === pe ? void 0 : pe.kind) && (Se = {
```

#### 1171. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14571-L14574` → after: `L14571-L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14571-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14571-L14574) · [Before (L14571-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14571-L14574)

```diff
-                   const TP = null === yP ? [] : (0, fJ._)(yP).slice(-OZ),
-                     hP = null !== (SP = null === zP || void 0 === zP ? void 0 : zP.avgSessionMs) && void 0 !== SP ? SP : null,
-                     aP = null !== (GP = null === zP || void 0 === zP ? void 0 : zP.sessionsPerPlayer) && void 0 !== GP ? GP : null,
-                     YP = null !== (lP = null === zP || void 0 === zP ? void 0 : zP.avgDailyPlays) && void 0 !== lP ? lP : null;
+                   const he = null === we ? [] : (0, MQ.bb)(we).slice(-Cc),
+                     Ge = null !== (Re = null === fe || void 0 === fe ? void 0 : fe.avgSessionMs) && void 0 !== Re ? Re : null,
+                     Fe = null !== (ne = null === fe || void 0 === fe ? void 0 : fe.sessionsPerPlayer) && void 0 !== ne ? ne : null,
+                     ge = null !== (Ye = null === fe || void 0 === fe ? void 0 : fe.avgDailyPlays) && void 0 !== Ye ? Ye : null;
```

#### 1172. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14576-L14581` → after: `L14576-L14581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14576-L14581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14576-L14581) · [Before (L14576-L14581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14576-L14581)

```diff
-                     dailyPlays: YP,
-                     weeklyPlayers: null === yP || yP.rankingWindow.days !== mZ ? null : yP.rankingWindow.uniquePlayers,
-                     sessions: null === xP || null === LP ? null : {
-                       days: xP.days,
-                       percents: LP.points.map((PP => PP.percent)),
-                       typicalPercents: null !== (wP = null === (IP = PP.baseline) || void 0 === IP ? void 0 : IP.dropoffCurve.survivalPercents.map((PP => PP.p50))) && void 0 !== wP ? wP : []
+                     dailyPlays: ge,
+                     weeklyPlayers: null === we || we.rankingWindow.days !== Wc ? null : we.rankingWindow.uniquePlayers,
+                     sessions: null === Pe || null === me ? null : {
+                       days: Pe.days,
+                       percents: me.points.map((ee => ee.percent)),
+                       typicalPercents: null !== (re = null === (oe = ee.baseline) || void 0 === oe ? void 0 : oe.dropoffCurve.survivalPercents.map((ee => ee.p50))) && void 0 !== re ? re : []
```

#### 1173. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14583-L14585` → after: `L14583-L14585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14583-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14583-L14585) · [Before (L14583-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14583-L14585)

```diff
-                     averageSessionMinutes: null === hP ? null : {
-                       now: hP / 6e4,
-                       typical: null === pP ? null : pP.sessionMs.p50 / 6e4
+                     averageSessionMinutes: null === Ge ? null : {
+                       now: Ge / 6e4,
+                       typical: null === Ne ? null : Ne.sessionMs.p50 / 6e4
```

#### 1174. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14587-L14590` → after: `L14587-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14587-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14587-L14590) · [Before (L14587-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14587-L14590)

```diff
-                     sessionsPerPlayer: null === aP || null === yP ? null : {
-                       now: aP,
-                       typical: null !== (gP = null === pP || void 0 === pP ? void 0 : pP.sessionsPerPlayer.p50) && void 0 !== gP ? gP : null,
-                       days: yP.sessionsPerPlayerWindowDays
+                     sessionsPerPlayer: null === Fe || null === we ? null : {
+                       now: Fe,
+                       typical: null !== (Ke = null === Ne || void 0 === Ne ? void 0 : Ne.sessionsPerPlayer.p50) && void 0 !== Ke ? Ke : null,
+                       days: we.sessionsPerPlayerWindowDays
```

#### 1175. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14592-L14594` → after: `L14592-L14594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14592-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14592-L14594) · [Before (L14592-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14592-L14594)

```diff
-                     playsPerDay: null === YP ? null : {
-                       now: YP,
-                       typical: "playsFalling" === (null === HP || void 0 === HP ? void 0 : HP.kind) ? HP.previous : null !== (jP = null === pP || void 0 === pP ? void 0 : pP.dailyPlays.p50) && void 0 !== jP ? jP : null
+                     playsPerDay: null === ge ? null : {
+                       now: ge,
+                       typical: "playsFalling" === (null === pe || void 0 === pe ? void 0 : pe.kind) ? pe.previous : null !== (ie = null === Ne || void 0 === Ne ? void 0 : Ne.dailyPlays.p50) && void 0 !== ie ? ie : null
```

#### 1176. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14597-L14598` → after: `L14597-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14597-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14597-L14598) · [Before (L14597-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14597-L14598)

```diff
-                       plays: TP.flatMap((PP => null === PP.plays ? [] : [PP.plays])),
-                       sessionMinutes: TP.flatMap((PP => null === PP.avgSessionMs ? [] : [PP.avgSessionMs / 6e4]))
+                       plays: he.flatMap((ee => null === ee.plays ? [] : [ee.plays])),
+                       sessionMinutes: he.flatMap((ee => null === ee.avgSessionMs ? [] : [ee.avgSessionMs / 6e4]))
```

#### 1177. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14600-L14606` → after: `L14600-L14606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14600-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14600-L14606) · [Before (L14600-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14600-L14606)

```diff
-                     flowSteps: ZP,
-                     progressSteps: nP,
-                     problem: DP,
-                     deaths: zz(PP),
-                     heatmapEvents: PP.heatmaps.map((PP => ({
-                       gameCategory: PP.gameCategoryId,
-                       eventTypes: [...new Set(PP.events.map((PP => PP.eventType)))]
+                     flowSteps: ce,
+                     progressSteps: ve,
+                     problem: Se,
+                     deaths: pf(ee),
+                     heatmapEvents: ee.heatmaps.map((ee => ({
+                       gameCategory: ee.gameCategoryId,
+                       eventTypes: [...new Set(ee.events.map((ee => ee.eventType)))]
```

#### 1178. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14608-L14609` → after: `L14608-L14609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14608-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14608-L14609) · [Before (L14608-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14608-L14609)

```diff
-                     places: mH(PP),
-                     loggedValues: IS(PP)
+                     places: Jp(ee),
+                     loggedValues: RR(ee)
```

#### 1179. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14613-L14616` → after: `L14613-L14616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14613-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14613-L14616) · [Before (L14613-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14613-L14616)

```diff
-                 function NZ(PP) {
-                   return [...PP.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((PP => {
-                     const JP = YR(PP[1]);
-                     return null === JP ? [] : [JP.key]
+                 function sc(ee) {
+                   return [...ee.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((ee => {
+                     const Qe = gj(ee[1]);
+                     return null === Qe ? [] : [Qe.key]
```

#### 1180. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14620-L14622` → after: `L14620-L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14620-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14620-L14622) · [Before (L14620-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14620-L14622)

```diff
-                 function cZ(PP) {
-                   const JP = PP => PP.flatMap((PP => [PP.text, ...JP(PP.children)]));
-                   return PP.blocks.flatMap((PP => "paragraph" === PP.kind ? [PP.text] : "list" === PP.kind ? JP(PP.items) : []))
+                 function bc(ee) {
+                   const Qe = ee => ee.flatMap((ee => [ee.text, ...Qe(ee.children)]));
+                   return ee.blocks.flatMap((ee => "paragraph" === ee.kind ? [ee.text] : "list" === ee.kind ? Qe(ee.items) : []))
```

#### 1181. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14625-L14627` → after: `L14625-L14627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14625-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14625-L14627) · [Before (L14625-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14625-L14627)

```diff
-                 function FZ(PP, JP) {
-                   const RP = Ms(JP.toLowerCase());
-                   return (0, Bs.d)(PP.toLowerCase(), new RegExp(`${RP}(?![\\w])`), (0, Bs.h)("\\w")).length > 0
+                 function dc(ee, Qe) {
+                   const je = ba(Qe.toLowerCase());
+                   return (0, Ia.g)(ee.toLowerCase(), new RegExp(`${je}(?![\\w])`), (0, Ia.o)("\\w")).length > 0
```

#### 1182. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14630-L14634` → after: `L14630-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14630-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14630-L14634) · [Before (L14630-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14630-L14634)

```diff
-                 function kZ(PP, JP, RP) {
-                   var AP;
-                   const fP = PP.filter((PP => FZ(JP, PP.from) && FZ(JP, PP.to))).sort(((PP, JP) => JP.fromPlayers - PP.fromPlayers)),
-                     sP = null === RP || "flowStep" !== RP.kind && "progressStep" !== RP.kind ? void 0 : PP.find((PP => PP.from === RP.from && PP.to === RP.to));
-                   return void 0 === sP || 0 !== fP.length && !fP.includes(sP) ? null !== (AP = fP[0]) && void 0 !== AP ? AP : null : sP
+                 function kc(ee, Qe, je) {
+                   var le;
+                   const Me = ee.filter((ee => dc(Qe, ee.from) && dc(Qe, ee.to))).sort(((ee, Qe) => Qe.fromPlayers - ee.fromPlayers)),
+                     ae = null === je || "flowStep" !== je.kind && "progressStep" !== je.kind ? void 0 : ee.find((ee => ee.from === je.from && ee.to === je.to));
+                   return void 0 === ae || 0 !== Me.length && !Me.includes(ae) ? null !== (le = Me[0]) && void 0 !== le ? le : null : ae
```

#### 1183. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14637-L14638` → after: `L14637-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14637-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14637-L14638) · [Before (L14637-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14637-L14638)

```diff
-                 function qZ(PP) {
-                   return PP < 100 ? Math.max(10, 10 * Math.round(PP / 10)) : Number(PP.toPrecision(2))
+                 function Oc(ee) {
+                   return ee < 100 ? Math.max(10, 10 * Math.round(ee / 10)) : Number(ee.toPrecision(2))
```

#### 1184. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14641-L14642` → after: `L14641-L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14641-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14641-L14642) · [Before (L14641-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14641-L14642)

```diff
-                 function eZ(PP) {
-                   return PP < 1e3 ? Math.round(PP) : Number(PP.toPrecision(2))
+                 function Xc(ee) {
+                   return ee < 1e3 ? Math.round(ee) : Number(ee.toPrecision(2))
```

#### 1185. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14645-L14647` → after: `L14645-L14647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14645-L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14645-L14647) · [Before (L14645-L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14645-L14647)

```diff
-                 function dZ(PP, JP) {
-                   const RP = Math.max(hZ, null === JP ? 0 : (JP - PP) * aZ);
-                   return Math.min(99, Math.round(PP + RP))
+                 function xc(ee, Qe) {
+                   const je = Math.max(Lc, null === Qe ? 0 : (Qe - ee) * Tc);
+                   return Math.min(99, Math.round(ee + je))
```

#### 1186. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14650-L14651` → after: `L14650-L14651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14650-L14651) · [Before (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14650-L14651)

```diff
-                 function KZ(PP, JP, RP) {
-                   return PP + Math.max(PP * YZ, null === JP ? 0 : (JP - PP) * aZ, RP)
+                 function Ec(ee, Qe, je) {
+                   return ee + Math.max(ee * Uc, null === Qe ? 0 : (Qe - ee) * Tc, je)
```

#### 1187. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14653` → after: `L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14653) · [Before (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14653)

```diff
-                 const BZ = {
+                 const Vc = {
```

#### 1188. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14663` → after: `L14663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14663) · [Before (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14663)

```diff
-                 }, QZ = `(\\d{1,2}|${Object.keys(BZ).join("|")})`, CZ = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${QZ}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${QZ}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|pr … [truncated]
+                 }, uc = `(\\d{1,2}|${Object.keys(Vc).join("|")})`, Zc = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${uc}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${uc}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|pr … [truncated]
```

#### 1189. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14665-L14667` → after: `L14665-L14667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14665-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14665-L14667) · [Before (L14665-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14665-L14667)

```diff
-                 function bZ(PP) {
-                   var JP;
-                   return null !== (JP = BZ[PP.toLowerCase()]) && void 0 !== JP ? JP : Number(PP)
+                 function jv(ee) {
+                   var Qe;
+                   return null !== (Qe = Vc[ee.toLowerCase()]) && void 0 !== Qe ? Qe : Number(ee)
```

#### 1190. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14670-L14671` → after: `L14670-L14671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14670-L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14670-L14671) · [Before (L14670-L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14670-L14671)

```diff
-                 function VZ(PP, JP) {
-                   return null === JP || JP * PP < DZ ? null : {
+                 function lv(ee, Qe) {
+                   return null === Qe || Qe * ee < Bc ? null : {
```

#### 1191. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14673-L14674` → after: `L14673-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14673-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14673-L14674) · [Before (L14673-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14673-L14674)

```diff
-                     days: PP,
-                     count: qZ(JP * PP),
+                     days: ee,
+                     count: Oc(Qe * ee),
```

#### 1192. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14679-L14682` → after: `L14679-L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14679-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14679-L14682) · [Before (L14679-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14679-L14682)

```diff
-                 function EZ(PP) {
-                   if (PP.length < rZ) return null;
-                   const JP = PP.slice(1).reduce(((JP, RP, AP) => JP + (RP - PP[AP]) ** 2), 0) / (2 * (PP.length - 1)),
-                     RP = PP.slice(-WZ);
+                 function Mv(ee) {
+                   if (ee.length < yc) return null;
+                   const Qe = ee.slice(1).reduce(((Qe, je, le) => Qe + (je - ee[le]) ** 2), 0) / (2 * (ee.length - 1)),
+                     je = ee.slice(-Jc);
```

#### 1193. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14684-L14686` → after: `L14684-L14686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14684-L14686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14684-L14686) · [Before (L14684-L14686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14684-L14686)

```diff
-                     low: Math.min(...RP),
-                     high: Math.max(...RP),
-                     averageMargin: XZ * Math.sqrt(JP / WZ)
+                     low: Math.min(...je),
+                     high: Math.max(...je),
+                     averageMargin: Ic * Math.sqrt(Qe / Jc)
```

#### 1194. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14690-L14691` → after: `L14690-L14691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14690-L14691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14690-L14691) · [Before (L14690-L14691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14690-L14691)

```diff
-                 function uZ(PP, JP) {
-                   return null === PP || PP <= 0 || PP * WZ < DZ ? null : null !== JP ? {
+                 function av(ee, Qe) {
+                   return null === ee || ee <= 0 || ee * Jc < Bc ? null : null !== Qe ? {
```

#### 1195. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14693` → after: `L14693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14693) · [Before (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14693)

```diff
-                     days: WZ,
+                     days: Jc,
```

#### 1196. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14695-L14696` → after: `L14695-L14696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14695-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14695-L14696) · [Before (L14695-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14695-L14696)

```diff
-                       low: JP.low,
-                       high: JP.high
+                       low: Qe.low,
+                       high: Qe.high
```

#### 1197. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14700` → after: `L14700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14700) · [Before (L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14700)

```diff
-                     days: Math.min(WZ, Math.max(iZ, Math.ceil(DZ / PP))),
+                     days: Math.min(Jc, Math.max(qc, Math.ceil(Bc / ee))),
```

#### 1198. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14705-L14715` → after: `L14705-L14715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14705-L14715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14705-L14715) · [Before (L14705-L14715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14705-L14715)

```diff
-                 function Pn(PP, JP) {
-                   var RP, AP;
-                   const fP = (null !== PP && void 0 !== PP ? PP : "").split("\n").filter((PP => "" !== PP.trim())),
-                     sP = 1 === fP.length ? JI(fP[0]) : null;
-                   if (null === sP || null === JP) return null;
-                   let SP = sP.path,
-                     GP = null !== (RP = JP.get(SP)) && void 0 !== RP ? RP : null;
-                   if (null === GP && !SP.includes(".")) {
-                     const PP = [...JP].filter((PP => {
-                       let [JP] = PP;
-                       return JP.endsWith(`.${sP.path}`)
+                 function Rv(ee, Qe) {
+                   var je, le;
+                   const Me = (null !== ee && void 0 !== ee ? ee : "").split("\n").filter((ee => "" !== ee.trim())),
+                     ae = 1 === Me.length ? Dr(Me[0]) : null;
+                   if (null === ae || null === Qe) return null;
+                   let Re = ae.path,
+                     ne = null !== (je = Qe.get(Re)) && void 0 !== je ? je : null;
+                   if (null === ne && !Re.includes(".")) {
+                     const ee = [...Qe].filter((ee => {
+                       let [Qe] = ee;
+                       return Qe.endsWith(`.${ae.path}`)
```

#### 1199. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14717` → after: `L14717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14717) · [Before (L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14717)

```diff
-                     SP = 1 === PP.length ? PP[0][0] : SP, GP = 1 === PP.length ? PP[0][1] : null
+                     Re = 1 === ee.length ? ee[0][0] : Re, ne = 1 === ee.length ? ee[0][1] : null
```

#### 1200. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14719-L14722` → after: `L14719-L14722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14719-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14719-L14722) · [Before (L14719-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14719-L14722)

```diff
-                   const lP = null === GP ? null : null === (AP = JI(GP)) || void 0 === AP ? void 0 : AP.value,
-                     wP = PP => PP.replace(/\s+/g, "");
-                   if (null === GP || void 0 === lP || null === lP || wP(lP) === wP(sP.value)) return null;
-                   const IP = SP.lastIndexOf(".");
+                   const Ye = null === ne ? null : null === (le = Dr(ne)) || void 0 === le ? void 0 : le.value,
+                     re = ee => ee.replace(/\s+/g, "");
+                   if (null === ne || void 0 === Ye || null === Ye || re(Ye) === re(ae.value)) return null;
+                   const oe = Re.lastIndexOf(".");
```

#### 1201. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14724-L14725` → after: `L14724-L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14724-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14724-L14725) · [Before (L14724-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14724-L14725)

```diff
-                     line: GP,
-                     inside: -1 === IP ? null : SP.slice(0, IP)
+                     line: ne,
+                     inside: -1 === oe ? null : Re.slice(0, oe)
```

#### 1202. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14729-L14734` → after: `L14729-L14734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14729-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14729-L14734) · [Before (L14729-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14729-L14734)

```diff
-                 function Jn(PP) {
-                   var JP, RP;
-                   const AP = null === PP ? null : null !== (JP = null !== (RP = (0, Bs.d)(PP, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Bs.h)("\\w.,"))[0]) && void 0 !== RP ? RP : (0, Bs.d)(PP, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+ … [truncated]
-                   return null === AP ? null : {
-                     now: Number(AP[1].replace(/,/g, "")),
-                     target: Number(AP[2].replace(/,/g, ""))
+                 function nv(ee) {
+                   var Qe, je;
+                   const le = null === ee ? null : null !== (Qe = null !== (je = (0, Ia.g)(ee, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Ia.o)("\\w.,"))[0]) && void 0 !== je ? je : (0, Ia.g)(ee, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+ … [truncated]
+                   return null === le ? null : {
+                     now: Number(le[1].replace(/,/g, "")),
+                     target: Number(le[2].replace(/,/g, ""))
```

#### 1203. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14738-L14739` → after: `L14738-L14739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14738-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14738-L14739) · [Before (L14738-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14738-L14739)

```diff
-                 function Rn(PP) {
-                   return "playersStillPlaying" === PP ? "sessionDropoff" : PP
+                 function Yv(ee) {
+                   return "playersStillPlaying" === ee ? "sessionDropoff" : ee
```

#### 1204. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14742-L14744` → after: `L14742-L14744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14742-L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14742-L14744) · [Before (L14742-L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14742-L14744)

```diff
-                 function An(PP, JP, RP, AP) {
-                   let fP = null;
-                   if (null !== JP) fP = Rn(JP.statKey) === Rn(RP) ? Jn(JP.change) : null;
+                 function rv(ee, Qe, je, le) {
+                   let Me = null;
+                   if (null !== Qe) Me = Yv(Qe.statKey) === Yv(je) ? nv(Qe.change) : null;
```

#### 1205. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14746-L14766` → after: `L14746-L14766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14746-L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14746-L14766) · [Before (L14746-L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14746-L14766)

```diff
-                     var sP;
-                     const JP = cZ(PP).find((PP => /\b(check|target|aim)\b/i.test(PP) && null !== Jn(PP)));
-                     fP = null !== (sP = Jn(PP.target)) && void 0 !== sP ? sP : Jn(null !== JP && void 0 !== JP ? JP : null)
-                   }
-                   return null === fP || ! function(PP, JP) {
-                     return Math.abs(PP - JP) <= (JP >= 10 ? Math.max(.5, .01 * JP) : .05) + 1e-9
-                   }(fP.now, AP) || fP.target <= AP ? null : fP.target
-                 }
- 
-                 function fn(PP, JP, RP, AP) {
-                   var fP, sP, SP;
-                   const GP = function(PP, JP) {
-                     const RP = null === PP.target ? void 0 : NZ(PP.target)[0];
-                     if (void 0 !== RP) return RP;
-                     if (null !== JP) return JP.statKey;
-                     const AP = cZ(PP).find((PP => /\b(check|target|aim)\b/i.test(PP) && NZ(PP).length > 0));
- ... (5 more removed lines; see GitHub link above)
+                     var ae;
+                     const Qe = bc(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && null !== nv(ee)));
+                     Me = null !== (ae = nv(ee.target)) && void 0 !== ae ? ae : nv(null !== Qe && void 0 !== Qe ? Qe : null)
+                   }
+                   return null === Me || ! function(ee, Qe) {
+                     return Math.abs(ee - Qe) <= (Qe >= 10 ? Math.max(.5, .01 * Qe) : .05) + 1e-9
+                   }(Me.now, le) || Me.target <= le ? null : Me.target
+                 }
+ 
+                 function ov(ee, Qe, je, le) {
+                   var Me, ae, Re;
+                   const ne = function(ee, Qe) {
+                     const je = null === ee.target ? void 0 : sc(ee.target)[0];
+                     if (void 0 !== je) return je;
+                     if (null !== Qe) return Qe.statKey;
+                     const le = bc(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && sc(ee).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1206. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14769-L14788` → after: `L14769-L14788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14769-L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14769-L14788) · [Before (L14769-L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14769-L14788)

```diff
-                         var fP, sP, SP;
-                         const PP = AP.sessions;
-                         if (null === PP) return null;
-                         const RP = function(PP) {
-                             var JP;
-                             if (null === PP) return null;
-                             if (/\bfirst minute\b/i.test(PP)) return 1;
-                             const RP = PP.replace(/\[\[[^\]]*\]\]/g, ""),
-                               AP = null !== (JP = (0, Bs.d)(RP, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Bs.h)("\\w."))[0]) && void 0 !== JP ? JP : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(RP);
-                             return null === AP ? null : Number(AP[1])
-                           }(JP.target),
-                           GP = null === RP ? function(PP, JP) {
-                             var RP;
-                             if (null === PP) return null;
-                             const AP = PP => PP >= 1 && void 0 !== JP[PP],
-                               fP = UZ.exec(PP);
- ... (4 more removed lines; see GitHub link above)
+                         var Me, ae, Re;
+                         const ee = le.sessions;
+                         if (null === ee) return null;
+                         const je = function(ee) {
+                             var Qe;
+                             if (null === ee) return null;
+                             if (/\bfirst minute\b/i.test(ee)) return 1;
+                             const je = ee.replace(/\[\[[^\]]*\]\]/g, ""),
+                               le = null !== (Qe = (0, Ia.g)(je, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Ia.o)("\\w."))[0]) && void 0 !== Qe ? Qe : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(je);
+                             return null === le ? null : Number(le[1])
+                           }(Qe.target),
+                           ne = null === je ? function(ee, Qe) {
+                             var je;
+                             if (null === ee) return null;
+                             const le = ee => ee >= 1 && void 0 !== Qe[ee],
+                               Me = ev.exec(ee);
+ ... (4 more added lines; see GitHub link above)
```

#### 1207. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14792-L14799` → after: `L14792-L14799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14792-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14792-L14799) · [Before (L14792-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14792-L14799)

```diff
-                             for (const GP of CZ) {
-                               const JP = GP.exec(PP);
-                               if (null !== JP) {
-                                 const PP = bZ(JP[1]),
-                                   RP = tZ.find((JP => JP > PP && AP(JP)));
-                                 return void 0 === RP ? null : {
-                                   minutes: RP,
-                                   after: PP
+                             for (const ne of Zc) {
+                               const Qe = ne.exec(ee);
+                               if (null !== Qe) {
+                                 const ee = jv(Qe[1]),
+                                   je = Qv.find((Qe => Qe > ee && le(Qe)));
+                                 return void 0 === je ? null : {
+                                   minutes: je,
+                                   after: ee
```

#### 1208. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14803-L14806` → after: `L14803-L14806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14803-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14803-L14806) · [Before (L14803-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14803-L14806)

```diff
-                             const sP = MZ.exec(PP),
-                               SP = null === sP ? null : bZ(null !== (RP = sP[1]) && void 0 !== RP ? RP : sP[2]);
-                             return null !== SP && AP(SP) ? {
-                               minutes: SP,
+                             const ae = Dc.exec(ee),
+                               Re = null === ae ? null : jv(null !== (je = ae[1]) && void 0 !== je ? je : ae[2]);
+                             return null !== Re && le(Re) ? {
+                               minutes: Re,
```

#### 1209. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14809-L14814` → after: `L14809-L14814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14809-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14809-L14814) · [Before (L14809-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14809-L14814)

```diff
-                           }(JP.title, PP.percents) : null,
-                           lP = null !== (fP = null !== RP && void 0 !== RP ? RP : null === GP || void 0 === GP ? void 0 : GP.minutes) && void 0 !== fP ? fP : "dropoff" === (null === (sP = AP.problem) || void 0 === sP ? void 0 : sP.kind) ? AP.problem.minute : fJ.o,
-                           wP = PP.percents[lP],
-                           IP = VZ(PP.days, AP.dailyPlays);
-                         return void 0 === wP || lP < 1 || null === IP ? null : {
-                           measure: null === GP || null === GP.after ? {
+                           }(Qe.title, ee.percents) : null,
+                           Ye = null !== (Me = null !== je && void 0 !== je ? je : null === ne || void 0 === ne ? void 0 : ne.minutes) && void 0 !== Me ? Me : "dropoff" === (null === (ae = le.problem) || void 0 === ae ? void 0 : ae.kind) ? le.problem.minute : MQ.m,
+                           re = ee.percents[Ye],
+                           oe = lv(ee.days, le.dailyPlays);
+                         return void 0 === re || Ye < 1 || null === oe ? null : {
+                           measure: null === ne || null === ne.after ? {
```

#### 1210. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14816` → after: `L14816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14816) · [Before (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14816)

```diff
-                             minutes: lP
+                             minutes: Ye
```

#### 1211. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14819-L14820` → after: `L14819-L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14819-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14819-L14820) · [Before (L14819-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14819-L14820)

```diff
-                             minutes: lP,
-                             after: GP.after
+                             minutes: Ye,
+                             after: ne.after
```

#### 1212. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14822-L14824` → after: `L14822-L14824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14822-L14824) · [Before (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14822-L14824)

```diff
-                           now: Math.round(wP),
-                           helped: dZ(wP, null !== (SP = PP.typicalPercents[lP]) && void 0 !== SP ? SP : null),
-                           wait: IP
+                           now: Math.round(re),
+                           helped: xc(re, null !== (Re = ee.typicalPercents[Ye]) && void 0 !== Re ? Re : null),
+                           wait: oe
```

#### 1213. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14828-L14833` → after: `L14828-L14833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14828-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14828-L14833) · [Before (L14828-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14828-L14833)

```diff
-                         const PP = kZ(AP.flowSteps, RP, AP.problem);
-                         if (null === PP || PP.fromPlayers < TZ) return null;
-                         const JP = function(PP, JP, RP) {
-                             const AP = Math.max(JP.fromPlayers, ...PP.filter((PP => PP.group === JP.group)).map((PP => PP.fromPlayers)));
-                             return null === RP || RP <= 0 || AP <= RP ? {
-                               players: JP.fromPlayers,
+                         const ee = kc(le.flowSteps, je, le.problem);
+                         if (null === ee || ee.fromPlayers < zc) return null;
+                         const Qe = function(ee, Qe, je) {
+                             const le = Math.max(Qe.fromPlayers, ...ee.filter((ee => ee.group === Qe.group)).map((ee => ee.fromPlayers)));
+                             return null === je || je <= 0 || le <= je ? {
+                               players: Qe.fromPlayers,
```

#### 1214. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14836` → after: `L14836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14836) · [Before (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14836)

```diff
-                               players: JP.fromPlayers * RP / AP,
+                               players: Qe.fromPlayers * je / le,
```

#### 1215. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14839-L14841` → after: `L14839-L14841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14839-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14839-L14841) · [Before (L14839-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14839-L14841)

```diff
-                           }(AP.flowSteps, PP, AP.weeklyPlayers),
-                           fP = JP.isScaled && JP.players < 100 ? Math.round(JP.players) : qZ(JP.players),
-                           sP = {
+                           }(le.flowSteps, ee, le.weeklyPlayers),
+                           Me = Qe.isScaled && Qe.players < 100 ? Math.round(Qe.players) : Oc(Qe.players),
+                           ae = {
```

#### 1216. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14843-L14844` → after: `L14843-L14844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14843-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14843-L14844) · [Before (L14843-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14843-L14844)

```diff
-                             days: mZ,
-                             count: fP,
+                             days: Wc,
+                             count: Me,
```

#### 1217. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14850-L14852` → after: `L14850-L14852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14850-L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14850-L14852) · [Before (L14850-L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14850-L14852)

```diff
-                             from: PP.from,
-                             to: PP.to,
-                             isOrLater: PP.isOrLater
+                             from: ee.from,
+                             to: ee.to,
+                             isOrLater: ee.isOrLater
```

#### 1218. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14854-L14856` → after: `L14854-L14856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14854-L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14854-L14856) · [Before (L14854-L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14854-L14856)

```diff
-                           now: Math.round(PP.share),
-                           helped: dZ(PP.share, Sn(AP.flowSteps, PP)),
-                           wait: sP
+                           now: Math.round(ee.share),
+                           helped: xc(ee.share, iv(le.flowSteps, ee)),
+                           wait: ae
```

#### 1219. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14860-L14864` → after: `L14860-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14860-L14864) · [Before (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14860-L14864)

```diff
-                         const PP = kZ(AP.progressSteps, RP, AP.problem);
-                         if (null === PP || PP.fromPlayers < TZ) return null;
-                         const JP = dZ(PP.share, Sn(AP.progressSteps, PP)),
-                           fP = null !== AP.weeklyPlayers ? 2 * AP.weeklyPlayers / mZ : null === AP.dailyPlays ? 1 / 0 : 2 * AP.dailyPlays,
-                           sP = qZ(Math.max(DZ, Math.min(.1 * PP.fromPlayers, fP)));
+                         const ee = kc(le.progressSteps, je, le.problem);
+                         if (null === ee || ee.fromPlayers < zc) return null;
+                         const Qe = xc(ee.share, iv(le.progressSteps, ee)),
+                           Me = null !== le.weeklyPlayers ? 2 * le.weeklyPlayers / Wc : null === le.dailyPlays ? 1 / 0 : 2 * le.dailyPlays,
+                           ae = Oc(Math.max(Bc, Math.min(.1 * ee.fromPlayers, Me)));
```

#### 1220. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14868-L14871` → after: `L14868-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14868-L14871) · [Before (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14868-L14871)

```diff
-                             from: PP.from,
-                             to: PP.to,
-                             fromPlayers: PP.fromPlayers,
-                             toPlayers: PP.toPlayers
+                             from: ee.from,
+                             to: ee.to,
+                             fromPlayers: ee.fromPlayers,
+                             toPlayers: ee.toPlayers
```

#### 1221. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14873-L14875` → after: `L14873-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14873-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14873-L14875) · [Before (L14873-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14873-L14875)

```diff
-                           selection: PP.selection,
-                           now: Math.round(PP.share),
-                           helped: JP,
+                           selection: ee.selection,
+                           now: Math.round(ee.share),
+                           helped: Qe,
```

#### 1222. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14878-L14882` → after: `L14878-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14878-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14878-L14882) · [Before (L14878-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14878-L14882)

```diff
-                             at: PP.from,
-                             players: PP.fromPlayers + sP,
-                             more: sP,
-                             helpedAt: PP.to,
-                             helpedPlayers: sn(PP.toPlayers, JP, sP)
+                             at: ee.from,
+                             players: ee.fromPlayers + ae,
+                             more: ae,
+                             helpedAt: ee.to,
+                             helpedPlayers: Kv(ee.toPlayers, Qe, ae)
```

#### 1223. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14887-L14892` → after: `L14887-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14887-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14887-L14892) · [Before (L14887-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14887-L14892)

```diff
-                         var GP;
-                         const PP = AP.playsPerDay,
-                           JP = EZ(AP.dailySeries.plays),
-                           RP = uZ(AP.dailyPlays, JP);
-                         if (null === PP || null === RP) return null;
-                         const fP = Math.max(KZ(PP.now, PP.typical, 1), PP.now + (null !== (GP = null === JP || void 0 === JP ? void 0 : JP.averageMargin) && void 0 !== GP ? GP : 0));
+                         var ne;
+                         const ee = le.playsPerDay,
+                           Qe = Mv(le.dailySeries.plays),
+                           je = av(le.dailyPlays, Qe);
+                         if (null === ee || null === je) return null;
+                         const Me = Math.max(Ec(ee.now, ee.typical, 1), ee.now + (null !== (ne = null === Qe || void 0 === Qe ? void 0 : Qe.averageMargin) && void 0 !== ne ? ne : 0));
```

#### 1224. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14897-L14900` → after: `L14897-L14900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14897-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14897-L14900) · [Before (L14897-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14897-L14900)

```diff
-                           now: Math.round(PP.now),
-                           helped: fP < 1e3 ? Math.round(fP) : Number(fP.toPrecision(3)),
-                           wait: "days" === RP.kind && null !== RP.swing ? {
-                             ...RP,
+                           now: Math.round(ee.now),
+                           helped: Me < 1e3 ? Math.round(Me) : Number(Me.toPrecision(3)),
+                           wait: "days" === je.kind && null !== je.swing ? {
+                             ...je,
```

#### 1225. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14902-L14903` → after: `L14902-L14903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14902-L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14902-L14903) · [Before (L14902-L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14902-L14903)

```diff
-                               low: eZ(RP.swing.low),
-                               high: eZ(RP.swing.high)
+                               low: Xc(je.swing.low),
+                               high: Xc(je.swing.high)
```

#### 1226. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14905` → after: `L14905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14905) · [Before (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14905)

```diff
-                           } : RP
+                           } : je
```

#### 1227. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14909-L14914` → after: `L14909-L14914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14909-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14909-L14914) · [Before (L14909-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14909-L14914)

```diff
-                         var lP;
-                         const PP = AP.averageSessionMinutes,
-                           JP = EZ(AP.dailySeries.sessionMinutes),
-                           RP = uZ(AP.dailyPlays, JP);
-                         if (null === PP || null === RP) return null;
-                         const fP = PP => Math.round(10 * PP) / 10;
+                         var Ye;
+                         const ee = le.averageSessionMinutes,
+                           Qe = Mv(le.dailySeries.sessionMinutes),
+                           je = av(le.dailyPlays, Qe);
+                         if (null === ee || null === je) return null;
+                         const Me = ee => Math.round(10 * ee) / 10;
```

#### 1228. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14919-L14922` → after: `L14919-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14919-L14922) · [Before (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14919-L14922)

```diff
-                           now: fP(PP.now),
-                           helped: fP(Math.max(KZ(PP.now, PP.typical, .1), PP.now + (null !== (lP = null === JP || void 0 === JP ? void 0 : JP.averageMargin) && void 0 !== lP ? lP : 0))),
-                           wait: "days" === RP.kind && null !== RP.swing ? {
-                             ...RP,
+                           now: Me(ee.now),
+                           helped: Me(Math.max(Ec(ee.now, ee.typical, .1), ee.now + (null !== (Ye = null === Qe || void 0 === Qe ? void 0 : Qe.averageMargin) && void 0 !== Ye ? Ye : 0))),
+                           wait: "days" === je.kind && null !== je.swing ? {
+                             ...je,
```

#### 1229. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14924-L14925` → after: `L14924-L14925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14924-L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14924-L14925) · [Before (L14924-L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14924-L14925)

```diff
-                               low: fP(RP.swing.low),
-                               high: fP(RP.swing.high)
+                               low: Me(je.swing.low),
+                               high: Me(je.swing.high)
```

#### 1230. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14927` → after: `L14927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14927) · [Before (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14927)

```diff
-                           } : RP
+                           } : je
```

#### 1231. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14931-L14934` → after: `L14931-L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14931-L14934) · [Before (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14931-L14934)

```diff
-                         const PP = AP.sessionsPerPlayer,
-                           JP = null === PP ? null : VZ(PP.days, AP.dailyPlays);
-                         if (null === PP || null === JP) return null;
-                         const RP = PP => Math.round(100 * PP) / 100;
+                         const ee = le.sessionsPerPlayer,
+                           Qe = null === ee ? null : lv(ee.days, le.dailyPlays);
+                         if (null === ee || null === Qe) return null;
+                         const je = ee => Math.round(100 * ee) / 100;
```

#### 1232. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14938` → after: `L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14938) · [Before (L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14938)

```diff
-                             days: PP.days
+                             days: ee.days
```

#### 1233. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14940-L14942` → after: `L14940-L14942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14940-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14940-L14942) · [Before (L14940-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14940-L14942)

```diff
-                           now: RP(PP.now),
-                           helped: RP(PP.now + Math.max(.05, null === PP.typical ? 0 : (PP.typical - PP.now) * aZ)),
-                           wait: JP
+                           now: je(ee.now),
+                           helped: je(ee.now + Math.max(.05, null === ee.typical ? 0 : (ee.typical - ee.now) * Tc)),
+                           wait: Qe
```

#### 1234. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14948-L14952` → after: `L14948-L14952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14948-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14948-L14952) · [Before (L14948-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14948-L14952)

```diff
-                   }(GP, PP, [null !== (fP = PP.title) && void 0 !== fP ? fP : "", ...cZ(PP), null !== (sP = PP.target) && void 0 !== sP ? sP : ""].join("\n"), JP);
-                   if (null === lP) return null;
-                   const wP = An(PP, RP, GP, lP.now);
-                   let IP = null === wP ? lP.helped : Math.min(lP.helped, wP);
-                   if (null !== wP && wP - IP < (IP - lP.now) / 2 && (IP = wP), IP <= lP.now) return null;
+                   }(ne, ee, [null !== (Me = ee.title) && void 0 !== Me ? Me : "", ...bc(ee), null !== (ae = ee.target) && void 0 !== ae ? ae : ""].join("\n"), Qe);
+                   if (null === Ye) return null;
+                   const re = rv(ee, je, ne, Ye.now);
+                   let oe = null === re ? Ye.helped : Math.min(Ye.helped, re);
+                   if (null !== re && re - oe < (oe - Ye.now) / 2 && (oe = re), oe <= Ye.now) return null;
```

#### 1235. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14954-L14958` → after: `L14954-L14958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14954-L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14954-L14958) · [Before (L14954-L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14954-L14958)

```diff
-                     measure: gP
-                   } = lP, jP = "players" === lP.wait.kind && "progressStep" === gP.kind ? {
-                     ...lP.wait,
-                     helpedPlayers: sn(gP.toPlayers, IP, lP.wait.more)
-                   } : lP.wait;
+                     measure: Ke
+                   } = Ye, ie = "players" === Ye.wait.kind && "progressStep" === Ke.kind ? {
+                     ...Ye.wait,
+                     helpedPlayers: Kv(Ke.toPlayers, oe, Ye.wait.more)
+                   } : Ye.wait;
```

#### 1236. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14960-L14966` → after: `L14960-L14966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14960-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14960-L14966) · [Before (L14960-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14960-L14966)

```diff
-                     statKey: GP,
-                     ...lP,
-                     selection: null !== (SP = lP.selection) && void 0 !== SP ? SP : null,
-                     helped: IP,
-                     goal: wP,
-                     wait: jP,
-                     undo: Pn(PP.code, AP)
+                     statKey: ne,
+                     ...Ye,
+                     selection: null !== (Re = Ye.selection) && void 0 !== Re ? Re : null,
+                     helped: oe,
+                     goal: re,
+                     wait: ie,
+                     undo: Rv(ee.code, le)
```

#### 1237. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14970-L14971` → after: `L14970-L14971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14970-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14970-L14971) · [Before (L14970-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14970-L14971)

```diff
-                 function sn(PP, JP, RP) {
-                   return Math.round(PP + JP / 100 * RP)
+                 function Kv(ee, Qe, je) {
+                   return Math.round(ee + Qe / 100 * je)
```

#### 1238. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14974-L14980` → after: `L14974-L14980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14974-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14974-L14980) · [Before (L14974-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14974-L14980)

```diff
-                 function Sn(PP, JP) {
-                   return function(PP) {
-                     if (0 === PP.length) return null;
-                     const JP = [...PP].sort(((PP, JP) => PP - JP)),
-                       RP = Math.floor(JP.length / 2);
-                     return JP.length % 2 === 1 ? JP[RP] : (JP[RP - 1] + JP[RP]) / 2
-                   }(PP.filter((PP => PP !== JP && PP.group === JP.group && !PP.isBranch && PP.fromPlayers >= TZ)).map((PP => PP.share)))
+                 function iv(ee, Qe) {
+                   return function(ee) {
+                     if (0 === ee.length) return null;
+                     const Qe = [...ee].sort(((ee, Qe) => ee - Qe)),
+                       je = Math.floor(Qe.length / 2);
+                     return Qe.length % 2 === 1 ? Qe[je] : (Qe[je - 1] + Qe[je]) / 2
+                   }(ee.filter((ee => ee !== Qe && ee.group === Qe.group && !ee.isBranch && ee.fromPlayers >= zc)).map((ee => ee.share)))
```

#### 1239. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14983-L14984` → after: `L14983-L14984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14983-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14983-L14984) · [Before (L14983-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14983-L14984)

```diff
-                 function Gn(PP) {
-                   return PP.toLocaleString("en-US", {
+                 function Av(ee) {
+                   return ee.toLocaleString("en-US", {
```

#### 1240. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14989-L14990` → after: `L14989-L14990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14989-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14989-L14990) · [Before (L14989-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14989-L14990)

```diff
-                 function wn(PP, JP) {
-                   return 1 === PP ? JP("last 1 minute or more") : `${JP("last")} ${PP} ${JP("minutes or more")}`
+                 function wv(ee, Qe) {
+                   return 1 === ee ? Qe("last 1 minute or more") : `${Qe("last")} ${ee} ${Qe("minutes or more")}`
```

#### 1241. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14993` → after: `L14993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14993) · [Before (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14993)

```diff
-                 function In(PP) {
+                 function fv(ee) {
```

#### 1242. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L14995-L14996` → after: `L14995-L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R14995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L14995-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L14995-L14996) · [Before (L14995-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L14995-L14996)

```diff
-                     stat: PP.statKey,
-                     selection: PP.selection
+                     stat: ee.statKey,
+                     selection: ee.selection
```

#### 1243. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15000` → after: `L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15000) · [Before (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15000)

```diff
-                 function gn(PP, JP) {
+                 function Nv(ee, Qe) {
```

#### 1244. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15002-L15007` → after: `L15002-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15002-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15002-L15007) · [Before (L15002-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15002-L15007)

```diff
-                     measure: RP,
-                     now: AP,
-                     wait: fP
-                   } = PP, sP = "players" === fP.kind || 7 === fP.days ? JP("in a week") : `${JP("in")} ${fP.days} ${JP("days")}`;
-                   let SP;
-                   switch (RP.kind) {
+                     measure: je,
+                     now: le,
+                     wait: Me
+                   } = ee, ae = "players" === Me.kind || 7 === Me.days ? Qe("in a week") : `${Qe("in")} ${Me.days} ${Qe("days")}`;
+                   let Re;
+                   switch (je.kind) {
```

#### 1245. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15009` → after: `L15009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15009) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15009)

```diff
-                       SP = [`${JP("if more than")} ${AP} ${JP("in 100")} ${JP("sessions")} ${wn(RP.minutes,JP)}`];
+                       Re = [`${Qe("if more than")} ${le} ${Qe("in 100")} ${Qe("sessions")} ${wv(je.minutes,Qe)}`];
```

#### 1246. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15012-L15016` → after: `L15012-L15016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15012-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15012-L15016) · [Before (L15012-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15012-L15016)

```diff
-                       SP = [`${JP("if more players at")} `, {
-                         code: RP.from
-                       }, ` ${JP("reach")} `, {
-                         code: RP.to
-                       }, RP.isOrLater ? ` ${JP("or a later one")}` : "", ` ${JP("than now")} (${AP} ${JP("in 100")})`];
+                       Re = [`${Qe("if more players at")} `, {
+                         code: je.from
+                       }, ` ${Qe("reach")} `, {
+                         code: je.to
+                       }, je.isOrLater ? ` ${Qe("or a later one")}` : "", ` ${Qe("than now")} (${le} ${Qe("in 100")})`];
```

#### 1247. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15019` → after: `L15019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15019) · [Before (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15019)

```diff
-                       SP = [`${JP("if more players at")} ${RP.from} ${JP("reach")} ${RP.to} ${JP("than now")} (${AP} ${JP("in 100")})`];
+                       Re = [`${Qe("if more players at")} ${je.from} ${Qe("reach")} ${je.to} ${Qe("than now")} (${le} ${Qe("in 100")})`];
```

#### 1248. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15022` → after: `L15022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15022) · [Before (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15022)

```diff
-                       SP = [JP("if most days have more plays than now")];
+                       Re = [Qe("if most days have more plays than now")];
```

#### 1249. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15025` → after: `L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15025) · [Before (L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15025)

```diff
-                       SP = [`${JP("if sessions last longer than now")} (${Gn(AP)} ${JP("minutes")})`];
+                       Re = [`${Qe("if sessions last longer than now")} (${Av(le)} ${Qe("minutes")})`];
```

#### 1250. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15028` → after: `L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15028) · [Before (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15028)

```diff
-                       SP = [JP("if players come back more often than now")]
+                       Re = [Qe("if players come back more often than now")]
```

#### 1251. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15030` → after: `L15030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15030) · [Before (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15030)

```diff
-                   return [`${JP("Check")} `, In(PP), ` ${sP}: `, ...SP, `, ${JP("it helped")}.`]
+                   return [`${Qe("Check")} `, fv(ee), ` ${ae}: `, ...Re, `, ${Qe("it helped")}.`]
```

#### 1252. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15032` → after: `L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15032) · [Before (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15032)

```diff
-                 const jn = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, vn = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, yn = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
+                 const Pv = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, mv = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, pv = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
```

#### 1253. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15034-L15035` → after: `L15034-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15034-L15035) · [Before (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15034-L15035)

```diff
-                 function zn(PP) {
-                   return jn.test(PP) || vn.test(PP) && !yn.test(PP)
+                 function cv(ee) {
+                   return Pv.test(ee) || mv.test(ee) && !pv.test(ee)
```

#### 1254. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15038-L15049` → after: `L15038-L15049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15038-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15038-L15049) · [Before (L15038-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15038-L15049)

```diff
-                 function pn(PP) {
-                   let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-                   const RP = PP.steps.filter((PP => zn(PP.text))),
-                     AP = new Set(JP ? RP.slice(1) : RP);
-                   if (0 === AP.size) return PP;
-                   const fP = PP => !AP.has(PP),
-                     sP = PP.blocks.flatMap((PP => {
-                       if ("list" !== PP.kind) return [PP];
-                       const JP = PP.items.filter(fP);
-                       return 0 === JP.length ? [] : [{
-                         ...PP,
-                         items: JP
+                 function vv(ee) {
+                   let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+                   const je = ee.steps.filter((ee => cv(ee.text))),
+                     le = new Set(Qe ? je.slice(1) : je);
+                   if (0 === le.size) return ee;
+                   const Me = ee => !le.has(ee),
+                     ae = ee.blocks.flatMap((ee => {
+                       if ("list" !== ee.kind) return [ee];
+                       const Qe = ee.items.filter(Me);
+                       return 0 === Qe.length ? [] : [{
+                         ...ee,
+                         items: Qe
```

#### 1255. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15053-L15055` → after: `L15053-L15055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15053-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15053-L15055) · [Before (L15053-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15053-L15055)

```diff
-                     ...PP,
-                     blocks: sP,
-                     steps: PP.steps.filter(fP)
+                     ...ee,
+                     blocks: ae,
+                     steps: ee.steps.filter(Me)
```

#### 1256. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15058` → after: `L15058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15058) · [Before (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15058)

```diff
-                 const xn = Xg, Ln = 10, Hn = 3, Zn = 8, nn = /tutorial|onboarding/i, Dn = /event|flow|heatmap|order players/i, Tn = .15, hn = .1, an = 3, Yn = .25, Wn = .1, mn = 2, On = 3, rn = .7, Xn = 5;
+                 const Sv = UK, hv = 10, Gv = 3, Fv = 8, gv = /tutorial|onboarding/i, tv = /event|flow|heatmap|order players/i, Bv = .15, zv = .1, Lv = 3, Tv = .25, Uv = .1, qv = 2, Jv = 3, Wv = .7, Cv = 5;
```

#### 1257. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15060-L15061` → after: `L15060-L15061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15060-L15061) · [Before (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15060-L15061)

```diff
-                 function Nn(PP, JP) {
-                   return "" === JP ? PP : /^-?\d+$/.test(JP) ? `${PP} ${JP}` : /\d/.test(JP) ? JP : `${PP}: ${JP}`
+                 function yv(ee, Qe) {
+                   return "" === Qe ? ee : /^-?\d+$/.test(Qe) ? `${ee} ${Qe}` : /\d/.test(Qe) ? Qe : `${ee}: ${Qe}`
```

#### 1258. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15064-L15067` → after: `L15064-L15067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15064-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15064-L15067) · [Before (L15064-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15064-L15067)

```diff
-                 function cn(PP) {
-                   const JP = Pg(PP),
-                     RP = JP.lastIndexOf(": ");
-                   return -1 === RP ? JP : Nn(JP.slice(0, RP), JP.slice(RP + 2))
+                 function Iv(ee) {
+                   const Qe = eK(ee),
+                     je = Qe.lastIndexOf(": ");
+                   return -1 === je ? Qe : yv(Qe.slice(0, je), Qe.slice(je + 2))
```

#### 1259. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15070-L15079` → after: `L15070-L15079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15070-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15070-L15079) · [Before (L15070-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15070-L15079)

```diff
-                 function Fn(PP, JP, RP) {
-                   var AP, fP;
-                   const sP = gz(JP.flow, JP.progressions, null, null, RP),
-                     SP = null !== (AP = null === (fP = PP.stats) || void 0 === fP ? void 0 : fP.rankingWindow.uniquePlayers) && void 0 !== AP ? AP : 0;
-                   if ("flowStep" === (null === sP || void 0 === sP ? void 0 : sP.kind)) {
-                     const PP = JP.flow,
-                       RP = Math.max(0, ...PP.steps.map((PP => PP.fromPlayers))),
-                       AP = PP.steps.filter((PP => {
-                         var JP, AP;
-                         return PP.isChain && PP.fromPlayers >= (null !== (JP = null === (AP = PP.start) || void 0 === AP ? void 0 : AP.players) && void 0 !== JP ? JP : RP) * hn
+                 function Hv(ee, Qe, je) {
+                   var le, Me;
+                   const ae = ff(Qe.flow, Qe.progressions, null, null, je),
+                     Re = null !== (le = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== le ? le : 0;
+                   if ("flowStep" === (null === ae || void 0 === ae ? void 0 : ae.kind)) {
+                     const ee = Qe.flow,
+                       je = Math.max(0, ...ee.steps.map((ee => ee.fromPlayers))),
+                       le = ee.steps.filter((ee => {
+                         var Qe, le;
+                         return ee.isChain && ee.fromPlayers >= (null !== (Qe = null === (le = ee.start) || void 0 === le ? void 0 : le.players) && void 0 !== Qe ? Qe : je) * zv
```

#### 1260. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15081` → after: `L15081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15081) · [Before (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15081)

```diff
-                       fP = (PP, JP) => {
+                       Me = (ee, Qe) => {
```

#### 1261. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15083-L15087` → after: `L15083-L15087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15083-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15083-L15087) · [Before (L15083-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15083-L15087)

```diff
-                           from: cn(PP.from),
-                           to: cn(PP.to),
-                           isOrLater: PP.isOrLater,
-                           fromPlayers: PP.fromPlayers,
-                           lost: PP.lost,
+                           from: Iv(ee.from),
+                           to: Iv(ee.to),
+                           isOrLater: ee.isOrLater,
+                           fromPlayers: ee.fromPlayers,
+                           lost: ee.lost,
```

#### 1262. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15091-L15093` → after: `L15091-L15093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15091-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15091-L15093) · [Before (L15091-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15091-L15093)

```diff
-                           share: PP.share,
-                           players: (RP = PP.fromPlayers, SP > 0 ? Math.min(RP, SP) : RP),
-                           later: JP
+                           share: ee.share,
+                           players: (je = ee.fromPlayers, Re > 0 ? Math.min(je, Re) : je),
+                           later: Qe
```

#### 1263. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15095` → after: `L15095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15095) · [Before (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15095)

```diff
-                         var RP
+                         var je
```

#### 1264. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15097-L15104` → after: `L15097-L15104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15097-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15097-L15104) · [Before (L15097-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15097-L15104)

```diff
-                       GP = [sP.step, sP.mostLost, PP.lowestShare].filter((PP => null !== PP && AP.includes(PP)));
-                     return [...new Set(GP)].map((JP => {
-                       const RP = function(PP, JP) {
-                           const RP = new Set([JP]),
-                             AP = [JP];
-                           for (; AP.length > 0;) {
-                             const JP = AP.shift();
-                             for (const fP of PP) fP.from !== JP || RP.has(fP.to) || (RP.add(fP.to), AP.push(fP.to))
+                       ne = [ae.step, ae.mostLost, ee.lowestShare].filter((ee => null !== ee && le.includes(ee)));
+                     return [...new Set(ne)].map((Qe => {
+                       const je = function(ee, Qe) {
+                           const je = new Set([Qe]),
+                             le = [Qe];
+                           for (; le.length > 0;) {
+                             const Qe = le.shift();
+                             for (const Me of ee) Me.from !== Qe || je.has(Me.to) || (je.add(Me.to), le.push(Me.to))
```

#### 1265. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15106-L15109` → after: `L15106-L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15106-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15106-L15109) · [Before (L15106-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15106-L15109)

```diff
-                           return RP
-                         }(PP.steps, JP.to),
-                         sP = AP.filter((PP => PP !== JP && RP.has(PP.from)));
-                       return fP(JP, sP.map((PP => fP(PP, []))))
+                           return je
+                         }(ee.steps, Qe.to),
+                         ae = le.filter((ee => ee !== Qe && je.has(ee.from)));
+                       return Me(Qe, ae.map((ee => Me(ee, []))))
```

#### 1266. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15112` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15112) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15112)

```diff
-                   if ("progressStep" === (null === sP || void 0 === sP ? void 0 : sP.kind)) {
+                   if ("progressStep" === (null === ae || void 0 === ae ? void 0 : ae.kind)) {
```

#### 1267. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15114-L15120` → after: `L15114-L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15114-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15114-L15120) · [Before (L15114-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15114-L15120)

```diff
-                       progression: PP
-                     } = sP, JP = PP.values[0].players, RP = PP.steps.filter((PP => PP.from.players >= JP * hn)), AP = (RP, AP) => ({
-                       from: Nn(PP.eventType, RP.from.value),
-                       to: Nn(PP.eventType, RP.to.value),
-                       isOrLater: RP.reached > RP.to.players,
-                       fromPlayers: RP.from.players,
-                       lost: RP.lost,
+                       progression: ee
+                     } = ae, Qe = ee.values[0].players, je = ee.steps.filter((ee => ee.from.players >= Qe * zv)), le = (je, le) => ({
+                       from: yv(ee.eventType, je.from.value),
+                       to: yv(ee.eventType, je.to.value),
+                       isOrLater: je.reached > je.to.players,
+                       fromPlayers: je.from.players,
+                       lost: je.lost,
```

#### 1268. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15124-L15125` → after: `L15124-L15125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15124-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15124-L15125) · [Before (L15124-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15124-L15125)

```diff
-                         gameCategory: PP.gameCategory,
-                         eventType: PP.eventType,
+                         gameCategory: ee.gameCategory,
+                         eventType: ee.eventType,
```

#### 1269. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15128-L15132` → after: `L15128-L15132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15128-L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15128-L15132) · [Before (L15128-L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15128-L15132)

```diff
-                       share: RP.share,
-                       players: RP.from.players * Math.min(1, JP > 0 && SP > 0 ? SP / JP : 1),
-                       later: AP
-                     }), fP = [sP.step, sP.mostLost, PP.lowestShare].filter((PP => null !== PP && RP.includes(PP)));
-                     return [...new Set(fP)].map((PP => AP(PP, RP.slice(RP.indexOf(PP) + 1).map((PP => AP(PP, []))))))
+                       share: je.share,
+                       players: je.from.players * Math.min(1, Qe > 0 && Re > 0 ? Re / Qe : 1),
+                       later: le
+                     }), Me = [ae.step, ae.mostLost, ee.lowestShare].filter((ee => null !== ee && je.includes(ee)));
+                     return [...new Set(Me)].map((ee => le(ee, je.slice(je.indexOf(ee) + 1).map((ee => le(ee, []))))))
```

#### 1270. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15137-L15154` → after: `L15137-L15154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15137-L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15137-L15154) · [Before (L15137-L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15137-L15154)

```diff
-                 function kn(PP, JP) {
-                   const RP = Pg(PP);
-                   return RP.startsWith(`${JP}: `) ? RP.slice(JP.length + 2) : null
-                 }
- 
-                 function qn(PP, JP) {
-                   var RP, AP;
-                   const fP = function(PP) {
-                     var JP, RP, AP, fP;
-                     const sP = null !== (JP = null === (RP = PP.playerTotals) || void 0 === RP ? void 0 : RP.playerTotals) && void 0 !== JP ? JP : {},
-                       SP = null !== (AP = null === (fP = PP.flow) || void 0 === fP ? void 0 : fP.edges) && void 0 !== AP ? AP : [];
-                     let GP = null;
-                     return Rg(sP, ((JP, RP, AP) => {
-                       var fP;
-                       const sP = null === (fP = PP.worldCode) || void 0 === fP ? void 0 : fP.events.find((PP => PP.isLiteralType && PP.eventType === RP));
-                       if (!nn.test(RP) || void 0 === sP || null !== sP.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+                 function sv(ee, Qe) {
+                   const je = eK(ee);
+                   return je.startsWith(`${Qe}: `) ? je.slice(Qe.length + 2) : null
+                 }
+ 
+                 function bv(ee, Qe) {
+                   var je, le;
+                   const Me = function(ee) {
+                     var Qe, je, le, Me;
+                     const ae = null !== (Qe = null === (je = ee.playerTotals) || void 0 === je ? void 0 : je.playerTotals) && void 0 !== Qe ? Qe : {},
+                       Re = null !== (le = null === (Me = ee.flow) || void 0 === Me ? void 0 : Me.edges) && void 0 !== le ? le : [];
+                     let ne = null;
+                     return jK(ae, ((Qe, je, le) => {
+                       var Me;
+                       const ae = null === (Me = ee.worldCode) || void 0 === Me ? void 0 : Me.events.find((ee => ee.isLiteralType && ee.eventType === je));
+                       if (!gv.test(je) || void 0 === ae || null !== ae.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1271. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15156-L15157` → after: `L15156-L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15156-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15156-L15157) · [Before (L15156-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15156-L15157)

```diff
-                             value: JP,
-                             players: RP
+                             value: Qe,
+                             players: je
```

#### 1272. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15159-L15160` → after: `L15159-L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15159-L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15159-L15160) · [Before (L15159-L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15159-L15160)

```diff
-                         })).sort(((PP, JP) => JP.players - PP.players)),
-                         wP = new Map(lP.map(((PP, JP) => {
+                         })).sort(((ee, Qe) => Qe.players - ee.players)),
+                         re = new Map(Ye.map(((ee, Qe) => {
```

#### 1273. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15162-L15164` → after: `L15162-L15164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15162-L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15162-L15164) · [Before (L15162-L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15162-L15164)

```diff
-                             value: RP
-                           } = PP;
-                           return [RP, JP]
+                             value: je
+                           } = ee;
+                           return [je, Qe]
```

#### 1274. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15166` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15166) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15166)

```diff
-                         IP = lP.every((PP => {
+                         oe = Ye.every((ee => {
```

#### 1275. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15168-L15170` → after: `L15168-L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15168-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15168-L15170) · [Before (L15168-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15168-L15170)

```diff
-                             value: JP
-                           } = PP;
-                           return sP.values.includes(JP)
+                             value: Qe
+                           } = ee;
+                           return ae.values.includes(Qe)
```

#### 1276. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15172` → after: `L15172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15172) · [Before (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15172)

```diff
-                         gP = lP.slice(1).every(((PP, JP) => {
+                         Ke = Ye.slice(1).every(((ee, Qe) => {
```

#### 1277. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15174-L15176` → after: `L15174-L15176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15174-L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15174-L15176) · [Before (L15174-L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15174-L15176)

```diff
-                             players: RP
-                           } = PP;
-                           return RP < lP[JP].players
+                             players: je
+                           } = ee;
+                           return je < Ye[Qe].players
```

#### 1278. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15178-L15182` → after: `L15178-L15182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15178-L15182) · [Before (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15178-L15182)

```diff
-                         jP = SP.some((PP => {
-                           var JP, AP;
-                           const fP = wP.get(null !== (JP = kn(PP.from, RP)) && void 0 !== JP ? JP : ""),
-                             sP = wP.get(null !== (AP = kn(PP.to, RP)) && void 0 !== AP ? AP : "");
-                           return void 0 !== fP && void 0 !== sP && fP > sP
+                         ie = Re.some((ee => {
+                           var Qe, le;
+                           const Me = re.get(null !== (Qe = sv(ee.from, je)) && void 0 !== Qe ? Qe : ""),
+                             ae = re.get(null !== (le = sv(ee.to, je)) && void 0 !== le ? le : "");
+                           return void 0 !== Me && void 0 !== ae && Me > ae
```

#### 1279. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15184-L15188` → after: `L15184-L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15184-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15184-L15188) · [Before (L15184-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15184-L15188)

```diff
-                         vP = null === GP || lP[0].players > GP.values[0].players;
-                       lP.length >= Hn && IP && gP && !jP && vP && (GP = {
-                         gameCategory: JP,
-                         eventType: RP,
-                         values: lP
+                         Ae = null === ne || Ye[0].players > ne.values[0].players;
+                       Ye.length >= Gv && oe && Ke && !ie && Ae && (ne = {
+                         gameCategory: Qe,
+                         eventType: je,
+                         values: Ye
```

#### 1280. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15190-L15193` → after: `L15190-L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15190-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15190-L15193) · [Before (L15190-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15190-L15193)

```diff
-                     })), GP
-                   }(PP);
-                   if (null === fP) return [];
-                   const sP = null !== (RP = null === (AP = PP.stats) || void 0 === AP ? void 0 : AP.rankingWindow.uniquePlayers) && void 0 !== RP ? RP : 0,
+                     })), ne
+                   }(ee);
+                   if (null === Me) return [];
+                   const ae = null !== (je = null === (le = ee.stats) || void 0 === le ? void 0 : le.rankingWindow.uniquePlayers) && void 0 !== je ? je : 0,
```

#### 1281. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15195-L15201` → after: `L15195-L15201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15195-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15195-L15201) · [Before (L15195-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15195-L15201)

```diff
-                       values: SP,
-                       eventType: GP
-                     } = fP,
-                     lP = SP[0].players,
-                     wP = {
-                       gameCategory: fP.gameCategory,
-                       eventType: GP,
+                       values: Re,
+                       eventType: ne
+                     } = Me,
+                     Ye = Re[0].players,
+                     re = {
+                       gameCategory: Me.gameCategory,
+                       eventType: ne,
```

#### 1282. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15204-L15209` → after: `L15204-L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15204-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15204-L15209) · [Before (L15204-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15204-L15209)

```diff
-                     IP = SP.slice(1).flatMap(((PP, RP) => {
-                       const AP = SP[RP];
-                       return AP.players >= JP && AP.players >= lP * hn ? [{
-                         from: AP,
-                         to: PP,
-                         lost: AP.players - PP.players
+                     oe = Re.slice(1).flatMap(((ee, je) => {
+                       const le = Re[je];
+                       return le.players >= Qe && le.players >= Ye * zv ? [{
+                         from: le,
+                         to: ee,
+                         lost: le.players - ee.players
```

#### 1283. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15212-L15214` → after: `L15212-L15214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15212-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15212-L15214) · [Before (L15212-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15212-L15214)

```diff
-                     gP = (PP, JP) => ({
-                       from: PP.from.value,
-                       to: PP.to.value,
+                     Ke = (ee, Qe) => ({
+                       from: ee.from.value,
+                       to: ee.to.value,
```

#### 1284. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15216-L15217` → after: `L15216-L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15216-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15216-L15217) · [Before (L15216-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15216-L15217)

```diff
-                       fromPlayers: PP.from.players,
-                       lost: PP.lost,
+                       fromPlayers: ee.from.players,
+                       lost: ee.lost,
```

#### 1285. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15220-L15224` → after: `L15220-L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15220-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15220-L15224) · [Before (L15220-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15220-L15224)

```diff
-                       selection: wP,
-                       group: GP,
-                       share: PP.to.players / PP.from.players,
-                       players: PP.from.players * Math.min(1, lP > 0 && sP > 0 ? sP / lP : 1),
-                       later: JP
+                       selection: re,
+                       group: ne,
+                       share: ee.to.players / ee.from.players,
+                       players: ee.from.players * Math.min(1, Ye > 0 && ae > 0 ? ae / Ye : 1),
+                       later: Qe
```

#### 1286. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15226-L15231` → after: `L15226-L15231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15226-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15226-L15231) · [Before (L15226-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15226-L15231)

```diff
-                     jP = [...IP].sort(((PP, JP) => JP.lost - PP.lost))[0],
-                     vP = [...IP].sort(((PP, JP) => PP.to.players / PP.from.players - JP.to.players / JP.from.players))[0];
-                   return [...new Set([jP, vP])].flatMap((PP => {
-                     if (void 0 === PP) return [];
-                     const JP = IP.slice(IP.indexOf(PP) + 1).map((PP => gP(PP, [])));
-                     return [gP(PP, JP)]
+                     ie = [...oe].sort(((ee, Qe) => Qe.lost - ee.lost))[0],
+                     Ae = [...oe].sort(((ee, Qe) => ee.to.players / ee.from.players - Qe.to.players / Qe.from.players))[0];
+                   return [...new Set([ie, Ae])].flatMap((ee => {
+                     if (void 0 === ee) return [];
+                     const Qe = oe.slice(oe.indexOf(ee) + 1).map((ee => Ke(ee, [])));
+                     return [Ke(ee, Qe)]
```

#### 1287. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15235` → after: `L15235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15235) · [Before (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15235)

```diff
-                 function en(PP, JP) {
+                 function dv(ee, Qe) {
```

#### 1288. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15237-L15243` → after: `L15237-L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15237-L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15237-L15243) · [Before (L15237-L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15237-L15243)

```diff
-                     share: RP,
-                     players: AP,
-                     later: fP,
-                     ...sP
-                   } = PP, SP = 1 - RP - Tn;
-                   return SP > 0 && AP >= JP && sP.fromPlayers >= JP ? {
-                     ...sP,
+                     share: je,
+                     players: le,
+                     later: Me,
+                     ...ae
+                   } = ee, Re = 1 - je - Bv;
+                   return Re > 0 && le >= Qe && ae.fromPlayers >= Qe ? {
+                     ...ae,
```

#### 1289. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15245` → after: `L15245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15245) · [Before (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15245)

```diff
-                     score: SP * AP
+                     score: Re * le
```

#### 1290. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15249-L15254` → after: `L15249-L15254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15249-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15249-L15254) · [Before (L15249-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15249-L15254)

```diff
-                 function dn(PP, JP, RP, AP, fP, sP) {
-                   if (RP.length < Hn || RP[0].players < AP) return null;
-                   const SP = RP.slice(1).flatMap(((PP, JP) => {
-                     const sP = RP[JP],
-                       SP = fP > 0 ? Math.min(sP.players, fP) : sP.players;
-                     return sP.players >= AP ? [(1 - Math.min(1, PP.players / sP.players) - Tn) * SP] : []
+                 function kv(ee, Qe, je, le, Me, ae) {
+                   if (je.length < Gv || je[0].players < le) return null;
+                   const Re = je.slice(1).flatMap(((ee, Qe) => {
+                     const ae = je[Qe],
+                       Re = Me > 0 ? Math.min(ae.players, Me) : ae.players;
+                     return ae.players >= le ? [(1 - Math.min(1, ee.players / ae.players) - Bv) * Re] : []
```

#### 1291. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15258-L15275` → after: `L15258-L15275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15258-L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15258-L15275) · [Before (L15258-L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15258-L15275)

```diff
-                     eventType: PP,
-                     order: JP,
-                     values: RP.slice(0, Zn),
-                     hasMore: RP.length > Zn,
-                     selection: sP,
-                     score: Math.max(0, ...SP)
-                   }
-                 }
- 
-                 function Kn(PP, JP, RP) {
-                   var AP, fP, sP, SP;
-                   const GP = null !== (AP = null === (fP = PP.stats) || void 0 === fP ? void 0 : fP.rankingWindow.uniquePlayers) && void 0 !== AP ? AP : 0,
-                     lP = null !== (sP = null === (SP = JP.dropoff) || void 0 === SP ? void 0 : SP.mostAboveMedian) && void 0 !== sP ? sP : null;
-                   if (null === lP || GP < RP) return null;
-                   const wP = uy(lP);
-                   if (null === wP.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+                     eventType: ee,
+                     order: Qe,
+                     values: je.slice(0, Fv),
+                     hasMore: je.length > Fv,
+                     selection: ae,
+                     score: Math.max(0, ...Re)
+                   }
+                 }
+ 
+                 function Ov(ee, Qe, je) {
+                   var le, Me, ae, Re;
+                   const ne = null !== (le = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== le ? le : 0,
+                     Ye = null !== (ae = null === (Re = Qe.dropoff) || void 0 === Re ? void 0 : Re.mostAboveMedian) && void 0 !== ae ? ae : null;
+                   if (null === Ye || ne < je) return null;
+                   const re = jf(Ye);
+                   if (null === re.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1292. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15277-L15280` → after: `L15277-L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15277-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15277-L15280) · [Before (L15277-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15277-L15280)

```diff
-                     minute: wP.minute,
-                     ended: wP.endedPercent,
-                     typicalEnded: wP.medianEndedPercent,
-                     score: IP / 100 * GP
+                     minute: re.minute,
+                     ended: re.endedPercent,
+                     typicalEnded: re.medianEndedPercent,
+                     score: oe / 100 * ne
```

#### 1293. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15284-L15285` → after: `L15284-L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15284-L15285) · [Before (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15284-L15285)

```diff
-                 function Bn(PP, JP) {
-                   const RP = 1 === PP.events.filter((PP => PP.eventType === JP.eventType)).length;
+                 function Xv(ee, Qe) {
+                   const je = 1 === ee.events.filter((ee => ee.eventType === Qe.eventType)).length;
```

#### 1294. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15287-L15289` → after: `L15287-L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15287-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15287-L15289) · [Before (L15287-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15287-L15289)

```diff
-                     gameCategory: PP.gameCategoryId,
-                     eventType: JP.eventType,
-                     eventValue: RP ? null : JP.eventValue
+                     gameCategory: ee.gameCategoryId,
+                     eventType: Qe.eventType,
+                     eventValue: je ? null : Qe.eventValue
```

#### 1295. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15293-L15297` → after: `L15293-L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15293-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15293-L15297) · [Before (L15293-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15293-L15297)

```diff
-                 function Qn(PP, JP) {
-                   var RP, AP;
-                   const fP = null !== (RP = null === (AP = PP.stats) || void 0 === AP ? void 0 : AP.rankingWindow.uniquePlayers) && void 0 !== RP ? RP : 0,
-                     sP = [...PP.heatmaps].sort(((PP, JP) => JP.players.totalCount - PP.players.totalCount))[0];
-                   if (void 0 === sP || fP < JP) return null;
+                 function xv(ee, Qe) {
+                   var je, le;
+                   const Me = null !== (je = null === (le = ee.stats) || void 0 === le ? void 0 : le.rankingWindow.uniquePlayers) && void 0 !== je ? je : 0,
+                     ae = [...ee.heatmaps].sort(((ee, Qe) => Qe.players.totalCount - ee.players.totalCount))[0];
+                   if (void 0 === ae || Me < Qe) return null;
```

#### 1296. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15299-L15306` → after: `L15299-L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15299-L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15299-L15306) · [Before (L15299-L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15299-L15306)

```diff
-                     areas: SP,
-                     total: GP
-                   } = Lp(sP.players), lP = SP[0];
-                   if (void 0 === lP || GP <= 0 || lP.count / GP < Yn) return null;
-                   const wP = PP => ({
-                       x: PP.x,
-                       z: PP.z,
-                       y: PP.busiestY
+                     areas: Re,
+                     total: ne
+                   } = hN(ae.players), Ye = Re[0];
+                   if (void 0 === Ye || ne <= 0 || Ye.count / ne < Tv) return null;
+                   const re = ee => ({
+                       x: ee.x,
+                       z: ee.z,
+                       y: ee.busiestY
```

#### 1297. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15308` → after: `L15308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15308) · [Before (L15308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15308)

```diff
-                     IP = lP.count / GP;
+                     oe = Ye.count / ne;
```

#### 1298. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15311-L15316` → after: `L15311-L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15311-L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15311-L15316) · [Before (L15311-L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15311-L15316)

```diff
-                     category: sP.gameCategoryId,
-                     square: wP(lP),
-                     share: IP,
-                     next: SP.slice(1, 1 + mn).filter((PP => PP.count / GP >= Wn)).map((PP => ({
-                       square: wP(PP),
-                       share: PP.count / GP
+                     category: ae.gameCategoryId,
+                     square: re(Ye),
+                     share: oe,
+                     next: Re.slice(1, 1 + qv).filter((ee => ee.count / ne >= Uv)).map((ee => ({
+                       square: re(ee),
+                       share: ee.count / ne
```

#### 1299. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15319)

```diff
-                       gameCategory: sP.gameCategoryId,
+                       gameCategory: ae.gameCategoryId,
```

#### 1300. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15323-L15338` → after: `L15323-L15338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15323-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15323-L15338) · [Before (L15323-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15323-L15338)

```diff
-                     score: (IP - Yn) * fP
-                   }
-                 }
-                 const Cn = /^(?:checkpoint|wave|island|zone|level)s?$/, Mn = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-                 function Un(PP, JP) {
-                   var RP, AP, fP, sP;
-                   if (! function(PP) {
-                       var JP, RP, AP, fP;
-                       const sP = PP.worldCode;
-                       return [...(null !== (JP = null === sP || void 0 === sP ? void 0 : sP.functions) && void 0 !== JP ? JP : []).map((PP => PP.name)), ...(null !== (RP = null === sP || void 0 === sP ? void 0 : sP.constants) && void 0 !== RP ? RP : []).map((PP => PP.name)), ...( … [truncated]
-                     }(PP)) return null;
-                   const SP = PP.heatmaps.some((PP => PP.players.totalCount > 0 || PP.events.some((PP => PP.heatmap.totalCount > 0)))),
-                     GP = PP.missing.some((PP => Dn.test(PP)));
-                   if ((null !== (RP = null === (AP = PP.flow) || void 0 === AP ? void 0 : AP.edges.length) && void 0 !== RP ? RP : 0) > 0 || JP.progressions.length > 0 || SP || GP) return null;
-                   const lP = Object.values(null !== (fP = null === (sP = PP.playerTotals) || void 0 === sP ? void 0 : sP.playerTotals) && void 0 !== fP ? fP : {}).flatMap((PP => Object.keys(PP)));
+                     score: (oe - Tv) * Me
+                   }
+                 }
+                 const Ev = /^(?:checkpoint|wave|island|zone|level)s?$/, Vv = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+                 function uv(ee, Qe) {
+                   var je, le, Me, ae;
+                   if (! function(ee) {
+                       var Qe, je, le, Me;
+                       const ae = ee.worldCode;
+                       return [...(null !== (Qe = null === ae || void 0 === ae ? void 0 : ae.functions) && void 0 !== Qe ? Qe : []).map((ee => ee.name)), ...(null !== (je = null === ae || void 0 === ae ? void 0 : ae.constants) && void 0 !== je ? je : []).map((ee => ee.name)), ...( … [truncated]
+                     }(ee)) return null;
+                   const Re = ee.heatmaps.some((ee => ee.players.totalCount > 0 || ee.events.some((ee => ee.heatmap.totalCount > 0)))),
+                     ne = ee.missing.some((ee => tv.test(ee)));
+                   if ((null !== (je = null === (le = ee.flow) || void 0 === le ? void 0 : le.edges.length) && void 0 !== je ? je : 0) > 0 || Qe.progressions.length > 0 || Re || ne) return null;
+                   const Ye = Object.values(null !== (Me = null === (ae = ee.playerTotals) || void 0 === ae ? void 0 : ae.playerTotals) && void 0 !== Me ? Me : {}).flatMap((ee => Object.keys(ee)));
```

#### 1301. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15341` → after: `L15341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15341) · [Before (L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15341)

```diff
-                     line: Xy(PP.worldCode, lP),
+                     line: Ww(ee.worldCode, Ye),
```

#### 1302. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15346-L15359` → after: `L15346-L15359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15346-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15346-L15359) · [Before (L15346-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15346-L15359)

```diff
-                 function tn(PP) {
-                   var JP, RP, AP, fP;
-                   const sP = Gp(PP),
-                     SP = null !== (JP = null === (RP = PP.stats) || void 0 === RP ? void 0 : RP.rankingWindow.uniquePlayers) && void 0 !== JP ? JP : 0,
-                     GP = SP >= Ln && SP < xn,
-                     lP = GP ? Ln : xn,
-                     wP = function(PP, JP) {
-                       return PP.flatMap((PP => {
-                         const RP = en(PP, JP);
-                         if (null === RP) return [];
-                         const AP = PP.later.map((PP => en(PP, JP))).filter((PP => null !== PP && PP.lost >= RP.lost * rn)).sort(((PP, JP) => JP.lost - PP.lost))[0];
-                         return [void 0 === AP ? RP : {
-                           ...RP,
-                           next: AP
+                 function Zv(ee) {
+                   var Qe, je, le, Me;
+                   const ae = iN(ee),
+                     Re = null !== (Qe = null === (je = ee.stats) || void 0 === je ? void 0 : je.rankingWindow.uniquePlayers) && void 0 !== Qe ? Qe : 0,
+                     ne = Re >= hv && Re < Sv,
+                     Ye = ne ? hv : Sv,
+                     re = function(ee, Qe) {
+                       return ee.flatMap((ee => {
+                         const je = dv(ee, Qe);
+                         if (null === je) return [];
+                         const le = ee.later.map((ee => dv(ee, Qe))).filter((ee => null !== ee && ee.lost >= je.lost * Wv)).sort(((ee, Qe) => Qe.lost - ee.lost))[0];
+                         return [void 0 === le ? je : {
+                           ...je,
+                           next: le
```

#### 1303. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15361-L15366` → after: `L15361-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15361-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15361-L15366) · [Before (L15361-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15361-L15366)

```diff
-                       })).sort(((PP, JP) => JP.score - PP.score)).slice(0, On)
-                     }([...Fn(PP, sP, lP), ...qn(PP, lP)], lP),
-                     IP = null !== (AP = GP ? function(PP, JP, RP) {
-                       var AP, fP;
-                       const sP = Ey(null !== (AP = null === (fP = PP.playerTotals) || void 0 === fP ? void 0 : fP.playerTotals) && void 0 !== AP ? AP : {}, JP)[0];
-                       if (void 0 === sP) return null;
+                       })).sort(((ee, Qe) => Qe.score - ee.score)).slice(0, Jv)
+                     }([...Hv(ee, ae, Ye), ...bv(ee, Ye)], Ye),
+                     oe = null !== (le = ne ? function(ee, Qe, je) {
+                       var le, Me;
+                       const ae = Qf(null !== (le = null === (Me = ee.playerTotals) || void 0 === Me ? void 0 : Me.playerTotals) && void 0 !== le ? le : {}, Qe)[0];
+                       if (void 0 === ae) return null;
```

#### 1304. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15368-L15369` → after: `L15368-L15369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15368-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15368-L15369) · [Before (L15368-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15368-L15369)

```diff
-                         eventType: SP
-                       } = sP, GP = sP.values.map((PP => {
+                         eventType: Re
+                       } = ae, ne = ae.values.map((ee => {
```

#### 1305. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15371-L15373` → after: `L15371-L15373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15371-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15371-L15373) · [Before (L15371-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15371-L15373)

```diff
-                           value: JP,
-                           players: RP
-                         } = PP;
+                           value: Qe,
+                           players: je
+                         } = ee;
```

#### 1306. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15375-L15376` → after: `L15375-L15376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15375-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15375-L15376) · [Before (L15375-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15375-L15376)

```diff
-                           name: Nn(SP, JP),
-                           players: RP
+                           name: yv(Re, Qe),
+                           players: je
```

#### 1307. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15378-L15380` → after: `L15378-L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15378-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15378-L15380) · [Before (L15378-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15378-L15380)

```diff
-                       })), lP = {
-                         gameCategory: sP.gameCategory,
-                         eventType: SP,
+                       })), Ye = {
+                         gameCategory: ae.gameCategory,
+                         eventType: Re,
```

#### 1308. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15382-L15384` → after: `L15382-L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15382-L15384) · [Before (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15382-L15384)

```diff
-                       }, wP = dn(SP, "number", GP, JP, RP, lP), IP = sP.steps.filter((PP => PP.from.players >= Xn && 1 - PP.share > Tn)).sort(((PP, JP) => PP.share - JP.share || JP.lost - PP.lost))[0];
-                       return "ladder" !== (null === wP || void 0 === wP ? void 0 : wP.kind) || void 0 === IP ? wP : {
-                         ...wP,
+                       }, re = kv(Re, "number", ne, Qe, je, Ye), oe = ae.steps.filter((ee => ee.from.players >= Cv && 1 - ee.share > Bv)).sort(((ee, Qe) => ee.share - Qe.share || Qe.lost - ee.lost))[0];
+                       return "ladder" !== (null === re || void 0 === re ? void 0 : re.kind) || void 0 === oe ? re : {
+                         ...re,
```

#### 1309. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15386-L15390` → after: `L15386-L15390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15386-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15386-L15390) · [Before (L15386-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15386-L15390)

```diff
-                           from: Nn(SP, IP.from.value),
-                           to: Nn(SP, IP.to.value),
-                           fromPlayers: IP.from.players,
-                           reached: IP.reached,
-                           isOrLater: IP.reached > IP.to.players
+                           from: yv(Re, oe.from.value),
+                           to: yv(Re, oe.to.value),
+                           fromPlayers: oe.from.players,
+                           reached: oe.reached,
+                           isOrLater: oe.reached > oe.to.players
```

#### 1310. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15393-L15399` → after: `L15393-L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15393-L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15393-L15399) · [Before (L15393-L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15393-L15399)

```diff
-                     }(PP, lP, SP) : null) && void 0 !== AP ? AP : 0 === wP.length ? function(PP, JP, RP) {
-                       var AP, fP;
-                       let sP = null;
-                       return Rg(null !== (AP = null === (fP = PP.playerTotals) || void 0 === fP ? void 0 : fP.playerTotals) && void 0 !== AP ? AP : {}, ((PP, AP, fP) => {
-                         if (!nn.test(AP)) return;
-                         const SP = dn(AP, "players", Object.entries(fP).map((PP => {
-                           let [JP, RP] = PP;
+                     }(ee, Ye, Re) : null) && void 0 !== le ? le : 0 === re.length ? function(ee, Qe, je) {
+                       var le, Me;
+                       let ae = null;
+                       return jK(null !== (le = null === (Me = ee.playerTotals) || void 0 === Me ? void 0 : Me.playerTotals) && void 0 !== le ? le : {}, ((ee, le, Me) => {
+                         if (!gv.test(le)) return;
+                         const Re = kv(le, "players", Object.entries(Me).map((ee => {
+                           let [Qe, je] = ee;
```

#### 1311. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15401-L15402` → after: `L15401-L15402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15401-L15402) · [Before (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15401-L15402)

```diff
-                             name: JP,
-                             players: RP
+                             name: Qe,
+                             players: je
```

#### 1312. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15404-L15406` → after: `L15404-L15406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15404-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15404-L15406) · [Before (L15404-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15404-L15406)

```diff
-                         })).sort(((PP, JP) => JP.players - PP.players)), JP, RP, {
-                           gameCategory: PP,
-                           eventType: AP,
+                         })).sort(((ee, Qe) => Qe.players - ee.players)), Qe, je, {
+                           gameCategory: ee,
+                           eventType: le,
```

#### 1313. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15409-L15421` → after: `L15409-L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15409-L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15409-L15421) · [Before (L15409-L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15409-L15421)

```diff
-                         "ladder" === (null === SP || void 0 === SP ? void 0 : SP.kind) && (null === sP || SP.values[0].players > sP.values[0].players) && (sP = SP)
-                       })), sP
-                     }(PP, lP, SP) : null,
-                     gP = null === IP ? wP : [IP],
-                     jP = Kn(PP, sP, lP),
-                     vP = null !== (fP = function(PP, JP) {
-                       var RP, AP;
-                       const fP = null !== (RP = null === (AP = PP.stats) || void 0 === AP ? void 0 : AP.rankingWindow.uniquePlayers) && void 0 !== RP ? RP : 0;
-                       if (fP < JP) return null;
-                       let sP = null;
-                       for (const SP of PP.heatmaps)
-                         for (const RP of SP.events) {
-                           if (!zv(RP.eventType) || null !== BI(RP.eventType, RP.eventValue, PP.worldCode)) continue;
+                         "ladder" === (null === Re || void 0 === Re ? void 0 : Re.kind) && (null === ae || Re.values[0].players > ae.values[0].players) && (ae = Re)
+                       })), ae
+                     }(ee, Ye, Re) : null,
+                     Ke = null === oe ? re : [oe],
+                     ie = Ov(ee, ae, Ye),
+                     Ae = null !== (Me = function(ee, Qe) {
+                       var je, le;
+                       const Me = null !== (je = null === (le = ee.stats) || void 0 === le ? void 0 : le.rankingWindow.uniquePlayers) && void 0 !== je ? je : 0;
+                       if (Me < Qe) return null;
+                       let ae = null;
+                       for (const Re of ee.heatmaps)
+                         for (const je of Re.events) {
+                           if (!PA(je.eventType) || null !== bo(je.eventType, je.eventValue, ee.worldCode)) continue;
```

#### 1314. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15423-L15426` → after: `L15423-L15426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15423-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15423-L15426) · [Before (L15423-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15423-L15426)

```diff
-                             areas: AP,
-                             total: fP
-                           } = Lp(RP.heatmap), GP = AP[0];
-                           void 0 === GP || fP < JP || GP.count / fP < Yn || null !== sP && GP.count <= sP.count || (sP = {
+                             areas: le,
+                             total: Me
+                           } = hN(je.heatmap), ne = le[0];
+                           void 0 === ne || Me < Qe || ne.count / Me < Tv || null !== ae && ne.count <= ae.count || (ae = {
```

#### 1315. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15428)

```diff
-                             category: SP.gameCategoryId,
+                             category: Re.gameCategoryId,
```

#### 1316. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15430-L15432` → after: `L15430-L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15430-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15430-L15432) · [Before (L15430-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15430-L15432)

```diff
-                               x: GP.x,
-                               z: GP.z,
-                               y: GP.busiestY
+                               x: ne.x,
+                               z: ne.z,
+                               y: ne.busiestY
```

#### 1317. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15434-L15437` → after: `L15434-L15437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15434-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15434-L15437) · [Before (L15434-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15434-L15437)

```diff
-                             count: GP.count,
-                             total: fP,
-                             death: "" === RP.eventValue ? null : `${RP.eventType}: ${RP.eventValue}`,
-                             selection: Bn(SP, RP)
+                             count: ne.count,
+                             total: Me,
+                             death: "" === je.eventValue ? null : `${je.eventType}: ${je.eventValue}`,
+                             selection: Xv(Re, je)
```

#### 1318. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15440-L15442` → after: `L15440-L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15440-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15440-L15442) · [Before (L15440-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15440-L15442)

```diff
-                       return null === sP ? null : {
-                         ...sP,
-                         score: (sP.count / sP.total - Yn) * fP
+                       return null === ae ? null : {
+                         ...ae,
+                         score: (ae.count / ae.total - Tv) * Me
```

#### 1319. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15444-L15455` → after: `L15444-L15455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15444-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15444-L15455) · [Before (L15444-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15444-L15455)

```diff
-                     }(PP, lP)) && void 0 !== fP ? fP : Qn(PP, lP),
-                     yP = null !== jP && (0 === gP.length || jP.score > gP[0].score) ? [jP, ...gP] : gP,
-                     zP = (null === vP ? yP : [...yP, vP]).map((PP => GP ? {
-                       ...PP,
-                       fewPlayers: SP
-                     } : PP)),
-                     pP = Un(PP, sP);
-                   return null === pP ? zP : [...zP, pP]
-                 }
- 
-                 function bn(PP) {
-                   return ` ${PP.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const Vn=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function En(PP,JP){const RP=bn(JP);switch(PP.kind){case"step":{const JP=function(PP){var JP,RP;return nu … [truncated]
+                     }(ee, Ye)) && void 0 !== Me ? Me : xv(ee, Ye),
+                     we = null !== ie && (0 === Ke.length || ie.score > Ke[0].score) ? [ie, ...Ke] : Ke,
+                     fe = (null === Ae ? we : [...we, Ae]).map((ee => ne ? {
+                       ...ee,
+                       fewPlayers: Re
+                     } : ee)),
+                     Ne = uv(ee, ae);
+                   return null === Ne ? fe : [...fe, Ne]
+                 }
+ 
+                 function Dv(ee) {
+                   return ` ${ee.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const eS=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function QS(ee,Qe){const je=Dv(Qe);switch(ee.kind){case"step":{const Qe=function(ee){var Qe,je;return nu … [truncated]
```

#### 1320. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15457) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15457)

```diff
-                     JP[1]
+                     Qe[1]
```

#### 1321. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15460)

```diff
-                     JP[2]
+                     Qe[2]
```

#### 1322. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15462` → after: `L15462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15462) · [Before (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15462)

```diff
-                   `]}(PP).some((PP=>function(PP,JP){const RP=bn(JP).trim();return""!==RP&&PP.includes(`
+                   `]}(ee).some((ee=>function(ee,Qe){const je=Dv(Qe).trim();return""!==je&&ee.includes(`
```

#### 1323. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15464` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15464) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15464)

```diff
-                     RP
+                     je
```

#### 1324. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15466` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15466) · [Before (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15466)

```diff
-                   `)}(RP,PP)));return AP(PP.to)||AP(PP.from)&&null!==JP&&RP.includes(`
+                   `)}(je,ee)));return le(ee.to)||le(ee.from)&&null!==Qe&&je.includes(`
```

#### 1325. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15468` → after: `L15468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15468) · [Before (L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15468)

```diff
-                     JP
+                     Qe
```

#### 1326. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15470` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15470) · [Before (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15470)

```diff
-                   `)}case"deaths":case"place":{const{square:RP}=PP;return function(PP){return[...PP.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((PP=>({x:Number(PP[1]),z:Number(PP[2])})))}(JP).some((PP=>function(PP,JP){return PP.x>=JP.x&&PP.x<JP.x+yp& … [truncated]
+                   `)}case"deaths":case"place":{const{square:je}=ee;return function(ee){return[...ee.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ee=>({x:Number(ee[1]),z:Number(ee[2])})))}(Qe).some((ee=>function(ee,Qe){return ee.x>=Qe.x&&ee.x<Qe.x+pN& … [truncated]
```

#### 1327. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15472) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15472)

```diff
-                     AP
+                     le
```

#### 1328. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15476)

```diff
-                     AP
+                     le
```

#### 1329. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15480` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15480) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15480)

```diff
-                     AP
+                     le
```

#### 1330. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15484` → after: `L15484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15484) · [Before (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15484)

```diff
-                     AP
+                     le
```

#### 1331. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15488` → after: `L15488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15488) · [Before (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15488)

```diff
-                     PP
+                     ee
```

#### 1332. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15490` → after: `L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15490) · [Before (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15490)

```diff
-                   `)))}}}function un(PP,JP,RP){if("young"===RP){var AP;const RP=[PP.reduce(((PP,JP)=>"unseen"!==JP.kind&&(null===PP||JP.score>PP.score)?JP:PP),null),null!==(AP=PP.find((PP=>"unseen"===PP.kind)))&&void 0!==AP?AP:null].find((PP=>null!==PP&&!En(PP,JP)));return void 0 … [truncated]
+                   `)))}}}function jS(ee,Qe,je){if("young"===je){var le;const je=[ee.reduce(((ee,Qe)=>"unseen"!==Qe.kind&&(null===ee||Qe.score>ee.score)?Qe:ee),null),null!==(le=ee.find((ee=>"unseen"===ee.kind)))&&void 0!==le?le:null].find((ee=>null!==ee&&!QS(ee,Qe)));return void 0 … [truncated]
```

#### 1333. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15492` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15492) · [Before (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15492)

```diff
-                     PP
+                     ee
```

#### 1334. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15495` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15495) · [Before (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15495)

```diff
-                     AP[2]
+                     le[2]
```

#### 1335. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15499)

```diff
-                     PP
+                     ee
```

#### 1336. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15502)

```diff
-                     JP
+                     Qe
```

#### 1337. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15506` → after: `L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15506) · [Before (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15506)

```diff
-                     PP.x
+                     ee.x
```

#### 1338. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15509` → after: `L15509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15509) · [Before (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15509)

```diff
-                     PP.x + RP
+                     ee.x + je
```

#### 1339. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15511` → after: `L15511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15511) · [Before (L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15511)

```diff
-                     PP.z
+                     ee.z
```

#### 1340. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15514` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15514) · [Before (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15514)

```diff
-                     PP.z + RP
+                     ee.z + je
```

#### 1341. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15517)

```diff
-                     JP ? ` (height y ${PP.y})` : ""
+                     Qe ? ` (height y ${ee.y})` : ""
```

#### 1342. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15521` → after: `L15521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15521) · [Before (L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15521)

```diff
-                     PP.x + JP
+                     ee.x + Qe
```

#### 1343. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15523` → after: `L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15523) · [Before (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15523)

```diff
-                     PP.z + JP
+                     ee.z + Qe
```

#### 1344. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15527)

```diff
-                     JP("deaths")
+                     Qe("deaths")
```

#### 1345. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15529` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15529) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15529)

```diff
-                   `];const RP=PP.indexOf(": "),AP=-1===RP?null:function(PP){const JP=PP.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((PP=>""!==PP));return JP.length>0&&JP.length<=3&&JP.every((PP=>/^[A-Za-z]+$/.test(PP)&&!/^[a-z]{3,}ed$/i.test(PP)&&!fD.test(PP.toLowe … [truncated]
+                   `];const je=ee.indexOf(": "),le=-1===je?null:function(ee){const Qe=ee.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ee=>""!==ee));return Qe.length>0&&Qe.length<=3&&Qe.every((ee=>/^[A-Za-z]+$/.test(ee)&&!/^[a-z]{3,}ed$/i.test(ee)&&!nS.test(ee.toLowe … [truncated]
```

#### 1346. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15531` → after: `L15531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15531) · [Before (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15531)

```diff
-                     JP("deaths logged as")
+                     Qe("deaths logged as")
```

#### 1347. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15535` → after: `L15535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15535) · [Before (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15535)

```diff
-                     AP
+                     le
```

#### 1348. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15538` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15538) · [Before (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15538)

```diff
-                     JP("deaths")
+                     Qe("deaths")
```

#### 1349. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15542` → after: `L15542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15542) · [Before (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15542)

```diff
-                     PP.to
+                     ee.to
```

#### 1350. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15545) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15545)

```diff
-                     RP("or later")
+                     je("or later")
```

#### 1351. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15549` → after: `L15549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15549) · [Before (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15549)

```diff
-                     JS(PP.group)
+                     ua(ee.group)
```

#### 1352. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15551` → after: `L15551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15551) · [Before (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15551)

```diff
-                     PP.from
+                     ee.from
```

#### 1353. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15554` → after: `L15554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15554) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15554)

```diff
-                     PP.to
+                     ee.to
```

#### 1354. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15558` → after: `L15558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15558) · [Before (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15558)

```diff
-                     RS(PP.lost)
+                     Za(ee.lost)
```

#### 1355. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15561)

```diff
-                     RP("of the")
+                     je("of the")
```

#### 1356. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15564)

```diff
-                     RS(PP.fromPlayers)
+                     Za(ee.fromPlayers)
```

#### 1357. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15567)

```diff
-                     RP("players who reached")
+                     je("players who reached")
```

#### 1358. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15570) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15570)

```diff
-                     PP.from
+                     ee.from
```

#### 1359. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15573` → after: `L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15573) · [Before (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15573)

```diff
-                     RP("didn't reach")
+                     je("didn't reach")
```

#### 1360. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15576` → after: `L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15576) · [Before (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15576)

```diff
-                     fP
+                     Me
```

#### 1361. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15578) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15578)

```diff
-                     lP
+                     Ye
```

#### 1362. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15581` → after: `L15581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15581) · [Before (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15581)

```diff
-                     sP
+                     ae
```

#### 1363. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15584` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15584) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15584)

```diff
-                     RP("in 100 players who get to")
+                     je("in 100 players who get to")
```

#### 1364. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15587` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15587) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15587)

```diff
-                     PP.from
+                     ee.from
```

#### 1365. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15590` → after: `L15590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15590) · [Before (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15590)

```diff
-                     RP("don't get to")
+                     je("don't get to")
```

#### 1366. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15593` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15593) · [Before (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15593)

```diff
-                     fP
+                     Me
```

#### 1367. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15597` → after: `L15597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15597) · [Before (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15597)

```diff
-                     sP
+                     ae
```

#### 1368. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15600` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15600) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15600)

```diff
-                     RP("of every 100 players who reach")
+                     je("of every 100 players who reach")
```

#### 1369. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15603` → after: `L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15603) · [Before (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15603)

```diff
-                     PP.from
+                     ee.from
```

#### 1370. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15605` → after: `L15605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15605) · [Before (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15605)

```diff
-                     RS(PP.fromPlayers)
+                     Za(ee.fromPlayers)
```

#### 1371. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15607` → after: `L15607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15607) · [Before (L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15607)

```diff
-                     RP("don't reach")
+                     je("don't reach")
```

#### 1372. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15610` → after: `L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15610) · [Before (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15610)

```diff
-                     fP
+                     Me
```

#### 1373. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15612) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15612)

```diff
-                     RS(PP.fromPlayers - PP.lost)
+                     Za(ee.fromPlayers - ee.lost)
```

#### 1374. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15614` → after: `L15614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15614) · [Before (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15614)

```diff
-                     lP
+                     Ye
```

#### 1375. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15618` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15618) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15618)

```diff
-                     sP
+                     ae
```

#### 1376. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15621` → after: `L15621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15621) · [Before (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15621)

```diff
-                     RP("of every 100 players who reach")
+                     je("of every 100 players who reach")
```

#### 1377. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15624` → after: `L15624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15624) · [Before (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15624)

```diff
-                     PP.from
+                     ee.from
```

#### 1378. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15627` → after: `L15627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15627) · [Before (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15627)

```diff
-                     RP("don't reach")
+                     je("don't reach")
```

#### 1379. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15630)

```diff
-                     fP
+                     Me
```

#### 1380. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15632` → after: `L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15632) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15632)

```diff
-                       RS(PP.lost)
+                       Za(ee.lost)
```

#### 1381. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15635` → after: `L15635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15635) · [Before (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15635)

```diff
-                       RP("of")
+                       je("of")
```

#### 1382. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15638` → after: `L15638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15638) · [Before (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15638)

```diff
-                       RS(PP.fromPlayers)
+                       Za(ee.fromPlayers)
```

#### 1383. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15640` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15640) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15640)

```diff
-                       lP
+                       Ye
```

#### 1384. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15643)

```diff
-                     RP("in")
+                     je("in")
```

#### 1385. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15646` → after: `L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15646) · [Before (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15646)

```diff
-                     PP.category
+                     ee.category
```

#### 1386. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15650` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15650) · [Before (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15650)

```diff
-                     RS(PP.count)
+                     Za(ee.count)
```

#### 1387. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15653` → after: `L15653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15653) · [Before (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15653)

```diff
-                     RP("of")
+                     je("of")
```

#### 1388. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15656` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15656) · [Before (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15656)

```diff
-                     RS(PP.total)
+                     Za(ee.total)
```

#### 1389. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15658` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15658) · [Before (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15658)

```diff
-                   `:null,SP=PD(PP.count,PP.total),GP=sD(PP.death,RP);return JP?{label:2*PP.count>PP.total?RP("Most deaths"):RP("Many deaths"),parts:[null!==sP&&void 0!==sP?sP:`
+                   `:null,Re=lS(ee.count,ee.total),ne=YS(ee.death,je);return Qe?{label:2*ee.count>ee.total?je("Most deaths"):je("Many deaths"),parts:[null!==ae&&void 0!==ae?ae:`
```

#### 1390. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15660` → after: `L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15660) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15660)

```diff
-                     SP
+                     Re
```

#### 1391. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15663) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15663)

```diff
-                     RP("in 100")
+                     je("in 100")
```

#### 1392. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15667` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15667) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15667)

```diff
-                     RP("happen near")
+                     je("happen near")
```

#### 1393. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15670` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15670) · [Before (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15670)

```diff
-                     AD(PP.square)
+                     RS(ee.square)
```

#### 1394. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15673` → after: `L15673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15673) · [Before (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15673)

```diff
-                     fP
+                     Me
```

#### 1395. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15677` → after: `L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15677) · [Before (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15677)

```diff
-                     RP("Death hotspot")
+                     je("Death hotspot")
```

#### 1396. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15680` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15680) · [Before (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15680)

```diff
-                     fP
+                     Me
```

#### 1397. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15682) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15682)

```diff
-                   `,parts:[null!==sP&&void 0!==sP?sP:`
+                   `,parts:[null!==ae&&void 0!==ae?ae:`
```

#### 1398. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15684)

```diff
-                     SP
+                     Re
```

#### 1399. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15687) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15687)

```diff
-                     RP("of every 100")
+                     je("of every 100")
```

#### 1400. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15691)

```diff
-                     fP
+                     Me
```

#### 1401. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15694` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15694) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15694)

```diff
-                     RP("in the past week happened at")
+                     je("in the past week happened at")
```

#### 1402. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15697)

```diff
-                     RD(PP.square)
+                     aS(ee.square)
```

#### 1403. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15701` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15701) · [Before (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15701)

```diff
-                     RP("in")
+                     je("in")
```

#### 1404. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15704) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15704)

```diff
-                     PP.category
+                     ee.category
```

#### 1405. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15708` → after: `L15708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15708) · [Before (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15708)

```diff
-                     RP("near")
+                     je("near")
```

#### 1406. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15711` → after: `L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15711) · [Before (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15711)

```diff
-                     AD(PP.square)
+                     RS(ee.square)
```

#### 1407. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15714` → after: `L15714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15714) · [Before (L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15714)

```diff
-                     AP
+                     le
```

#### 1408. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15716` → after: `L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15716) · [Before (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15716)

```diff
-                     fP
+                     Me
```

#### 1409. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15719` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15719) · [Before (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15719)

```diff
-                     RP("in 100 minutes of play")
+                     je("in 100 minutes of play")
```

#### 1410. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15723` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15723) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15723)

```diff
-                     RD(JP, !1)
+                     aS(Qe, !1)
```

#### 1411. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15725) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15725)

```diff
-                       PD(AP, 1)
+                       lS(le, 1)
```

#### 1412. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15728) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15728)

```diff
-                       RP("of 100")
+                       je("of 100")
```

#### 1413. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15731` → after: `L15731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15731) · [Before (L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15731)

```diff
-                     RP("Busiest place")
+                     je("Busiest place")
```

#### 1414. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15734` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15734) · [Before (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15734)

```diff
-                     AP
+                     le
```

#### 1415. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15738` → after: `L15738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15738) · [Before (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15738)

```diff
-                     RD(PP.square)
+                     aS(ee.square)
```

#### 1416. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15740)

```diff
-                     RP("with")
+                     je("with")
```

#### 1417. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15743)

```diff
-                     fP
+                     Me
```

#### 1418. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15746` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15746) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15746)

```diff
-                     RP("of every 100 minutes played")
+                     je("of every 100 minutes played")
```

#### 1419. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15749` → after: `L15749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15749) · [Before (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15749)

```diff
-                     0 === sP.length ? "" : `; ${RP("next busiest")}: ${sP.join(", ")}`
+                     0 === ae.length ? "" : `; ${je("next busiest")}: ${ae.join(", ")}`
```

#### 1420. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15753` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15753) · [Before (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15753)

```diff
-                     AP
+                     le
```

#### 1421. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15755)

```diff
-                     RS(fP)
+                     Za(Me)
```

#### 1422. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15758` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15758) · [Before (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15758)

```diff
-                     0 === JP ? ` ${RP("players")}` : ""
+                     0 === Qe ? ` ${je("players")}` : ""
```

#### 1423. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15762)

```diff
-                     RP("Players per")
+                     je("Players per")
```

#### 1424. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15765` → after: `L15765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15765) · [Before (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15765)

```diff
-                     PP.eventType
+                     ee.eventType
```

#### 1425. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15768` → after: `L15768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15768) · [Before (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15768)

```diff
-                     RP("event")
+                     je("event")
```

#### 1426. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15772)

```diff
-                     RP("Players at each")
+                     je("Players at each")
```

#### 1427. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15775` → after: `L15775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15775) · [Before (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15775)

```diff
-                     PP.eventType
+                     ee.eventType
```

#### 1428. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15778` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15778) · [Before (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15778)

```diff
-                     JD(sP.from, sP.to)
+                     MS(ae.from, ae.to)
```

#### 1429. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15781` → after: `L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15781) · [Before (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15781)

```diff
-                     sP.isOrLater ? ` ${RP("or later")}` : ""
+                     ae.isOrLater ? ` ${je("or later")}` : ""
```

#### 1430. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15784` → after: `L15784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15784) · [Before (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15784)

```diff
-                     RP("loses the most")
+                     je("loses the most")
```

#### 1431. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15786) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15786)

```diff
-                     RS(sP.fromPlayers)
+                     Za(ae.fromPlayers)
```

#### 1432. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15789` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15789) · [Before (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15789)

```diff
-                     RS(sP.reached)
+                     Za(ae.reached)
```

#### 1433. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15792` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15792) · [Before (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15792)

```diff
-                     RP("players")
+                     je("players")
```

#### 1434. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15796` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15796) · [Before (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15796)

```diff
-                     fP
+                     Me
```

#### 1435. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15798` → after: `L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15798) · [Before (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15798)

```diff
-                     JP.join(", ")
+                     Qe.join(", ")
```

#### 1436. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15801` → after: `L15801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15801) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15801)

```diff
-                     PP.hasMore ? ", \u2026" : ""
+                     ee.hasMore ? ", \u2026" : ""
```

#### 1437. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15804` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15804) · [Before (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15804)

```diff
-                     SP
+                     Re
```

#### 1438. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15808` → after: `L15808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15808) · [Before (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15808)

```diff
-                     fP
+                     Me
```

#### 1439. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15811` → after: `L15811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15811) · [Before (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15811)

```diff
-                     RP("This line, first inside")
+                     je("This line, first inside")
```

#### 1440. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15814` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15814) · [Before (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15814)

```diff
-                     RP("would log it")
+                     je("would log it")
```

#### 1441. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15817)

```diff
-                     RP("between minute")
+                     je("between minute")
```

#### 1442. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15820)

```diff
-                     PP.minute - 1
+                     ee.minute - 1
```

#### 1443. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15823` → after: `L15823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15823) · [Before (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15823)

```diff
-                     RP("and")
+                     je("and")
```

#### 1444. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15826) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15826)

```diff
-                     PP.minute
+                     ee.minute
```

#### 1445. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15830` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15830) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15830)

```diff
-                     RP("Minute")
+                     je("Minute")
```

#### 1446. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15833` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15833) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15833)

```diff
-                     PP.minute
+                     ee.minute
```

#### 1447. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15837` → after: `L15837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15837) · [Before (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15837)

```diff
-                     PP.ended
+                     ee.ended
```

#### 1448. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15840` → after: `L15840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15840) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15840)

```diff
-                     RP("in 100 plays end")
+                     je("in 100 plays end")
```

#### 1449. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15843` → after: `L15843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15843) · [Before (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15843)

```diff
-                     AP
+                     le
```

#### 1450. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15845` → after: `L15845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15845) · [Before (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15845)

```diff
-                     RP("most games")
+                     je("most games")
```

#### 1451. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15847` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15847) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15847)

```diff
-                     PP.typicalEnded
+                     ee.typicalEnded
```

#### 1452. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15850` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15850) · [Before (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15850)

```diff
-                     PP.ended
+                     ee.ended
```

#### 1453. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15853` → after: `L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15853) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15853)

```diff
-                     RP("of every 100 sessions end")
+                     je("of every 100 sessions end")
```

#### 1454. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15856` → after: `L15856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15856) · [Before (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15856)

```diff
-                     AP
+                     le
```

#### 1455. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15859` → after: `L15859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15859) · [Before (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15859)

```diff
-                     RP("in a typical Bloxd game")
+                     je("in a typical Bloxd game")
```

#### 1456. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15861` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15861) · [Before (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15861)

```diff
-                     PP.typicalEnded
+                     ee.typicalEnded
```

#### 1457. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15864` → after: `L15864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15864) · [Before (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15864)

```diff
-                     RP("do")
+                     je("do")
```

#### 1458. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15868` → after: `L15868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15868) · [Before (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15868)

```diff
-                     RP("Only")
+                     je("Only")
```

#### 1459. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15871` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15871) · [Before (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15871)

```diff
-                     RS(PP.fewPlayers)
+                     Za(ee.fewPlayers)
```

#### 1460. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15874) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15874)

```diff
-                     RP("players this week, so this is a hint.")
+                     je("players this week, so this is a hint.")
```

#### 1461. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15878` → after: `L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15878) · [Before (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15878)

```diff
-                     RP("Only")
+                     je("Only")
```

#### 1462. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15881` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15881) · [Before (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15881)

```diff
-                     RS(PP.fewPlayers)
+                     Za(ee.fewPlayers)
```

#### 1463. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15884` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15884) · [Before (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15884)

```diff
-                     RP("players this week, so this is a hint:")
+                     je("players this week, so this is a hint:")
```

#### 1464. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15888` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15888) · [Before (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15888)

```diff
-                     SP
+                     Re
```

#### 1465. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15891` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15891) · [Before (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15891)

```diff
-                     fP
+                     Me
```

#### 1466. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15893` → after: `L15893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15893) · [Before (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15893)

```diff
-                   `,...sP]:[SP,...AP.parts]}}function lD(PP,JP){var RP,AP;const fP=null!==(RP=null===(AP=PP.stats)||void 0===AP?void 0:AP.rankingWindow.uniquePlayers)&&void 0!==RP?RP:0;return PP.heatmaps.flatMap((RP=>RP.events.flatMap((AP=>{if(!zv(AP.eventType)||null!==BI(AP.even … [truncated]
+                   `,...ae]:[Re,...le.parts]}}function KS(ee,Qe){var je,le;const Me=null!==(je=null===(le=ee.stats)||void 0===le?void 0:le.rankingWindow.uniquePlayers)&&void 0!==je?je:0;return ee.heatmaps.flatMap((je=>je.events.flatMap((le=>{if(!PA(le.eventType)||null!==bo(le.even … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15895` → after: `L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15895) · [Before (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15895)

```diff
-                     AP.eventType
+                     le.eventType
```

#### 1468. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15897` → after: `L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15897) · [Before (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15897)

```diff
-                     AP.eventValue
+                     le.eventValue
```

#### 1469. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15899` → after: `L15899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15899) · [Before (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15899)

```diff
-                   `,selection:Bn(RP,AP),score:(GP.count/SP-Yn)*fP}]}))))}function wD(PP){var JP,RP;if((null!==(JP=null===(RP=PP.stats)||void 0===RP?void 0:RP.rankingWindow.uniquePlayers)&&void 0!==JP?JP:0)<xn)return[];const AP=Kn(PP,Gp(PP),xn),fP=Qn(PP,xn);return[...null===AP?[]: … [truncated]
+                   `,selection:Xv(je,le),score:(ne.count/Re-Tv)*Me}]}))))}function iS(ee){var Qe,je;if((null!==(Qe=null===(je=ee.stats)||void 0===je?void 0:je.rankingWindow.uniquePlayers)&&void 0!==Qe?Qe:0)<Sv)return[];const le=Ov(ee,iN(ee),Sv),Me=xv(ee,Sv);return[...null===le?[]: … [truncated]
```

#### 1470. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15901` → after: `L15901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15901) · [Before (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15901)

```diff
-                     JP[RP - 1]
+                     Qe[je - 1]
```

#### 1471. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15904` → after: `L15904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15904) · [Before (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15904)

```diff
-                     PP
+                     ee
```

#### 1472. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15906` → after: `L15906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15906) · [Before (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15906)

```diff
-                   `])).some((PP=>jD.test(PP)))&&!JP.some((PP=>vD.test(PP)))}(Pg(PP.to))&&PP.players>=gD&&PP.players>=PP.fromPlayers*ID));if(1!==fP.length)return null;const[sP]=fP;return{step:JP.from,fromPlayers:sP.fromPlayers,event:Pg(sP.to),players:sP.players}}function pD(PP){re … [truncated]
+                   `])).some((ee=>fS.test(ee)))&&!Qe.some((ee=>NS.test(ee)))}(eK(ee.to))&&ee.players>=wS&&ee.players>=ee.fromPlayers*AS));if(1!==Me.length)return null;const[ae]=Me;return{step:Qe.from,fromPlayers:ae.fromPlayers,event:eK(ae.to),players:ae.players}}function pS(ee){re … [truncated]
```

#### 1473. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15908-L15909` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15908-L15909) · [Before (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15908-L15909)

```diff
-                     SP.params[fP]
-                   })`;return Wy(sP,SP.callback,SP.params[JP],RP,GP,AP)}}function mD(PP){return JP=>{const RP=Xy(JP,[]);return null!==RP&&PP.test(RP.code)?RP:null}}const OD=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),rD=new … [truncated]
+                     Re.params[Me]
+                   })`;return Tw(ae,Re.callback,Re.params[Qe],je,ne,le)}}function US(ee){return Qe=>{const je=Ww(Qe,[]);return null!==je&&ee.test(je.code)?je:null}}const qS=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),JS=new … [truncated]
```

#### 1474. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15911` → after: `L15911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15911) · [Before (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15911)

```diff
-                     JP("and")
+                     Qe("and")
```

#### 1475. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15915` → after: `L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15915) · [Before (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15915)

```diff
-                     PP
+                     ee
```

#### 1476. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15918` → after: `L15918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15918) · [Before (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15918)

```diff
-                     JP
+                     Qe
```

#### 1477. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15920` → after: `L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15920) · [Before (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15920)

```diff
-                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function RT(PP,JP){return PP.filter((PP=>PP.fromPlayers>=Math.max(UD,JP*tD)&&1-PP.reached/PP.fromPlayers>MD)).sort(((PP,JP)=>PP.reached/PP.fromPlayers-JP.reached/JP.fromPlayers||JP.fromPlayers-JP.reached … [truncated]
+                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function ah(ee,Qe){return ee.filter((ee=>ee.fromPlayers>=Math.max(uS,Qe*ZS)&&1-ee.reached/ee.fromPlayers>VS)).sort(((ee,Qe)=>ee.reached/ee.fromPlayers-Qe.reached/Qe.fromPlayers||Qe.fromPlayers-Qe.reached … [truncated]
```

#### 1478. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15922` → after: `L15922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15922) · [Before (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15922)

```diff
-                     lP.from.split(" / ").slice(0, -1).join(" / ")
+                     Ye.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1479. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15924) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15924)

```diff
-                     PP.type
+                     ee.type
```

#### 1480. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15926` → after: `L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15926) · [Before (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15926)

```diff
-                   `,AP=null!==(SP=sP.get(RP))&&void 0!==SP?SP:{steps:[],firstPlayers:0,lastFrom:lP.from,lastNumber:-1/0};AP.steps.push({from:PT(lP.from),to:PT(lP.to),fromPlayers:lP.fromPlayers,reached:lP.players,isEnd:!1}),AP.firstPlayers=Math.max(AP.firstPlayers,lP.fromPlayers), … [truncated]
+                   `,le=null!==(Re=ae.get(je))&&void 0!==Re?Re:{steps:[],firstPlayers:0,lastFrom:Ye.from,lastNumber:-1/0};le.steps.push({from:lh(Ye.from),to:lh(Ye.to),fromPlayers:Ye.fromPlayers,reached:Ye.players,isEnd:!1}),le.firstPlayers=Math.max(le.firstPlayers,Ye.fromPlayers), … [truncated]
```

#### 1481. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15928` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15928) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15928)

```diff
-                     JP.type
+                     Qe.type
```

#### 1482. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15931` → after: `L15931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15931) · [Before (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15931)

```diff
-                     JP.value
+                     Qe.value
```

#### 1483. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15933-L15934` → after: `L15933-L15934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15933-L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15933-L15934) · [Before (L15933-L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15933-L15934)

```diff
-                   `)})),RP=void 0===PP?lP.steps:[...lP.steps,{from:PT(PP.from),to:PT(PP.to),fromPlayers:PP.fromPlayers,reached:PP.players,isEnd:!0}];RP.length>=CD&&lP.firstPlayers>=JP&&(null===GP||lP.firstPlayers>GP.firstPlayers)&&(GP={steps:RP,firstPlayers:lP.firstPlayers})}retu … [truncated]
-                     JP.toLocaleString("en-US")
+                   `)})),je=void 0===ee?Ye.steps:[...Ye.steps,{from:lh(ee.from),to:lh(ee.to),fromPlayers:ee.fromPlayers,reached:ee.players,isEnd:!0}];je.length>=ES&&Ye.firstPlayers>=Qe&&(null===ne||Ye.firstPlayers>ne.firstPlayers)&&(ne={steps:je,firstPlayers:Ye.firstPlayers})}retu … [truncated]
+                     Qe.toLocaleString("en-US")
```

#### 1484. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15936` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15936) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15936)

```diff
-                     JP
+                     Qe
```

#### 1485. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15939` → after: `L15939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15939) · [Before (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15939)

```diff
-                     RP(PP.fromPlayers)
+                     je(ee.fromPlayers)
```

#### 1486. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15942-L15943` → after: `L15942-L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15942-L15943) · [Before (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15942-L15943)

```diff
-                     RP(PP.reached)
-                   }( ? ![\\d] | [, .]\\ d)`);return(0,Bs.d)(JP,AP,(0,Bs.h)("\\d,.")).length>0}(PP,RP))).slice(0,"young"===AP?0:kp(AP)?ED:VD)}function IT(PP,JP,RP,AP){const fP=kp(RP),sP=JP[0]===PP.steps[0],SP=AP(sP?"Hardest steps":"Next hardest steps"),GP="week"===PP.since?AP("pas … [truncated]
+                     je(ee.reached)
+                   }( ? ![\\d] | [, .]\\ d)`);return(0,Ia.g)(Qe,le,(0,Ia.o)("\\d,.")).length>0}(ee,je))).slice(0,"young"===le?0:dN(le)?Qh:eh)}function Ah(ee,Qe,je,le){const Me=dN(je),ae=Qe[0]===ee.steps[0],Re=le(ae?"Hardest steps":"Next hardest steps"),ne="week"===ee.since?le("pas … [truncated]
```

#### 1487. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15945` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15945) · [Before (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15945)

```diff
-                     SP
+                     Re
```

#### 1488. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15947` → after: `L15947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15947) · [Before (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15947)

```diff
-                     GP
+                     ne
```

#### 1489. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15950` → after: `L15950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15950) · [Before (L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15950)

```diff
-                     AP("get to")
+                     le("get to")
```

#### 1490. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15953` → after: `L15953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15953) · [Before (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15953)

```diff
-                     JP.to
+                     Qe.to
```

#### 1491. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15957` → after: `L15957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15957) · [Before (L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15957)

```diff
-                     PP.isFew ? `${RS(sP)} ${AP("of the")} ${RS(JP.fromPlayers)}` : `${SP=sP,GP=JP.fromPlayers,String(SP>0?Math.max(1,Math.round(SP/GP*100)):0)} ${AP("in 100")}`
+                     ee.isFew ? `${Za(ae)} ${le("of the")} ${Za(Qe.fromPlayers)}` : `${Re=ae,ne=Qe.fromPlayers,String(Re>0?Math.max(1,Math.round(Re/ne*100)):0)} ${le("in 100")}`
```

#### 1492. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15960` → after: `L15960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15960) · [Before (L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15960)

```diff
-                     AP("players who get to")
+                     le("players who get to")
```

#### 1493. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15963` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15963) · [Before (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15963)

```diff
-                     JP.from
+                     Qe.from
```

#### 1494. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15966` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15966) · [Before (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15966)

```diff
-                     AP("don't")
+                     le("don't")
```

#### 1495. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15969) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15969)

```diff
-                     fP
+                     Me
```

#### 1496. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15973` → after: `L15973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15973) · [Before (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15973)

```diff
-                     Math.round(sP / JP.fromPlayers * 100)
+                     Math.round(ae / Qe.fromPlayers * 100)
```

#### 1497. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15976` → after: `L15976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15976) · [Before (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15976)

```diff
-                     RS(JP.fromPlayers)
+                     Za(Qe.fromPlayers)
```

#### 1498. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15979` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15979) · [Before (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15979)

```diff
-                     RS(JP.reached)
+                     Za(Qe.reached)
```

#### 1499. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15982` → after: `L15982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15982) · [Before (L15982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15982)

```diff
-                     AP("players")
+                     le("players")
```

#### 1500. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15984` → after: `L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15984) · [Before (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15984)

```diff
-                       wP
+                       re
```

#### 1501. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15987-L15988` → after: `L15987-L15988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15987-L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15987-L15988) · [Before (L15987-L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15987-L15988)

```diff
-                       AP("get no further")
-                     }) `,lP]}}))}}const gT=10,jT=.25,vT=.9,yT=20,zT=.15,pT=5,xT=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,LT=3,HT=3,ZT=2,nT=5,DT=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
+                       le("get no further")
+                     }) `,Ye]}}))}}const wh=10,fh=.25,Nh=.9,Ph=20,mh=.15,ph=5,ch=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,vh=3,Sh=3,hh=2,Gh=5,Fh=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
```

#### 1502. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15990` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15990) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15990)

```diff
-                     PP.eventType
+                     ee.eventType
```

#### 1503. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15993` → after: `L15993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15993) · [Before (L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15993)

```diff
-                     RP
+                     je
```

#### 1504. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15995` → after: `L15995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15995) · [Before (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15995)

```diff
-                   `))})))return null;const JP=Object.fromEntries(PP.values.map((PP=>{let{value:JP,players:RP}=PP;return[JP,RP]}))),RP=Ey({[PP.gameCategory]:{[PP.eventType]:JP}},pT)[0];if(void 0===RP)return null;const AP=RP.steps.filter((PP=>PP.from.players>=pT&&1-PP.share>zT)).so … [truncated]
+                   `))})))return null;const Qe=Object.fromEntries(ee.values.map((ee=>{let{value:Qe,players:je}=ee;return[Qe,je]}))),je=Qf({[ee.gameCategory]:{[ee.eventType]:Qe}},ph)[0];if(void 0===je)return null;const le=je.steps.filter((ee=>ee.from.players>=ph&&1-ee.share>mh)).so … [truncated]
```

#### 1505. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15997` → after: `L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15997) · [Before (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15997)

```diff
-                     yP
+                     we
```

#### 1506. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L15999` → after: `L15999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R15999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9575580036540094a7ab840b3b3d1fa336bd0aad...build/bloxd.io/pj3onf.6e808522#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/pj3onf.6e808522/bundles/bloxd.io/chunks/js/113.js#L15999) · [Before (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9575580036540094a7ab840b3b3d1fa336bd0aad/bundles/bloxd.io/chunks/js/113.js#L15999)

```diff
-                     zP
+                     fe
```
