# Changed — Bundle Modifications Report (Part 025 / 127)

- **Updated at**: `2026-12-10T00:58 JST`
- **Part**: `25 / 127` (**375** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/113.js` (pj3onf.6e808522 → 8wx45.6e265ffb · continued)

- **File**: `bundles/bloxd.io/chunks/js/113.js` (2793 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787)

#### 1965. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21329` → after: `L21424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21424) · [Before (L21329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21329)

```diff
-                             }, function(ee, Qe) {
+                             }, function(tt, pt) {
```

#### 1966. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21331-L21342` → after: `L21426-L21437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21426-L21437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21426-L21437) · [Before (L21331-L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21331-L21342)

```diff
-                                 allTimeCounts: je,
-                                 weeklyCounts: le
-                               } = Qe.facts.periods;
-                               if (0 === je.size) return [];
-                               const Me = RW(ee),
-                                 ae = fm(ee, new Set).flatMap((ee => {
-                                   const Qe = KW(ee.raw),
-                                     je = ee.index + ee.raw.length;
-                                   return null !== Qe && nW(ee.index, je, Me) ? [{
-                                     ...ee,
-                                     value: Qe,
-                                     end: je
+                                 allTimeCounts: ht,
+                                 weeklyCounts: Lt
+                               } = pt.facts.periods;
+                               if (0 === ht.size) return [];
+                               const Rt = rg(tt),
+                                 At = Iq(tt, new Set).flatMap((tt => {
+                                   const pt = og(tt.raw),
+                                     ht = tt.index + tt.raw.length;
+                                   return null !== pt && fg(tt.index, ht, Rt) ? [{
+                                     ...tt,
+                                     value: pt,
+                                     end: ht
```

#### 1967. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21345-L21353` → after: `L21440-L21448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21440-L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21440-L21448) · [Before (L21345-L21353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21345-L21353)

```diff
-                                 Re = [],
-                                 ne = new Set;
-                               for (const Ye of ae) {
-                                 const [Qe, Me] = xa(ee, Ye.index), re = ee.slice(Qe, Me), oe = Qe + Math.max(0, ...[...ee.slice(Qe, Ye.index).matchAll(/[,;:]\s/g)].map((ee => ee.index + 2))), Ke = /[,;:]\s/.exec(ee.slice(Ye.end, Me)), ie = ee.slice(oe, null === Ke ? Me : Ye.end + … [truncated]
-                                 if (je.has(Ye.value) && !Ae && !we && !/^\s*\(?\s*all[- ]time/i.test(ee.slice(Ye.end)) && (Re.push(mW(ee, Ye.end, "all time")), !ne.has(Qe) && !AW.test(re))) {
-                                   ne.add(Qe);
-                                   for (const je of ae) {
-                                     const ae = je.value >= 100 && !fW.test(ee.slice(je.end));
-                                     je.index >= Qe && je.end <= Me && le.has(je.value) && ae && Re.push(mW(ee, je.end, "this week"))
+                                 bt = [],
+                                 Ut = new Set;
+                               for (const Gt of At) {
+                                 const [pt, Rt] = Lb(tt, Gt.index), et = tt.slice(pt, Rt), kt = pt + Math.max(0, ...[...tt.slice(pt, Gt.index).matchAll(/[,;:]\s/g)].map((tt => tt.index + 2))), mt = /[,;:]\s/.exec(tt.slice(Gt.end, Rt)), Tt = tt.slice(kt, null === mt ? Rt : Gt.end + … [truncated]
+                                 if (ht.has(Gt.value) && !Ot && !rt && !/^\s*\(?\s*all[- ]time/i.test(tt.slice(Gt.end)) && (bt.push(Cg(tt, Gt.end, "all time")), !Ut.has(pt) && !Qg.test(et))) {
+                                   Ut.add(pt);
+                                   for (const ht of At) {
+                                     const At = ht.value >= 100 && !Bg.test(tt.slice(ht.end));
+                                     ht.index >= pt && ht.end <= Rt && Lt.has(ht.value) && At && bt.push(Cg(tt, ht.end, "this week"))
```

#### 1968. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21357-L21358` → after: `L21452-L21453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21452-L21453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21452-L21453) · [Before (L21357-L21358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21357-L21358)

```diff
-                               return Re
-                             }, function(ee, Qe) {
+                               return bt
+                             }, function(tt, pt) {
```

#### 1969. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21360-L21376` → after: `L21455-L21471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21455-L21471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21455-L21471) · [Before (L21360-L21376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21360-L21376)

```diff
-                                 playsPerPlayer: je,
-                                 playsPerPlayerShares: le
-                               } = Qe.facts.periods;
-                               if (0 === je.size) return [];
-                               const Me = RW(ee);
-                               return (0, Ia.g)(ee, /(\d+(?:\.\d+)?)(%?)/g, Ia.t).flatMap((Qe => {
-                                 var ae, Re, ne;
-                                 const Ye = Number(Qe[1]),
-                                   re = Qe.index + Qe[0].length;
-                                 if (!nW(Qe.index, re, Me)) return [];
-                                 const oe = ee.slice(re);
-                                 if ("%" === Qe[2]) {
-                                   const ee = le.has(Ye) ? FW.exec(oe) : null;
-                                   return null === ee ? [] : [{
-                                     start: re,
-                                     end: re + ee[0].length,
- ... (1 more removed lines; see GitHub link above)
+                                 playsPerPlayer: ht,
+                                 playsPerPlayerShares: Lt
+                               } = pt.facts.periods;
+                               if (0 === ht.size) return [];
+                               const Rt = rg(tt);
+                               return (0, zA.g)(tt, /(\d+(?:\.\d+)?)(%?)/g, zA.p).flatMap((pt => {
+                                 var At, bt, Ut;
+                                 const Gt = Number(pt[1]),
+                                   et = pt.index + pt[0].length;
+                                 if (!fg(pt.index, et, Rt)) return [];
+                                 const kt = tt.slice(et);
+                                 if ("%" === pt[2]) {
+                                   const tt = Lt.has(Gt) ? ug.exec(kt) : null;
+                                   return null === tt ? [] : [{
+                                     start: et,
+                                     end: et + tt[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 1970. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21380-L21386` → after: `L21475-L21481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21475-L21481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21475-L21481) · [Before (L21380-L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21380-L21386)

```diff
-                                 const Ke = 10 ** (null !== (ae = null === (Re = Qe[1].split(".")[1]) || void 0 === Re ? void 0 : Re.length) && void 0 !== ae ? ae : 0);
-                                 if (![...je].some((ee => Math.round(ee * Ke) === Math.round(Ye * Ke)))) return [];
-                                 const ie = GW.exec(oe);
-                                 if (null !== ie) return [{
-                                   start: re,
-                                   end: re + ie[0].length,
-                                   text: `${ie[1]}plays`,
+                                 const mt = 10 ** (null !== (At = null === (bt = pt[1].split(".")[1]) || void 0 === bt ? void 0 : bt.length) && void 0 !== At ? At : 0);
+                                 if (![...ht].some((tt => Math.round(tt * mt) === Math.round(Gt * mt)))) return [];
+                                 const Tt = Wg.exec(kt);
+                                 if (null !== Tt) return [{
+                                   start: et,
+                                   end: et + Tt[0].length,
+                                   text: `${Tt[1]}plays`,
```

#### 1971. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21389-L21391` → after: `L21484-L21486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21484-L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21484-L21486) · [Before (L21389-L21391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21389-L21391)

```diff
-                                 const Ae = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(oe) ? hW.exec(ee.slice(0, Qe.index)) : null;
-                                 if (null === Ae) return [];
-                                 const we = SW[Ae[1].toLowerCase().replace(/\s+/g, " ")];
+                                 const Ot = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(kt) ? dg.exec(tt.slice(0, pt.index)) : null;
+                                 if (null === Ot) return [];
+                                 const rt = sg[Ot[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 1972. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21393-L21395` → after: `L21488-L21490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21488-L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21488-L21490) · [Before (L21393-L21395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21393-L21395)

```diff
-                                   start: Qe.index - Ae[0].length,
-                                   end: Qe.index,
-                                   text: `${YW(we,Ae[1])} ${null!==(ne=Ae[2])&&void 0!==ne?ne:""}`,
+                                   start: pt.index - Ot[0].length,
+                                   end: pt.index,
+                                   text: `${Kg(rt,Ot[1])} ${null!==(Ut=Ot[2])&&void 0!==Ut?Ut:""}`,
```

#### 1973. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21401-L21404` → after: `L21496-L21499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21496-L21499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21496-L21499) · [Before (L21401-L21404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21401-L21404)

```diff
-                             function tW(ee, Qe) {
-                               const je = ee.split("\n");
-                               let le = !1;
-                               return je.map(((ee, Me) => FY.test(ee) ? (le = !le && gY(je, Me, je.length), ee) : le ? ee : Qe(ee))).join("\n")
+                             function gg(tt, pt) {
+                               const ht = tt.split("\n");
+                               let Lt = !1;
+                               return ht.map(((tt, Rt) => dG.test(tt) ? (Lt = !Lt && WG(ht, Rt, ht.length), tt) : Lt ? tt : pt(tt))).join("\n")
```

#### 1974. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21407-L21412` → after: `L21502-L21507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21502-L21507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21502-L21507) · [Before (L21407-L21412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21407-L21412)

```diff
-                             function BW(ee, Qe, je) {
-                               const le = [],
-                                 Me = {
-                                   facts: Qe,
-                                   goodStages: je,
-                                   markdown: ee,
+                             function Fg(tt, pt, ht) {
+                               const Lt = [],
+                                 Rt = {
+                                   facts: pt,
+                                   goodStages: ht,
+                                   markdown: tt,
```

#### 1975. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21416-L21427` → after: `L21511-L21522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21511-L21522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21511-L21522) · [Before (L21416-L21427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21416-L21427)

```diff
-                                 ae = tW(ee, (ee => gW.reduce(((ee, Qe) => function(ee, Qe, je) {
-                                   const le = RW(ee);
-                                   let Me = "",
-                                     ae = 0;
-                                   for (const Re of [...Qe].sort(((ee, Qe) => ee.start - Qe.start))) {
-                                     if (Re.start < ae || !nW(Re.start, Re.end, le)) continue;
-                                     const Qe = ee.slice(Re.start, Re.end);
-                                     Qe !== Re.text && (je.push({
-                                       kind: Re.kind,
-                                       from: Qe.trim(),
-                                       to: Re.text.trim()
-                                     }), Me += ee.slice(ae, Re.start) + Re.text, ae = Re.end)
+                                 At = gg(tt, (tt => Pg.reduce(((tt, pt) => function(tt, pt, ht) {
+                                   const Lt = rg(tt);
+                                   let Rt = "",
+                                     At = 0;
+                                   for (const bt of [...pt].sort(((tt, pt) => tt.start - pt.start))) {
+                                     if (bt.start < At || !fg(bt.start, bt.end, Lt)) continue;
+                                     const pt = tt.slice(bt.start, bt.end);
+                                     pt !== bt.text && (ht.push({
+                                       kind: bt.kind,
+                                       from: pt.trim(),
+                                       to: bt.text.trim()
+                                     }), Rt += tt.slice(At, bt.start) + bt.text, At = bt.end)
```

#### 1976. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21429-L21430` → after: `L21524-L21525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21524-L21525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21524-L21525) · [Before (L21429-L21430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21429-L21430)

```diff
-                                   return Me + ee.slice(ae)
-                                 }(ee, Qe(ee, Me), le)), ee)));
+                                   return Rt + tt.slice(At)
+                                 }(tt, pt(tt, Rt), Lt)), tt)));
```

#### 1977. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21432-L21448` → after: `L21527-L21543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21527-L21543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21527-L21543) · [Before (L21432-L21448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21432-L21448)

```diff
-                                 markdown: ae,
-                                 repairs: le
-                               }
-                             }
-                             const zW = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                               LW = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                             function TW(ee, Qe) {
-                               const je = [];
-                               return tW(ee, (ee => {
-                                 const le = ee.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                                 for (const Me of fm(le, Qe)) {
-                                   const ee = le.slice(Me.index + Me.raw.length, Me.index + Me.raw.length + 40),
-                                     Qe = Me.raw.endsWith("%") && !LW.test(ee);
-                                   je.push({
-                                     isChecked: Me.isChecked,
- ... (1 more removed lines; see GitHub link above)
+                                 markdown: At,
+                                 repairs: Lt
+                               }
+                             }
+                             const ng = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                               vg = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                             function Zg(tt, pt) {
+                               const ht = [];
+                               return gg(tt, (tt => {
+                                 const Lt = tt.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                                 for (const Rt of Iq(Lt, pt)) {
+                                   const tt = Lt.slice(Rt.index + Rt.raw.length, Rt.index + Rt.raw.length + 40),
+                                     pt = Rt.raw.endsWith("%") && !vg.test(tt);
+                                   ht.push({
+                                     isChecked: Rt.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 1978. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21451-L21477` → after: `L21546-L21572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21546-L21572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21546-L21572) · [Before (L21451-L21477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21451-L21477)

```diff
-                                 return ee
-                               })), je
-                             }
-                             const UW = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                               qW = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                             function JW(ee) {
-                               const Qe = UW.exec(ee);
-                               if (null === Qe) return null;
-                               const je = ee.slice(Qe[0].length);
-                               return `${Qe[1]}${je.charAt(0).toUpperCase()}${je.slice(1)}`
-                             }
- 
-                             function WW(ee) {
-                               let Qe = 0;
-                               const je = [],
- ... (11 more removed lines; see GitHub link above)
+                                 return tt
+                               })), ht
+                             }
+                             const yg = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                               Ng = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                             function wg(tt) {
+                               const pt = yg.exec(tt);
+                               if (null === pt) return null;
+                               const ht = tt.slice(pt[0].length);
+                               return `${pt[1]}${ht.charAt(0).toUpperCase()}${ht.slice(1)}`
+                             }
+ 
+                             function xg(tt) {
+                               let pt = 0;
+                               const ht = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 1979. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21480-L21486` → after: `L21575-L21581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21575-L21581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21575-L21581) · [Before (L21480-L21486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21480-L21486)

```diff
-                                     }(ee.markdown),
-                                     Me = [];
-                                   for (let ae = 0; ae < le.length; ae++) {
-                                     const Re = le[ae],
-                                       ne = Re.isCode ? null : JW(Re.text);
-                                     if (null === ne) Me.push(Re.text);
-                                     else if ("tryNext" === ee.key) Me.push(ne), Qe++;
+                                     }(tt.markdown),
+                                     Rt = [];
+                                   for (let At = 0; At < Lt.length; At++) {
+                                     const bt = Lt[At],
+                                       Ut = bt.isCode ? null : wg(bt.text);
+                                     if (null === Ut) Rt.push(bt.text);
+                                     else if ("tryNext" === tt.key) Rt.push(Ut), pt++;
```

#### 1980. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21488-L21490` → after: `L21583-L21585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21583-L21585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21583-L21585) · [Before (L21488-L21490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21488-L21490)

```diff
-                                       const ee = [ne.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
-                                       for (; ae + 1 < le.length && "" !== le[ae + 1].text.trim() && !qW.test(le[ae + 1].text);) ae++, ee.push(le[ae].text.trim());
-                                       je.push(`- ${ee.join(" ")}`), Qe++
+                                       const tt = [Ut.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
+                                       for (; At + 1 < Lt.length && "" !== Lt[At + 1].text.trim() && !Ng.test(Lt[At + 1].text);) At++, tt.push(Lt[At].text.trim());
+                                       ht.push(`- ${tt.join(" ")}`), pt++
```

#### 1981. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21494-L21495` → after: `L21589-L21590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21589-L21590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21589-L21590) · [Before (L21494-L21495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21494-L21495)

```diff
-                                     ...ee,
-                                     markdown: Me.join("\n").trim()
+                                     ...tt,
+                                     markdown: Rt.join("\n").trim()
```

#### 1982. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21498-L21501` → after: `L21593-L21596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21593-L21596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21593-L21596) · [Before (L21498-L21501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21498-L21501)

```diff
-                               if (0 === je.length) return {
-                                 layout: 0 === Qe ? ee : {
-                                   ...ee,
-                                   sections: le
+                               if (0 === ht.length) return {
+                                 layout: 0 === pt ? tt : {
+                                   ...tt,
+                                   sections: Lt
```

#### 1983. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21504` → after: `L21599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21599) · [Before (L21504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21504)

```diff
-                                 unlabelled: Qe
+                                 unlabelled: pt
```

#### 1984. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21506-L21512` → after: `L21601-L21607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21601-L21607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21601-L21607) · [Before (L21506-L21512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21506-L21512)

```diff
-                               const Me = le.findIndex((ee => "tryNext" === ee.key));
-                               if (-1 !== Me) {
-                                 const ee = le[Me],
-                                   Qe = /^\s*[-*+]\s/.test(ee.markdown) || "" === ee.markdown ? "\n" : "\n\n";
-                                 le[Me] = {
-                                   ...ee,
-                                   markdown: `${je.join("\n")}${Qe}${ee.markdown}`.trim()
+                               const Rt = Lt.findIndex((tt => "tryNext" === tt.key));
+                               if (-1 !== Rt) {
+                                 const tt = Lt[Rt],
+                                   pt = /^\s*[-*+]\s/.test(tt.markdown) || "" === tt.markdown ? "\n" : "\n\n";
+                                 Lt[Rt] = {
+                                   ...tt,
+                                   markdown: `${ht.join("\n")}${pt}${tt.markdown}`.trim()
```

#### 1985. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21515-L21516` → after: `L21610-L21611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21610-L21611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21610-L21611) · [Before (L21515-L21516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21515-L21516)

```diff
-                                 const ee = le.findIndex((ee => "fixFirst" === ee.key));
-                                 le.splice(ee + 1, 0, {
+                                 const tt = Lt.findIndex((tt => "fixFirst" === tt.key));
+                                 Lt.splice(tt + 1, 0, {
```

#### 1986. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21518-L21519` → after: `L21613-L21614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21613-L21614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21613-L21614) · [Before (L21518-L21519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21518-L21519)

```diff
-                                   heading: cY("tryNext", !1),
-                                   markdown: je.join("\n")
+                                   heading: CG("tryNext", !1),
+                                   markdown: ht.join("\n")
```

#### 1987. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21524-L21525` → after: `L21619-L21620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21619-L21620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21619-L21620) · [Before (L21524-L21525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21524-L21525)

```diff
-                                   ...ee,
-                                   sections: le.filter((ee => "" !== ee.markdown))
+                                   ...tt,
+                                   sections: Lt.filter((tt => "" !== tt.markdown))
```

#### 1988. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21527-L21528` → after: `L21622-L21623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21622-L21623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21622-L21623) · [Before (L21527-L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21527-L21528)

```diff
-                                 moved: je.length,
-                                 unlabelled: Qe
+                                 moved: ht.length,
+                                 unlabelled: pt
```

#### 1989. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21531-L21532` → after: `L21626-L21627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21626-L21627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21626-L21627) · [Before (L21531-L21532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21531-L21532)

```diff
-                             const CW = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
-                               yW = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                             const Hg = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                               Vg = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
```

#### 1990. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21566` → after: `L21661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21661) · [Before (L21566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21566)

```diff
-                                       if (!je.startsWith(`${Qe}: `)) continue;
+                                       if (!ht.startsWith(`${pt}: `)) continue;
```

#### 1991. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21575` → after: `L21670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21670) · [Before (L21575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21575)

```diff
-                                   }(null !== (Me = null !== (ae = Re[1]) && void 0 !== ae ? ae : Re[2]) && void 0 !== Me ? Me : Re[3], Qe) : null;
+                                   }(null !== (Rt = null !== (At = bt[1]) && void 0 !== At ? At : bt[2]) && void 0 !== Rt ? Rt : bt[3], pt) : null;
```

#### 1992. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21580` → after: `L21675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21675) · [Before (L21580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21580)

```diff
-                                         return ee.isLiteralType && (le === Qe || le.startsWith(`${Qe}: `))
+                                         return tt.isLiteralType && (Lt === pt || Lt.startsWith(`${pt}: `))
```

#### 1993. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21583-L21584` → after: `L21678-L21679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21678-L21679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21678-L21679) · [Before (L21583-L21584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21583-L21584)

```diff
-                                     const ae = (0, Ia.g)(Qe, bW, (0, Ia.o)("\\w$")).map((ee => ee[1]));
-                                     return ae.length > 0 && !ae.some((ee => Me.some((Qe => new RegExp(`(?:^|[^\\w$])${da(ee)}(?![\\w$])`).test(Qe.where)))))
+                                     const At = (0, zA.g)(pt, Eg, (0, zA.k)("\\w$")).map((tt => tt[1]));
+                                     return At.length > 0 && !At.some((tt => Rt.some((pt => new RegExp(`(?:^|[^\\w$])${JA(tt)}(?![\\w$])`).test(pt.where)))))
```

#### 1994. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21590-L21591` → after: `L21685-L21686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21685-L21686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21685-L21686) · [Before (L21590-L21591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21590-L21591)

```diff
-                                 const ee = (null !== (ne = null !== (Ye = null !== (re = Re[1]) && void 0 !== re ? re : Re[2]) && void 0 !== Ye ? Ye : Re[3]) && void 0 !== ne ? ne : Re[4]).trim(),
-                                   je = (null !== (oe = Qe.calls) && void 0 !== oe ? oe : []).find((Qe => {
+                                 const tt = (null !== (Ut = null !== (Gt = null !== (et = bt[1]) && void 0 !== et ? et : bt[2]) && void 0 !== Gt ? Gt : bt[3]) && void 0 !== Ut ? Ut : bt[4]).trim(),
+                                   ht = (null !== (kt = pt.calls) && void 0 !== kt ? kt : []).find((pt => {
```

#### 1995. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21593` → after: `L21688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21688) · [Before (L21593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21593)

```diff
-                                     return "giveItem" === Qe.name && "onPlayerJoin" === Qe.where.split(" > ")[0] && xW(null !== (je = Qe.strings[0]) && void 0 !== je ? je : "") === xW(ee)
+                                     return "giveItem" === pt.name && "onPlayerJoin" === pt.where.split(" > ")[0] && hF(null !== (ht = pt.strings[0]) && void 0 !== ht ? ht : "") === hF(tt)
```

#### 1996. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21627` → after: `L21722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21722) · [Before (L21627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21627)

```diff
-                                     const Qe = le.indexOf(`\`${ee}\``);
+                                     const pt = Lt.indexOf(`\`${tt}\``);
```

#### 1997. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21630` → after: `L21725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21725) · [Before (L21630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21630)

```diff
-                                   const Qe = (0, Ia.g)(le, new RegExp(`${ba(ee)}(?![\\w$])`), Ia.s)[0];
+                                   const pt = (0, zA.g)(Lt, new RegExp(`${SA(tt)}(?![\\w$])`), zA.l)[0];
```

#### 1998. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21689` → after: `L21784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21784) · [Before (L21689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21689)

```diff
-                                 return (null !== (Qe = ee.messages) && void 0 !== Qe ? Qe : []).some((ee => {
+                                 return (null !== (pt = tt.messages) && void 0 !== pt ? pt : []).some((tt => {
```

#### 1999. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21719-L21720` → after: `L21814-L21815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21814-L21815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21814-L21815) · [Before (L21719-L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21719-L21720)

```diff
-                               fC = new RegExp(String.raw`\b(${wC})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-                               NC = new RegExp(String.raw`\b(${wC})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+                               BF = new RegExp(String.raw`\b(${YF})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+                               DF = new RegExp(String.raw`\b(${YF})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 2000. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21730` → after: `L21825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21825) · [Before (L21730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21730)

```diff
-                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${je}(?![\\p{L}\\p{N}])`, "u").test(function(ee) {
+                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${ht}(?![\\p{L}\\p{N}])`, "u").test(function(tt) {
```

#### 2001. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21738` → after: `L21833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21833) · [Before (L21738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21738)

```diff
-                               for (let Me = Qe.start + 1; Me < Qe.end; Me++) FY.test(ee[Me]) ? le = !le : le && je.push(Me);
+                               for (let Rt = pt.start + 1; Rt < pt.end; Rt++) dG.test(tt[Rt]) ? Lt = !Lt : Lt && ht.push(Rt);
```

#### 2002. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21749` → after: `L21844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21844) · [Before (L21749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21749)

```diff
-                                     return void 0 === ne || cC(je, `${Me} Potion`) ? ee : `api.applyEffect(${Qe}, ${le}${ne}${le}, ${nC}, { inbuiltLevel: ${ae&&rC.has(Re)?2:1} })`
+                                     return void 0 === Ut || lF(ht, `${Rt} Potion`) ? tt : `api.applyEffect(${pt}, ${Lt}${Ut}${Lt}, ${fF}, { inbuiltLevel: ${At&&iF.has(bt)?2:1} })`
```

#### 2003. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21759` → after: `L21854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21854) · [Before (L21759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21759)

```diff
-                                 for (let le = Qe.start + 1; le < Qe.end; le++) je.has(le) || FY.test(ee[le]) || (ee[le] = ee[le].replace(KC, ((ee, Qe, je, le) => void 0 === Qe ? le : `${Qe[0]}${je}${le}`)))
+                                 for (let Lt = pt.start + 1; Lt < pt.end; Lt++) ht.has(Lt) || dG.test(tt[Lt]) || (tt[Lt] = tt[Lt].replace(oF, ((tt, pt, ht, Lt) => void 0 === pt ? Lt : `${pt[0]}${ht}${Lt}`)))
```

#### 2004. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21782` → after: `L21877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21877) · [Before (L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21782)

```diff
-                                     Ye = null !== Re && void 0 !== Re ? Re : ne;
+                                     Gt = null !== bt && void 0 !== bt ? bt : Ut;
```

#### 2005. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21786-L21788` → after: `L21881-L21883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21881-L21883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21881-L21883) · [Before (L21786-L21788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21786-L21788)

```diff
-                                   if (!(null !== Re ? !cC(le, re.replace(/^the\s+/i, "")) : !mC.test(Ke) && !cC(le, Ke) && !cC(`${je.from}\n${je.to}`, Ke))) return ee;
-                                   const ie = `${ae.slice(0,Ye.index)}${Ye[1]}${Me}${ae.slice(Ye.index+Ye[0].length)}`;
-                                   return ie.includes(Qe) ? ee : (oe.set(ae, ie), `${Qe}${ie}${Qe}`)
+                                   if (!(null !== bt ? !lF(Lt, et.replace(/^the\s+/i, "")) : !CF.test(mt) && !lF(Lt, mt) && !lF(`${ht.from}\n${ht.to}`, mt))) return tt;
+                                   const Tt = `${At.slice(0,Gt.index)}${Gt[1]}${Rt}${At.slice(Gt.index+Gt[0].length)}`;
+                                   return Tt.includes(pt) ? tt : (kt.set(At, Tt), `${pt}${Tt}${pt}`)
```

#### 2006. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21799` → after: `L21894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21894) · [Before (L21799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21799)

```diff
-                                   for (const [Qe, je] of oe) ee[ie] = ee[ie].split(`"${Qe}"`).join(`"${je}"`);
+                                   for (const [pt, ht] of kt) tt[Tt] = tt[Tt].split(`"${pt}"`).join(`"${ht}"`);
```

#### 2007. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21807` → after: `L21902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21902) · [Before (L21807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21807)

```diff
-                                 const je = `${ba(ee)}(?![\\w$])`,
+                                 const ht = `${SA(tt)}(?![\\w$])`,
```

#### 2008. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21809` → after: `L21904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21904) · [Before (L21809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21809)

```diff
-                                 return [new RegExp(`\\bsetTimeout\\s*\\(${le}${je}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${le}${je}`), new RegExp(`(?:^|[^\\w$.])${je}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|n … [truncated]
+                                 return [new RegExp(`\\bsetTimeout\\s*\\(${Lt}${ht}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${Lt}${ht}`), new RegExp(`(?:^|[^\\w$.])${ht}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|n … [truncated]
```

#### 2009. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21827-L21828` → after: `L21922-L21923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21922-L21923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21922-L21923) · [Before (L21827-L21828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21827-L21828)

```diff
-                                 Ke = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(re) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(re) && oe.some((ee => new RegExp(`\\b${ee}`, "i").test(re)));
-                               return "" !== ne.trim() && Ke && (ae = `${ae} ${re}`, Re = Me + Ye), {
+                                 mt = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(et) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(et) && kt.some((tt => new RegExp(`\\b${tt}`, "i").test(et)));
+                               return "" !== Ut.trim() && mt && (At = `${At} ${et}`, bt = Rt + Gt), {
```

#### 2010. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21839` → after: `L21934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21934) · [Before (L21839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21839)

```diff
-                                 const Re = null !== (Me = null === (ae = je[le + 1]) || void 0 === ae ? void 0 : ae.start) && void 0 !== Me ? Me : ee.length,
+                                 const bt = null !== (Rt = null === (At = ht[Lt + 1]) || void 0 === At ? void 0 : At.start) && void 0 !== Rt ? Rt : tt.length,
```

#### 2011. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21863-L21864` → after: `L21958-L21959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21958-L21959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21958-L21959) · [Before (L21863-L21864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21863-L21864)

```diff
-                               const Qe = `\`${ee.event}\``;
-                               return ee.clusterShare >= 90 ? `where your ${Qe} events happen` : ee.clusterShare >= 50 ? `where most of your ${Qe} events happen` : `where the most ${Qe} events happen`
+                               const pt = `\`${tt.event}\``;
+                               return tt.clusterShare >= 90 ? `where your ${pt} events happen` : tt.clusterShare >= 50 ? `where most of your ${pt} events happen` : `where the most ${pt} events happen`
```

#### 2012. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21873-L21874` → after: `L21968-L21969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21968-L21969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21968-L21969) · [Before (L21873-L21874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21873-L21874)

```diff
-                               const Re = (null !== (le = null === (Me = ee.match(/`/g)) || void 0 === Me ? void 0 : Me.length) && void 0 !== le ? le : 0) % 2 === 1,
-                                 ne = !CC.test(ee) || /\/\/|\/\*/.test(ee) || Re ? null : null !== (ae = (0, Ia.g)(ee, WC, (0, Ia.o)("\\w."))[0]) && void 0 !== ae ? ae : null;
+                               const bt = (null !== (Lt = null === (Rt = tt.match(/`/g)) || void 0 === Rt ? void 0 : Rt.length) && void 0 !== Lt ? Lt : 0) % 2 === 1,
+                                 Ut = !HF.test(tt) || /\/\/|\/\*/.test(tt) || bt ? null : null !== (At = (0, zA.g)(tt, xF, (0, zA.k)("\\w."))[0]) && void 0 !== At ? At : null;
```

#### 2013. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21882` → after: `L21977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21977) · [Before (L21882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21882)

```diff
-                                   return 1 !== le.length ? null : `your ${"spawn"===le[0].place?"spawn point":"lobby"} from ${le[0].from}`
+                                   return 1 !== Lt.length ? null : `your ${"spawn"===Lt[0].place?"spawn point":"lobby"} from ${Lt[0].from}`
```

#### 2014. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21884` → after: `L21979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21979) · [Before (L21884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21884)

```diff
-                               return null === re ? ee : (je.add(Ye), `${ee.trimEnd()} // ${re}`)
+                               return null === et ? tt : (ht.add(Gt), `${tt.trimEnd()} // ${et}`)
```

#### 2015. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21888-L21889` → after: `L21983-L21984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R21983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L21983-L21984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L21983-L21984) · [Before (L21888-L21889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21888-L21889)

```diff
-                               const [je, le] = ee.event.split(": "), Me = Da(je).every((ee => "death" === Wp(ee))) ? void 0 === le || "" === le ? "deaths" : "fall" === Wp(le) ? "falls" : `${le} deaths` : `\`${ee.event}\` events`;
-                               return Qe || "" === ee.category ? Me : `${Me} in ${ee.category}`
+                               const [ht, Lt] = tt.event.split(": "), Rt = Gb(ht).every((tt => "death" === No(tt))) ? void 0 === Lt || "" === Lt ? "deaths" : "fall" === No(Lt) ? "falls" : `${Lt} deaths` : `\`${tt.event}\` events`;
+                               return pt || "" === tt.category ? Rt : `${Rt} in ${tt.category}`
```

#### 2016. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21916` → after: `L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22011) · [Before (L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21916)

```diff
-                                 const Re = ee.markdown.split("\n").map((ee => FY.test(ee) ? (je = !je, ee) : je ? kC(ee, Qe, le) : /^\s*#/.test(ee) ? ee : function(ee, Qe, je) {
+                                 const bt = tt.markdown.split("\n").map((tt => dG.test(tt) ? (ht = !ht, tt) : ht ? JF(tt, pt, Lt) : /^\s*#/.test(tt) ? tt : function(tt, pt, ht) {
```

#### 2017. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21928` → after: `L22023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22023) · [Before (L21928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21928)

```diff
-                                           ne = !/[\w$]/.test(null !== (je = ee[ae]) && void 0 !== je ? je : "") && !(/^[\w$]/.test(Qe) && /[\w$]/.test(null !== (le = ee[Me - 1]) && void 0 !== le ? le : "")),
+                                           Ut = !/[\w$]/.test(null !== (ht = tt[At]) && void 0 !== ht ? ht : "") && !(/^[\w$]/.test(pt) && /[\w$]/.test(null !== (Lt = tt[Rt - 1]) && void 0 !== Lt ? Lt : "")),
```

#### 2018. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21943` → after: `L22038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22038) · [Before (L21943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21943)

```diff
-                                       text: ` (${Ye.note})`
+                                       text: ` (${Gt.note})`
```

#### 2019. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21963` → after: `L22058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22058) · [Before (L21963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21963)

```diff
-                                         text: ` (the spot with the most ${OC(Ke,je.isOneCategory)})`
+                                         text: ` (the spot with the most ${tn(mt,ht.isOneCategory)})`
```

#### 2020. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21975` → after: `L22070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22070) · [Before (L21975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21975)

```diff
-                                 return ae ||= Re !== ee.markdown, Re === ee.markdown ? ee : {
+                                 return At ||= bt !== tt.markdown, bt === tt.markdown ? tt : {
```

#### 2021. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21989-L21990` → after: `L22084-L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22084-L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22084-L22085) · [Before (L21989-L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21989-L21990)

```diff
-                               DC = new RegExp(String.raw`^\s*,?\s*${ZC}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                               ey = new RegExp(String.raw`\b${ZC}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                               Un = new RegExp(String.raw`^\s*,?\s*${bn}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                               Gn = new RegExp(String.raw`\b${bn}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2022. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21993-L21994` → after: `L22088-L22089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22088-L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22088-L22089) · [Before (L21993-L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21993-L21994)

```diff
-                               ly = new RegExp(String.raw`${jy}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                               My = new RegExp(String.raw`${jy}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                               mn = new RegExp(String.raw`${kn}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                               Tn = new RegExp(String.raw`${kn}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2023. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L21999-L22000` → after: `L22094-L22095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22094-L22095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22094-L22095) · [Before (L21999-L22000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L21999-L22000)

```diff
-                                 [new RegExp(String.raw`(${Ry})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                                 [new RegExp(String.raw`(${Ry}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                                 [new RegExp(String.raw`(${rn})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                                 [new RegExp(String.raw`(${rn}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2024. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22017` → after: `L22112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22112) · [Before (L22017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22017)

```diff
-                               if (1 !== new Set(Me.map((ee => `${ee.category}\n${ry(ee.event)}`))).size) return null;
+                               if (1 !== new Set(Rt.map((tt => `${tt.category}\n${qn(tt.event)}`))).size) return null;
```

#### 2025. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22032-L22033` → after: `L22127-L22128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22127-L22128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22127-L22128) · [Before (L22032-L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22032-L22033)

```diff
-                                       je = `${ee.x},${ee.z}`,
-                                       oe = null !== (ae = le.get(je)) && void 0 !== ae ? ae : {
+                                       ht = `${tt.x},${tt.z}`,
+                                       kt = null !== (At = Lt.get(ht)) && void 0 !== At ? At : {
```

#### 2026. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22039` → after: `L22134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22134) · [Before (L22039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22039)

```diff
-                                         y: null !== (Re = ee.y) && void 0 !== Re ? Re : 0,
+                                         y: null !== (bt = tt.y) && void 0 !== bt ? bt : 0,
```

#### 2027. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22043` → after: `L22138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22138) · [Before (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22043)

```diff
-                                     if (oe.count += Qe, oe.sumX += (null !== (ne = ee.centreX) && void 0 !== ne ? ne : ee.x + Me) * Qe, oe.sumZ += (null !== (Ye = ee.centreZ) && void 0 !== Ye ? Ye : ee.z + Me) * Qe, Qe > oe.yCount) oe.y = null !== (re = ee.y) && void 0 !== re ? r … [truncated]
+                                     if (kt.count += pt, kt.sumX += (null !== (Ut = tt.centreX) && void 0 !== Ut ? Ut : tt.x + Rt) * pt, kt.sumZ += (null !== (Gt = tt.centreZ) && void 0 !== Gt ? Gt : tt.z + Rt) * pt, pt > kt.yCount) kt.y = null !== (et = tt.y) && void 0 !== et ? e … [truncated]
```

#### 2028. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22083` → after: `L22178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22178) · [Before (L22083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22083)

```diff
-                                 return Qe ? Dp(ee) : `x ${Math.round(ee.centreX)}, z ${Math.round(ee.centreZ)}`
+                                 return pt ? RI(tt) : `x ${Math.round(tt.centreX)}, z ${Math.round(tt.centreZ)}`
```

#### 2029. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22088` → after: `L22183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22183) · [Before (L22088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22088)

```diff
-                                 return Qe === je ? `${Qe}` : `${Qe} to ${je}`
+                                 return pt === ht ? `${pt}` : `${pt} to ${ht}`
```

#### 2030. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22090` → after: `L22185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22185) · [Before (L22090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22090)

```diff
-                               return `x ${le(je.map((ee=>Math.round(ee.centreX))))}, z ${le(je.map((ee=>Math.round(ee.centreZ))))}`
+                               return `x ${Lt(ht.map((tt=>Math.round(tt.centreX))))}, z ${Lt(ht.map((tt=>Math.round(tt.centreZ))))}`
```

#### 2031. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22099` → after: `L22194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22194) · [Before (L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22099)

```diff
-                               }, ae = Qe.reduce(((ee, Qe) => Me(Qe) < Me(ee) ? Qe : ee));
+                               }, At = pt.reduce(((tt, pt) => Rt(pt) < Rt(tt) ? pt : tt));
```

#### 2032. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22111` → after: `L22206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22206) · [Before (L22111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22111)

```diff
-                                   for (const le of Qe) null !== le.event && le.words.includes(ee) && je.set(`${le.category}\n${ry(le.event)}`, ee)
+                                   for (const Lt of pt) null !== Lt.event && Lt.words.includes(tt) && ht.set(`${Lt.category}\n${qn(Lt.event)}`, tt)
```

#### 2033. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22151` → after: `L22246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22246) · [Before (L22151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22151)

```diff
-                                 const oe = 0 === Qe.length ? Ye : function(ee, Qe, je, le) {
+                                 const kt = 0 === pt.length ? Gt : function(tt, pt, ht, Lt) {
```

#### 2034. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22191` → after: `L22286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22286) · [Before (L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22191)

```diff
-                                               ne = ee.slice(0, pe) + he.slice(null !== (Ae = null === Re || void 0 === Re ? void 0 : Re[0].length) && void 0 !== Ae ? Ae : 0);
+                                               Ut = tt.slice(0, ot) + Bt.slice(null !== (Ot = null === bt || void 0 === bt ? void 0 : bt[0].length) && void 0 !== Ot ? Ot : 0);
```

#### 2035. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22196` → after: `L22291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22291) · [Before (L22196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22196)

```diff
-                                                 Ye = null === Re || je ? "" : Me ? null !== (we = Re[1]) && void 0 !== we ? we : "" : `${null!==(fe=Re[1])&&void 0!==fe?fe:""}, where ${Qe.clusterShare}% of \`${Qe.event}\` events happen`;
+                                                 Gt = null === bt || ht ? "" : Rt ? null !== (rt = bt[1]) && void 0 !== rt ? rt : "" : `${null!==(ft=bt[1])&&void 0!==ft?ft:""}, where ${pt.clusterShare}% of \`${pt.event}\` events happen`;
```

#### 2036. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22208-L22209` → after: `L22303-L22304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22303-L22304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22303-L22304) · [Before (L22208-L22209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22208-L22209)

```diff
-                                             Fe = null !== (ne = null === Ge || void 0 === Ge ? void 0 : Ge[1]) && void 0 !== ne ? ne : null === (Ye = ey.exec(Se)) || void 0 === Ye ? void 0 : Ye[1],
-                                             ge = null !== (re = null === (oe = fy.exec(he.slice(null !== (Ke = null === Ge || void 0 === Ge ? void 0 : Ge[0].length) && void 0 !== Ke ? Ke : 0))) || void 0 === oe ? void 0 : oe[1]) && void 0 !== re ? re : "",
+                                             Mt = null !== (Ut = null === Dt || void 0 === Dt ? void 0 : Dt[1]) && void 0 !== Ut ? Ut : null === (Gt = Gn.exec(Yt)) || void 0 === Gt ? void 0 : Gt[1],
+                                             Ct = null !== (et = null === (kt = Mn.exec(Bt.slice(null !== (mt = null === Dt || void 0 === Dt ? void 0 : Dt[0].length) && void 0 !== mt ? mt : 0))) || void 0 === kt ? void 0 : kt[1]) && void 0 !== et ? et : "",
```

#### 2037. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22214` → after: `L22309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22309) · [Before (L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22214)

```diff
-                                               return Py(ee, pe, ce + (null !== (Qe = null === Ge || void 0 === Ge ? void 0 : Ge[0].length) && void 0 !== Qe ? Qe : 0), te, le)
+                                               return jn(tt, ot, It + (null !== (pt = null === Dt || void 0 === Dt ? void 0 : Dt[0].length) && void 0 !== pt ? pt : 0), jt, Lt)
```

#### 2038. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22248` → after: `L22343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22343) · [Before (L22248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22248)

```diff
-                                             to: ` at ${iy(Re,!1)}`,
+                                             to: ` at ${Yn(bt,!1)}`,
```

#### 2039. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22324` → after: `L22419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22419) · [Before (L22324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22324)

```diff
-                                     return null === Qe ? null : "-" === ee.text ? -Qe : Qe
+                                     return null === pt ? null : "-" === tt.text ? -pt : pt
```

#### 2040. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22340` → after: `L22435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22435) · [Before (L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22340)

```diff
-                                     ee = Qe ? ee / ae : ee * ae
+                                     tt = pt ? tt / At : tt * At
```

#### 2041. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22351` → after: `L22446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22446) · [Before (L22351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22351)

```diff
-                                     ee = Qe ? ee - Me : ee + Me
+                                     tt = pt ? tt - Rt : tt + Rt
```

#### 2042. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22356` → after: `L22451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22451) · [Before (L22356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22356)

```diff
-                               return null !== ne && je === Qe.length && Number.isFinite(ne) ? ne : null
+                               return null !== Ut && ht === pt.length && Number.isFinite(Ut) ? Ut : null
```

#### 2043. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22362` → after: `L22457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22457) · [Before (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22362)

```diff
-                             const vy = `\\b(${kK})\\b`,
+                             const Wn = `\\b(${Em})\\b`,
```

#### 2044. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22364-L22365` → after: `L22459-L22460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22459-L22460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22459-L22460) · [Before (L22364-L22365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22364-L22365)

```diff
-                               hy = new RegExp(`${vy}${`((?:(?!\\b(?:${kK})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${Sy}\\s+to\\s+|${Sy}\\s*(?:\u2192|->)\\s*)${Sy}`, "gi"),
-                               Gy = new RegExp(`${vy}[*_]*\\s+${Sy}\\s+to\\s+${Sy}`, "gi"),
+                               Pn = new RegExp(`${Wn}${`((?:(?!\\b(?:${Em})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${un}\\s+to\\s+|${un}\\s*(?:\u2192|->)\\s*)${un}`, "gi"),
+                               gn = new RegExp(`${Wn}[*_]*\\s+${un}\\s+to\\s+${un}`, "gi"),
```

#### 2045. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22382` → after: `L22477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22477) · [Before (L22382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22382)

```diff
-                                 if ((null !== (Qe = ee.slice(0, Ye).match(/`/g)) && void 0 !== Qe ? Qe : []).length % 2 === 1) return ne;
+                                 if ((null !== (pt = tt.slice(0, Gt).match(/`/g)) && void 0 !== pt ? pt : []).length % 2 === 1) return Ut;
```

#### 2046. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22384` → after: `L22479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22479) · [Before (L22384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22384)

```diff
-                                 return null === oe || oe === ne ? ne : (le++, oe)
+                                 return null === kt || kt === Ut ? Ut : (Lt++, kt)
```

#### 2047. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22405` → after: `L22500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22500) · [Before (L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22405)

```diff
-                                 for (const le of null !== (je = null === ee || void 0 === ee ? void 0 : ee.constants) && void 0 !== je ? je : []) {
+                                 for (const Lt of null !== (ht = null === tt || void 0 === tt ? void 0 : tt.constants) && void 0 !== ht ? ht : []) {
```

#### 2048. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22418` → after: `L22513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22513) · [Before (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22418)

```diff
-                                     const [je, le, Me, ae, Re, ne] = ee, Ye = null !== ae && void 0 !== ae ? ae : Re;
+                                     const [ht, Lt, Rt, At, bt, Ut] = tt, Gt = null !== At && void 0 !== At ? At : bt;
```

#### 2049. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22430` → after: `L22525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22525) · [Before (L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22430)

```diff
-                                       re = gy.test(Ye) ? null !== (le = je.get(Ye)) && void 0 !== le ? le : null : py(Re),
+                                       et = nn.test(Gt) ? null !== (Lt = ht.get(Gt)) && void 0 !== Lt ? Lt : null : sn(bt),
```

#### 2050. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22437` → after: `L22532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22532) · [Before (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22437)

```diff
-                                 markdown: 0 === Me ? ee : ae.join("\n"),
+                                 markdown: 0 === Rt ? tt : At.join("\n"),
```

#### 2051. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22453` → after: `L22548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22548) · [Before (L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22453)

```diff
-                                 return Wy(ee) && (null !== (Qe = ee.match(/\p{L}/gu)) && void 0 !== Qe ? Qe : []).length >= 4
+                                 return cn(tt) && (null !== (pt = tt.match(/\p{L}/gu)) && void 0 !== pt ? pt : []).length >= 4
```

#### 2052. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22459` → after: `L22554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22554) · [Before (L22459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22459)

```diff
-                                   return ee.length < qy ? null : `${ee.replace(/\.+$/,"")}\u2026`
+                                   return tt.length < Hn ? null : `${tt.replace(/\.+$/,"")}\u2026`
```

#### 2053. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22464` → after: `L22559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22559) · [Before (L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22464)

```diff
-                                 return `${(Me>Ty/2?le.slice(0,Me):le).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                                 return `${(Rt>wn/2?Lt.slice(0,Rt):Lt).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2054. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22467` → after: `L22562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22562) · [Before (L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22467)

```diff
-                                 words: `"${Qe}"`,
+                                 words: `"${pt}"`,
```

#### 2055. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22485` → after: `L22580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22580) · [Before (L22485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22485)

```diff
-                                   return null !== (Qe = ee.messages) && void 0 !== Qe ? Qe : ee.playerText.map((ee => ({
+                                   return null !== (pt = tt.messages) && void 0 !== pt ? pt : tt.playerText.map((tt => ({
```

#### 2056. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22509` → after: `L22604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22604) · [Before (L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22509)

```diff
-                               const Me = yy(null !== (Qe = ee.messages) && void 0 !== Qe ? Qe : [], (ee => {
+                               const Rt = an(null !== (pt = tt.messages) && void 0 !== pt ? pt : [], (tt => {
```

#### 2057. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22520` → after: `L22615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22615) · [Before (L22520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22520)

```diff
-                               const je = yy(null !== (Qe = ee.messages) && void 0 !== Qe ? Qe : [], (ee => {
+                               const ht = an(null !== (pt = tt.messages) && void 0 !== pt ? pt : [], (tt => {
```

#### 2058. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22533` → after: `L22628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22628) · [Before (L22533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22533)

```diff
-                               const je = yy(null !== (Qe = ee.messages) && void 0 !== Qe ? Qe : [], (ee => {
+                               const ht = an(null !== (pt = tt.messages) && void 0 !== pt ? pt : [], (tt => {
```

#### 2059. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22550` → after: `L22645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22645) · [Before (L22550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22550)

```diff
-                                     values: (null !== (Qe = ee[2]) && void 0 !== Qe ? Qe : "").split(/,\s*/).filter((ee => "" !== ee.trim()))
+                                     values: (null !== (pt = tt[2]) && void 0 !== pt ? pt : "").split(/,\s*/).filter((tt => "" !== tt.trim()))
```

#### 2060. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22554` → after: `L22649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22649) · [Before (L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22554)

```diff
-                               return je.length > 0 ? je : ee.events
+                               return ht.length > 0 ? ht : tt.events
```

#### 2061. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22573` → after: `L22668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22668) · [Before (L22573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22573)

```diff
-                                   return 0 === je.length ? null : je.length < ee.length ? `${je.join(", ")}, \u2026` : je.join(", ")
+                                   return 0 === ht.length ? null : ht.length < tt.length ? `${ht.join(", ")}, \u2026` : ht.join(", ")
```

#### 2062. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22576` → after: `L22671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22671) · [Before (L22576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22576)

```diff
-                                 words: `(${le})`,
+                                 words: `(${Lt})`,
```

#### 2063. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22603` → after: `L22698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22698) · [Before (L22603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22603)

```diff
-                                 words: `${le.replace(/(^|\s)([a-z])/g,((ee,Qe,je)=>Qe+je.toUpperCase()))}${/\bboss$/.test(le)?"":" boss"}`,
+                                 words: `${Lt.replace(/(^|\s)([a-z])/g,((tt,pt,ht)=>pt+ht.toUpperCase()))}${/\bboss$/.test(Lt)?"":" boss"}`,
```

#### 2064. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22612` → after: `L22707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22707) · [Before (L22612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22612)

```diff
-                               Zy = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${uy}?|(?:ROUND|MATCH|GAME)${uy}|TIME_?LIMIT${uy}?)$`),
+                               ev = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${Gv}?|(?:ROUND|MATCH|GAME)${Gv}|TIME_?LIMIT${Gv}?)$`),
```

#### 2065. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22621` → after: `L22716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22716) · [Before (L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22621)

```diff
-                                 ae = /MS\b|MILLI/.test(Me) || /\*\s*1000\b/.test(Qe) ? le / 1e3 : /SEC/.test(Me) ? le : /MIN/.test(Me) ? 60 * le : null;
+                                 At = /MS\b|MILLI/.test(Rt) || /\*\s*1000\b/.test(pt) ? Lt / 1e3 : /SEC/.test(Rt) ? Lt : /MIN/.test(Rt) ? 60 * Lt : null;
```

#### 2066. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22623` → after: `L22718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22718) · [Before (L22623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22623)

```diff
-                               if (ae < 60) return `${ae} second${1===ae?"":"s"}`;
+                               if (At < 60) return `${At} second${1===At?"":"s"}`;
```

#### 2067. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22625` → after: `L22720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22720) · [Before (L22625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22625)

```diff
-                               return Number.isInteger(2 * Re) ? `${Re} minute${1===Re?"":"s"}` : null
+                               return Number.isInteger(2 * bt) ? `${bt} minute${1===bt?"":"s"}` : null
```

#### 2068. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22643` → after: `L22738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22738) · [Before (L22643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22643)

```diff
-                                 words: `\`${le} = ${Me}\``,
+                                 words: `\`${Lt} = ${Rt}\``,
```

#### 2069. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22687-L22688` → after: `L22782-L22783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22782-L22783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22782-L22783) · [Before (L22687-L22688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22687-L22688)

```diff
-                                   ie = `${Ke?"Your":"your"} ${re} ${je.words}`
-                                 } else if ("boss" === Qe) ie = `${Ye} ${re}${je.words}`;
+                                   Tt = `${mt?"Your":"your"} ${et} ${ht.words}`
+                                 } else if ("boss" === pt) Tt = `${Gt} ${et}${ht.words}`;
```

#### 2070. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22691` → after: `L22786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22786) · [Before (L22691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22691)

```diff
-                                   const Qe = null !== (Me = je.length) && void 0 !== Me ? Me : null,
+                                   const pt = null !== (Rt = ht.length) && void 0 !== Rt ? Rt : null,
```

#### 2071. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22693-L22696` → after: `L22788-L22791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22788-L22791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22788-L22791) · [Before (L22693-L22696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22693-L22696)

```diff
-                                     ae = null !== le && (0, Ia.g)(ee, new RegExp(`${le.replace(".","\\.")}(?![\\d.])`), (0, Ia.o)("\\d.")).length > 0;
-                                   ie = `${Ye} ${re} (${null===Qe||ae?je.words:`${je.words.slice(0,-1)} // ${Qe}\``})`
-                                 } else ie = `${Ke?"Your":"your"} ${re} (${je.words})`;
-                                 return `${ee.slice(0,Re)}${ie}${ee.slice(ne)}`
+                                     At = null !== Lt && (0, zA.g)(tt, new RegExp(`${Lt.replace(".","\\.")}(?![\\d.])`), (0, zA.k)("\\d.")).length > 0;
+                                   Tt = `${Gt} ${et} (${null===pt||At?ht.words:`${ht.words.slice(0,-1)} // ${pt}\``})`
+                                 } else Tt = `${mt?"Your":"your"} ${et} (${ht.words})`;
+                                 return `${tt.slice(0,bt)}${Tt}${tt.slice(Ut)}`
```

#### 2072. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22768` → after: `L22863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22863) · [Before (L22768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22768)

```diff
-                               return ee.length > rI ? `${Ea(ee,rI-1).trimEnd()}\u2026` : ee
+                               return tt.length > Iv ? `${Rb(tt,Iv-1).trimEnd()}\u2026` : tt
```

#### 2073. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22773` → after: `L22868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22868) · [Before (L22773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22773)

```diff
-                               const ae = null !== (je = ee.messages) && void 0 !== je ? je : [],
+                               const At = null !== (ht = tt.messages) && void 0 !== ht ? ht : [],
```

#### 2074. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22777` → after: `L22872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22872) · [Before (L22777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22777)

```diff
-                                   return void 0 === ee ? null : null !== (Qe = null === (je = /\bapi\.(\w+)/.exec(ee)) || void 0 === je ? void 0 : je[1]) && void 0 !== Qe ? Qe : null
+                                   return void 0 === tt ? null : null !== (pt = null === (ht = /\bapi\.(\w+)/.exec(tt)) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : null
```

#### 2075. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22779` → after: `L22874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22874) · [Before (L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22779)

```diff
-                               return null !== (le = null !== (Me = ne.find((ee => /\bwelcome\b/i.test(ee.text)))) && void 0 !== Me ? Me : ne[0]) && void 0 !== le ? le : null
+                               return null !== (Lt = null !== (Rt = Ut.find((tt => /\bwelcome\b/i.test(tt.text)))) && void 0 !== Rt ? Rt : Ut[0]) && void 0 !== Lt ? Lt : null
```

#### 2076. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22807` → after: `L22902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22902) · [Before (L22807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22807)

```diff
-                                   ne = null === Re ? Qe : Qe.slice(Re[0].length);
+                                   Ut = null === bt ? pt : pt.slice(bt[0].length);
```

#### 2077. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22809` → after: `L22904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22904) · [Before (L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22809)

```diff
-                                   vI.test(ne) || !le.isAddStep(ne) ? ae.push(Qe) : Me || (ae.push(`${Re[1]}${le.change}`), Me = !0);
+                                   Wv.test(Ut) || !Lt.isAddStep(Ut) ? At.push(pt) : Rt || (At.push(`${bt[1]}${Lt.change}`), Rt = !0);
```

#### 2078. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22812` → after: `L22907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22907) · [Before (L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22812)

```diff
-                                 const Ye = (0, Ia.z)(ne, /\s+(?=[A-Z`"])/g, (0, Ia.v)(".!?")).flatMap((ee => !le.isAddSentence(ee) || vI.test(ee) ? [ee] : Me ? [] : (Me = !0, [le.change])));
+                                 const Gt = (0, zA.w)(Ut, /\s+(?=[A-Z`"])/g, (0, zA.r)(".!?")).flatMap((tt => !Lt.isAddSentence(tt) || Wv.test(tt) ? [tt] : Rt ? [] : (Rt = !0, [Lt.change])));
```

#### 2079. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22824` → after: `L22919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22919) · [Before (L22824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22824)

```diff
-                               ae[re] = `${Om.exec(ae[re])[1]}replace the line \`${le.replacedLine}\``;
+                               At[et] = `${aq.exec(At[et])[1]}replace the line \`${Lt.replacedLine}\``;
```

#### 2080. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22834-L22835` → after: `L22929-L22930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22929-L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22929-L22930) · [Before (L22834-L22835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22834-L22835)

```diff
-                                   const ne = (null !== (je = oe.get(Me)) && void 0 !== je ? je : 0) + 1;
-                                   return oe.set(Me, ne), `${le[1]}${ne}${le[3]}${ee.slice(le[0].length)}`
+                                   const Ut = (null !== (ht = kt.get(Rt)) && void 0 !== ht ? ht : 0) + 1;
+                                   return kt.set(Rt, Ut), `${Lt[1]}${Ut}${Lt[3]}${tt.slice(Lt[0].length)}`
```

#### 2081. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22859-L22861` → after: `L22954-L22956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22954-L22956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22954-L22956) · [Before (L22859-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22859-L22861)

```diff
-                               zI = new RegExp(`^,?\\s*(?:that|which)\\s+(${BI})(?:s|es)?\\b\\s*`, "i"),
-                               LI = new RegExp(`^,?\\s*(${BI.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                               TI = new RegExp(`^,?\\s*to\\s+(${BI})\\b\\s*`, "i");
+                               yv = new RegExp(`^,?\\s*(?:that|which)\\s+(${Zv})(?:s|es)?\\b\\s*`, "i"),
+                               Nv = new RegExp(`^,?\\s*(${Zv.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                               wv = new RegExp(`^,?\\s*to\\s+(${Zv})\\b\\s*`, "i");
```

#### 2082. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22875` → after: `L22970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R22970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L22970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L22970) · [Before (L22875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22875)

```diff
-                                   Me = null !== (je = tI[le]) && void 0 !== je ? je : tI[`${le}e`];
+                                   Rt = null !== (ht = vv[Lt]) && void 0 !== ht ? ht : vv[`${Lt}e`];
```

#### 2083. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22908` → after: `L23003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23003) · [Before (L22908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22908)

```diff
-                                 ne = null !== (Qe = null === (je = oI.exec(Re)) || void 0 === je ? void 0 : je[0]) && void 0 !== Qe ? Qe : "",
+                                 Ut = null !== (pt = null === (ht = Qv.exec(bt)) || void 0 === ht ? void 0 : ht[0]) && void 0 !== pt ? pt : "",
```

#### 2084. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22910` → after: `L23005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23005) · [Before (L22910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22910)

```diff
-                                 re = null !== (le = null === (Me = KI.exec(Ye)) || void 0 === Me ? void 0 : Me[0]) && void 0 !== le ? le : "";
+                                 et = null !== (Lt = null === (Rt = Yv.exec(Gt)) || void 0 === Rt ? void 0 : Rt[0]) && void 0 !== Lt ? Lt : "";
```

#### 2085. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22912` → after: `L23007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23007) · [Before (L22912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22912)

```diff
-                                 head: `${ae[0]}${ne}`,
+                                 head: `${At[0]}${Ut}`,
```

#### 2086. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22923` → after: `L23018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23018) · [Before (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22923)

```diff
-                               if (null === ae || FI.test(null !== (je = ae[1]) && void 0 !== je ? je : "")) return null;
+                               if (null === At || Fv.test(null !== (ht = At[1]) && void 0 !== ht ? ht : "")) return null;
```

#### 2087. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22927` → after: `L23022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23022) · [Before (L22927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22927)

```diff
-                               Re = Re.slice(null !== (le = null === ne || void 0 === ne ? void 0 : ne[0].length) && void 0 !== le ? le : 0);
+                               bt = bt.slice(null !== (Lt = null === Ut || void 0 === Ut ? void 0 : Ut[0].length) && void 0 !== Lt ? Lt : 0);
```

#### 2088. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22930` → after: `L23025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23025) · [Before (L22930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22930)

```diff
-                               if (null === Ye) return /\bwelcome\b/i.test(null !== (re = ae[1]) && void 0 !== re ? re : "") ? "drop" : null;
+                               if (null === Gt) return /\bwelcome\b/i.test(null !== (et = At[1]) && void 0 !== et ? et : "") ? "drop" : null;
```

#### 2089. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22932-L22933` → after: `L23027-L23028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23027-L23028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23027-L23028) · [Before (L22932-L22933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22932-L22933)

```diff
-                                 Ke = `change your welcome message ("${wI(Qe.text)}") so it also ${Ye.verb} ${Ye.after}`;
-                               return `${Me.head}${oe}${""===oe&&/^[A-Z]/.test(Me.text)?`C${Ke.slice(1)}`:Ke}`
+                                 mt = `change your welcome message ("${Mv(pt.text)}") so it also ${Gt.verb} ${Gt.after}`;
+                               return `${Rt.head}${kt}${""===kt&&/^[A-Z]/.test(Rt.text)?`C${mt.slice(1)}`:mt}`
```

#### 2090. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22950` → after: `L23045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23045) · [Before (L22950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22950)

```diff
-                               const Ye = (null !== (le = null !== (Me = null !== (ae = ne[1]) && void 0 !== ae ? ae : ne[2]) && void 0 !== Me ? Me : ne[3]) && void 0 !== le ? le : ne[4]).trim(),
+                               const Gt = (null !== (Lt = null !== (Rt = null !== (At = Ut[1]) && void 0 !== At ? At : Ut[2]) && void 0 !== Rt ? Rt : Ut[3]) && void 0 !== Lt ? Lt : Ut[4]).trim(),
```

#### 2091. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22961` → after: `L23056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23056) · [Before (L22961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22961)

```diff
-                               return null === Ke ? "drop" : `${Re.head}Your shop already has "${Ye}": make it ${HI[Ke[1].toLowerCase()]}${oe.slice(Ke[0].length)}`
+                               return null === mt ? "drop" : `${bt.head}Your shop already has "${Gt}": make it ${Sv[mt[1].toLowerCase()]}${kt.slice(mt[0].length)}`
```

#### 2092. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22972-L22973` → after: `L23067-L23068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23067-L23068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23067-L23068) · [Before (L22972-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22972-L22973)

```diff
-                               const Ye = iI(null !== (je = null !== (le = null !== (Me = ne[1]) && void 0 !== Me ? Me : ne[2]) && void 0 !== le ? le : ne[3]) && void 0 !== je ? je : ne[4]),
-                                 re = (null !== (ae = Qe.calls) && void 0 !== ae ? ae : []).flatMap((ee => {
+                               const Gt = Bv(null !== (ht = null !== (Lt = null !== (Rt = Ut[1]) && void 0 !== Rt ? Rt : Ut[2]) && void 0 !== Lt ? Lt : Ut[3]) && void 0 !== ht ? ht : Ut[4]),
+                                 et = (null !== (At = pt.calls) && void 0 !== At ? At : []).flatMap((tt => {
```

#### 2093. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22975` → after: `L23070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23070) · [Before (L22975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22975)

```diff
-                                   return "giveItem" === ee.name && iI(null !== (Qe = ee.strings[0]) && void 0 !== Qe ? Qe : "") === Ye ? [ar(ee.where)] : []
+                                   return "giveItem" === tt.name && Bv(null !== (pt = tt.strings[0]) && void 0 !== pt ? pt : "") === Gt ? [me(tt.where)] : []
```

#### 2094. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22982` → after: `L23077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23077) · [Before (L22982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22982)

```diff
-                               return re.length > 0 && (0 === oe.size ? !Ke : [...oe].every((ee => re.includes(ee))))
+                               return et.length > 0 && (0 === kt.size ? !mt : [...kt].every((tt => et.includes(tt))))
```

#### 2095. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22991` → after: `L23086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23086) · [Before (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22991)

```diff
-                               const ne = (null !== (je = Qe.calls) && void 0 !== je ? je : []).filter((ee => ee.strings.some((ee => /leaderboard/i.test(ee)))));
+                               const Ut = (null !== (ht = pt.calls) && void 0 !== ht ? ht : []).filter((tt => tt.strings.some((tt => /leaderboard/i.test(tt)))));
```

#### 2096. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L22995-L22996` → after: `L23090-L23091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23090-L23091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23090-L23091) · [Before (L22995-L22996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L22995-L22996)

```diff
-                                 return /\bkills?\s*:/i.test(null !== (Qe = ee.line) && void 0 !== Qe ? Qe : "")
-                               })) || (null !== (Ye = Qe.messages) && void 0 !== Ye ? Ye : []).some((ee => {
+                                 return /\bkills?\s*:/i.test(null !== (pt = tt.line) && void 0 !== pt ? pt : "")
+                               })) || (null !== (Gt = pt.messages) && void 0 !== Gt ? Gt : []).some((tt => {
```

#### 2097. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23005` → after: `L23100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23100) · [Before (L23005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23005)

```diff
-                                 return (null !== (Qe = ee.line) && void 0 !== Qe ? Qe : "").toLowerCase().includes(re)
+                                 return (null !== (pt = tt.line) && void 0 !== pt ? pt : "").toLowerCase().includes(et)
```

#### 2098. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23042` → after: `L23137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23137) · [Before (L23042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23042)

```diff
-                                     pe = mI.test(`${Ne}\n${Pe}`) || "" !== me && me === cI(fe.text),
+                                     ot = Xv.test(`${Kt}\n${it}`) || "" !== qt && qt === dv(ft.text),
```

#### 2099. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23045` → after: `L23140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23140) · [Before (L23045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23045)

```diff
-                                   const ve = pe ? we.trim() : /[.!?]$/.test(fe.text.trim()) ? `${fe.text.trim()} ${ce}` : `${fe.text.trim()}. ${ce}`,
+                                   const Qt = ot ? rt.trim() : /[.!?]$/.test(ft.text.trim()) ? `${ft.text.trim()} ${It}` : `${ft.text.trim()}. ${It}`,
```

#### 2100. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23049-L23050` → after: `L23144-L23145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23144-L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23144-L23145) · [Before (L23049-L23050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23049-L23050)

```diff
-                                     Fe = `${fe.line.slice(0,he.start)}${Va(ve,he.quote)}${fe.line.slice(he.end)}`,
-                                     ge = `Change your welcome message ("${wI(fe.text)}") to "${ve}".`,
+                                     Mt = `${ft.line.slice(0,Bt.start)}${Ab(Qt,Bt.quote)}${ft.line.slice(Bt.end)}`,
+                                     Ct = `Change your welcome message ("${Mv(ft.text)}") to "${Qt}".`,
```

#### 2101. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23058` → after: `L23153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23153) · [Before (L23058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23058)

```diff
-                                     newCode: [`${Ge}${Fe}`],
+                                     newCode: [`${Dt}${Mt}`],
```

#### 2102. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23081` → after: `L23176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23176) · [Before (L23081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23081)

```diff
-                                 if (FY.test(ee) && (ie = !ie), !ie && /^##\s/.test(ee) && (oe = me, Ke = /track|measure/i.test(ee)), null !== ne && me === ne.start) re.set(oe, (null !== (fe = re.get(oe)) && void 0 !== fe ? fe : 0) + 1);
+                                 if (dG.test(tt) && (Tt = !Tt), !Tt && /^##\s/.test(tt) && (kt = qt, mt = /track|measure/i.test(tt)), null !== Ut && qt === Ut.start) et.set(kt, (null !== (ft = et.get(kt)) && void 0 !== ft ? ft : 0) + 1);
```

#### 2103. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23087` → after: `L23182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23182) · [Before (L23087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23087)

```diff
-                                 if (re.set(oe, (null !== (Ae = re.get(oe)) && void 0 !== Ae ? Ae : 0) + 1), null !== ne && me > ne.start && me < ne.end && /^\s*\d+[.)]/.test(ee)) {
+                                 if (et.set(kt, (null !== (Ot = et.get(kt)) && void 0 !== Ot ? Ot : 0) + 1), null !== Ut && qt > Ut.start && qt < Ut.end && /^\s*\d+[.)]/.test(tt)) {
```

#### 2104. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23094-L23095` → after: `L23189-L23190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23189-L23190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23189-L23190) · [Before (L23094-L23095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23094-L23095)

```diff
-                                   pe = null !== (we = null !== ae && void 0 !== ae ? ae : Ne) && void 0 !== we ? we : null === Pe ? null : "drop",
-                                   ce = null !== ae ? "drop" === ae ? "welcomeDropped" : "welcomeIdea" : null !== Ne ? "drop" === Ne ? "shopDropped" : "shopItem" : null !== Pe && void 0 !== Pe ? Pe : "givenDropped";
+                                   ot = null !== (rt = null !== At && void 0 !== At ? At : Kt) && void 0 !== rt ? rt : null === it ? null : "drop",
+                                   It = null !== At ? "drop" === At ? "welcomeDropped" : "welcomeIdea" : null !== Kt ? "drop" === Kt ? "shopDropped" : "shopItem" : null !== it && void 0 !== it ? it : "givenDropped";
```

#### 2105. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23107` → after: `L23202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23202) · [Before (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23107)

```diff
-                                 if ("drop" === me.to) Ne.set(me.section, (null !== (Pe = Ne.get(me.section)) && void 0 !== Pe ? Pe : 0) + 1)
+                                 if ("drop" === qt.to) Kt.set(qt.section, (null !== (it = Kt.get(qt.section)) && void 0 !== it ? it : 0) + 1)
```

#### 2106. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23160` → after: `L23255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23255) · [Before (L23160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23160)

```diff
-                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${je}(?![\\p{L}\\p{N}])`, "iu").test(ee)
+                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${ht}(?![\\p{L}\\p{N}])`, "iu").test(tt)
```

#### 2107. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23173-L23174` → after: `L23268-L23269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23268-L23269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23268-L23269) · [Before (L23173-L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23173-L23174)

```diff
-                                   for (const [Re] of(0, Ia.g)(ee, /\/[a-z][\w-]*/gi, (0, Ia.o)("\\w/"))) le.push(Re);
-                                 const Me = (null !== (je = Qe.calls) && void 0 !== je ? je : []).flatMap((ee => /^createShopItem/.test(ee.name) && void 0 !== ee.strings[0] ? [ee.strings[0]] : [])),
+                                   for (const [bt] of(0, zA.g)(tt, /\/[a-z][\w-]*/gi, (0, zA.k)("\\w/"))) Lt.push(bt);
+                                 const Rt = (null !== (ht = pt.calls) && void 0 !== ht ? ht : []).flatMap((tt => /^createShopItem/.test(tt.name) && void 0 !== tt.strings[0] ? [tt.strings[0]] : [])),
```

#### 2108. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23188` → after: `L23283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23283) · [Before (L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23188)

```diff
-                               return ee.length > DI ? `${ee.slice(0,DI-1).trimEnd()}\u2026` : ee
+                               return tt.length > kZ ? `${tt.slice(0,kZ-1).trimEnd()}\u2026` : tt
```

#### 2109. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23192` → after: `L23287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23287) · [Before (L23192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23192)

```diff
-                               return /[.!?]$/.test(ee.trim()) ? ee.trim() : `${ee.trim()}.`
+                               return /[.!?]$/.test(tt.trim()) ? tt.trim() : `${tt.trim()}.`
```

#### 2110. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23205-L23207` → after: `L23300-L23302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23300-L23302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23300-L23302) · [Before (L23205-L23207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23205-L23207)

```diff
-                                     Re = ae[1][0] === ae[1][0].toUpperCase() ? `${le[0].toUpperCase()}${le.slice(1)}` : le,
-                                     ne = `${null!==(je=ae[2])&&void 0!==je?je:""}${ae[3]}`;
-                                   return `${ee.slice(0,ae.index)}${Re} "${Qe}" to your ${ne}${ee.slice(ae.index+ae[0].length)}`
+                                     bt = At[1][0] === At[1][0].toUpperCase() ? `${Lt[0].toUpperCase()}${Lt.slice(1)}` : Lt,
+                                     Ut = `${null!==(ht=At[2])&&void 0!==ht?ht:""}${At[3]}`;
+                                   return `${tt.slice(0,At.index)}${bt} "${pt}" to your ${Ut}${tt.slice(At.index+At[0].length)}`
```

#### 2111. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23234` → after: `L23329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23329) · [Before (L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23234)

```diff
-                                 const ne = (null !== (le = Qe.messages) && void 0 !== le ? le : []).filter((ee => void 0 !== ee.line && null !== nH(ee.line, ee.text) && !ee.text.includes("\u2026"))),
+                                 const Ut = (null !== (Lt = pt.messages) && void 0 !== Lt ? Lt : []).filter((tt => void 0 !== tt.line && null !== qZ(tt.line, tt.text) && !tt.text.includes("\u2026"))),
```

#### 2112. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23239` → after: `L23334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23334) · [Before (L23239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23239)

```diff
-                                   return null !== (re = ne.find((Qe => Qe.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === ee))) && void 0 !== re ? re : null
+                                   return null !== (et = Ut.find((pt => pt.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === tt))) && void 0 !== et ? et : null
```

#### 2113. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23243` → after: `L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23338) · [Before (L23243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23243)

```diff
-                                 const Ke = ne.filter((ee => ar(ee.where) === oe && new RegExp(`\\bapi\\.${je}\\s*\\(`).test(ee.line))),
+                                 const mt = Ut.filter((tt => me(tt.where) === kt && new RegExp(`\\bapi\\.${ht}\\s*\\(`).test(tt.line))),
```

#### 2114. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23251` → after: `L23346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23346) · [Before (L23251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23251)

```diff
-                               if (0 === pe.length || !QH.test(`${Pe}\n${me}`)) return null;
+                               if (0 === ot.length || !TZ.test(`${it}\n${qt}`)) return null;
```

#### 2115. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23256` → after: `L23351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23351) · [Before (L23256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23256)

```diff
-                                   if (null === je) return `${KH(ee)} ${KH(Qe)}`;
+                                   if (null === ht) return `${YZ(tt)} ${YZ(pt)}`;
```

#### 2116. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23258` → after: `L23353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23353) · [Before (L23258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23258)

```diff
-                                   return "" === le ? `${je[1]} ${KH(Qe)}` : `${je[1]} ${KH(Qe)} ${le}`
+                                   return "" === Lt ? `${ht[1]} ${YZ(pt)}` : `${ht[1]} ${YZ(pt)} ${Lt}`
```

#### 2117. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23262-L23263` → after: `L23357-L23358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23357-L23358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23357-L23358) · [Before (L23262-L23263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23262-L23263)

```diff
-                                 Ge = `${Ne.line.slice(0,Se.start)}${Va(ve,Se.quote)}${Ne.line.slice(Se.end)}`,
-                                 Fe = `Change your ${/\bwelcome\b/i.test(Ne.text)?`welcome message ("${oH(Ne.text)}")`:`"${oH(Ne.text)}" message in ${ar(Ne.where)}`} so it also says "${ce}".`,
+                                 Dt = `${Kt.line.slice(0,Yt.start)}${Ab(Qt,Yt.quote)}${Kt.line.slice(Yt.end)}`,
+                                 Mt = `Change your ${/\bwelcome\b/i.test(Kt.text)?`welcome message ("${QZ(Kt.text)}")`:`"${QZ(Kt.text)}" message in ${me(Kt.where)}`} so it also says "${It}".`,
```

#### 2118. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23272` → after: `L23367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23367) · [Before (L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23272)

```diff
-                                 newCode: [`${he}${Ge}`],
+                                 newCode: [`${Bt}${Dt}`],
```

#### 2119. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23280` → after: `L23375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23375) · [Before (L23280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23280)

```diff
-                                 null !== Qe && null !== le && (ee[Be] = `${Qe[0]}${le[1]}${Fe}`)
+                                 null !== pt && null !== Lt && (tt[lt] = `${pt[0]}${Lt[1]}${Mt}`)
```

#### 2120. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23298` → after: `L23393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23393) · [Before (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23298)

```diff
-                               const [, Me, ae, Re, ne, Ye] = le, re = (null !== (je = Qe.messages) && void 0 !== je ? je : []).find((ee => RH(ee.text) === RH(ne)));
+                               const [, Rt, At, bt, Ut, Gt] = Lt, et = (null !== (ht = pt.messages) && void 0 !== ht ? ht : []).find((tt => iZ(tt.text) === iZ(Ut)));
```

#### 2121. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23303` → after: `L23398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23398) · [Before (L23303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23303)

```diff
-                                 to: `${Me}${ae}hange your "${ne}" message in ${ar(re.where)} so it also says "${Re}"${Ye}`,
+                                 to: `${Rt}${At}hange your "${Ut}" message in ${me(et.where)} so it also says "${bt}"${Gt}`,
```

#### 2122. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23309` → after: `L23404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23404) · [Before (L23309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23309)

```diff
-                               mH = new RegExp(`\\b(?:the|your)\\s+(${[...NH,...PH].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                               XZ = new RegExp(`\\b(?:the|your)\\s+(${[...jZ,...lZ].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2123. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23338` → after: `L23433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23433) · [Before (L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23338)

```diff
-                               const le = null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.messageOrders) && void 0 !== je ? je : [];
+                               const Lt = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.messageOrders) && void 0 !== ht ? ht : [];
```

#### 2124. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23406` → after: `L23501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23501) · [Before (L23406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23406)

```diff
-                               return `(?:\\b${ee}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ee}s?\\b)`
+                               return `(?:\\b${tt}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${tt}s?\\b)`
```

#### 2125. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23451-L23453` → after: `L23546-L23548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23546-L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23546-L23548) · [Before (L23451-L23453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23451-L23453)

```diff
-                                 Re = `[\\w'\u2019-]+${ae}`,
-                                 ne = `(?:['\u2019]s)?${ae}(?:${Re}){0,${zH}}?`,
-                                 Ye = new RegExp(`(?:^|[^\\w-])${le}(?![\\w-])${ne}${Me}|${Me}${ne}(?:${Re})?${le}(?![\\w-])`, "i");
+                                 bt = `[\\w'\u2019-]+${At}`,
+                                 Ut = `(?:['\u2019]s)?${At}(?:${bt}){0,${yZ}}?`,
+                                 Gt = new RegExp(`(?:^|[^\\w-])${Lt}(?![\\w-])${Ut}${Rt}|${Rt}${Ut}(?:${bt})?${Lt}(?![\\w-])`, "i");
```

#### 2126. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23458-L23459` → after: `L23553-L23554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23553-L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23553-L23554) · [Before (L23458-L23459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23458-L23459)

```diff
-                               const je = new RegExp(`\\b(${Qe})\\s+\\d+`, "i").exec(ee);
-                               return null === je ? Qe : je[1]
+                               const ht = new RegExp(`\\b(${pt})\\s+\\d+`, "i").exec(tt);
+                               return null === ht ? pt : ht[1]
```

#### 2127. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23464` → after: `L23559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23559) · [Before (L23464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23464)

```diff
-                               return (null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.ordinals) && void 0 !== Qe ? Qe : []).filter((ee => /^[a-z]{3,20}$/.test(ee.thing)))
+                               return (null !== (pt = null === tt || void 0 === tt ? void 0 : tt.ordinals) && void 0 !== pt ? pt : []).filter((tt => /^[a-z]{3,20}$/.test(tt.thing)))
```

#### 2128. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23482` → after: `L23577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23577) · [Before (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23482)

```diff
-                                 const Qe = `${Ye.unit}\n${Ye.n}`;
+                                 const pt = `${Gt.unit}\n${Gt.n}`;
```

#### 2129. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23485-L23487` → after: `L23580-L23582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23580-L23582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23580-L23582) · [Before (L23485-L23487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23485-L23487)

```diff
-                                   re = new RegExp(`(?:^|[^\\w-])${tH}\\s+(?:the|your)\\s+${gH}$`, "i"),
-                                   oe = new RegExp(`${le}(?![\\w-])`, "gi"),
-                                   Ke = "final" === Ye.thing ? ` (${CH(ee,Ye.unit)} ${Ye.n})` : ` ${"round"===Ye.unit?"in":"on"} ${CH(ee,Ye.unit)} ${Ye.n}`,
+                                   et = new RegExp(`(?:^|[^\\w-])${vZ}\\s+(?:the|your)\\s+${nZ}$`, "i"),
+                                   kt = new RegExp(`${Lt}(?![\\w-])`, "gi"),
+                                   mt = "final" === Gt.thing ? ` (${zZ(tt,Gt.unit)} ${Gt.n})` : ` ${"round"===Gt.unit?"in":"on"} ${zZ(tt,Gt.unit)} ${Gt.n}`,
```

#### 2130. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23489-L23490` → after: `L23584-L23585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23584-L23585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23584-L23585) · [Before (L23489-L23490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23489-L23490)

```diff
-                                   Ae = new RegExp(`(?:^|[^\\d.,])${Ye.n}(?!\\d|[.,]\\d)`),
-                                   we = qH(Me, ae, oe, (0, Ia.o)("\\w-"));
+                                   Ot = new RegExp(`(?:^|[^\\d.,])${Gt.n}(?!\\d|[.,]\\d)`),
+                                   rt = HZ(Rt, At, kt, (0, zA.k)("\\w-"));
```

#### 2131. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23497` → after: `L23592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23592) · [Before (L23497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23497)

```diff
-                                 je.has(fe) || !re.test(me.slice(0, Ne)) || /^(?:['\u2019]s\b|-)/.test(me.slice(pe)) || Ae.test(me.slice(ce, ve)) || ie.test(me.slice(pe, ve)) || !BH.test(me.slice(pe)) || (Me[fe] = `${me.slice(0,pe)}${Ke}${me.slice(pe)}`, Re.push({
+                                 ht.has(ft) || !et.test(qt.slice(0, Kt)) || /^(?:['\u2019]s\b|-)/.test(qt.slice(ot)) || Ot.test(qt.slice(It, Qt)) || Tt.test(qt.slice(ot, Qt)) || !ZZ.test(qt.slice(ot)) || (Rt[ft] = `${qt.slice(0,ot)}${mt}${qt.slice(ot)}`, bt.push({
```

#### 2132. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23499` → after: `L23594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23594) · [Before (L23499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23499)

```diff
-                                   text: `${me.slice(Ne,pe)}${Ke}`
+                                   text: `${qt.slice(Kt,ot)}${mt}`
```

#### 2133. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23503` → after: `L23598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23598) · [Before (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23503)

```diff
-                                 markdown: 0 === Re.length ? ee : Me.join("\n"),
+                                 markdown: 0 === bt.length ? tt : Rt.join("\n"),
```

#### 2134. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23542` → after: `L23637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23637) · [Before (L23542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23542)

```diff
-                                 sections: ee.sections.map(((ee, Qe) => oe[Qe + 1] === ee.markdown ? ee : {
+                                 sections: tt.sections.map(((tt, pt) => kt[pt + 1] === tt.markdown ? tt : {
```

#### 2135. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23552` → after: `L23647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23647) · [Before (L23552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23552)

```diff
-                                 Me = null !== (je = null === ee || void 0 === ee ? void 0 : ee.ordinals) && void 0 !== je ? je : [],
+                                 Rt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.ordinals) && void 0 !== ht ? ht : [],
```

#### 2136. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23558` → after: `L23653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23653) · [Before (L23558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23558)

```diff
-                                   return `${Qe}\n${je}`
+                                   return `${pt}\n${ht}`
```

#### 2137. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23572` → after: `L23667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23667) · [Before (L23572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23572)

```diff
-                                 })).filter((ee => "final" !== ee)), oe = re.includes("boss") ? "boss" : null !== (Re = re[0]) && void 0 !== Re ? Re : null;
+                                 })).filter((tt => "final" !== tt)), kt = et.includes("boss") ? "boss" : null !== (bt = et[0]) && void 0 !== bt ? bt : null;
```

#### 2138. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23581` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23676) · [Before (L23581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23581)

```diff
-                                   const je = Ye ? `${Qe("your last")} ${ee}, ${Qe("with the")} ${oe}` : `${Qe("your")} ${oe} ${ee}`;
+                                   const ht = Gt ? `${pt("your last")} ${tt}, ${pt("with the")} ${kt}` : `${pt("your")} ${kt} ${tt}`;
```

#### 2139. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23587-L23588` → after: `L23682-L23683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23682-L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23682-L23683) · [Before (L23587-L23588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23587-L23588)

```diff
-                                   paren: `${Qe("your last")} ${ee}`,
-                                   inline: `${Qe("your last")} ${ee}`
+                                   paren: `${pt("your last")} ${tt}`,
+                                   inline: `${pt("your last")} ${tt}`
```

#### 2140. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23596-L23597` → after: `L23691-L23692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23691-L23692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23691-L23692) · [Before (L23596-L23597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23596-L23597)

```diff
-                               return 0 === Qe.size ? [...ee] : ee.map((ee => "string" !== typeof ee ? ee : ee.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ee, le, Me, ae) => {
-                                 const Re = `${le.toLowerCase()}\n${Me}`,
+                               return 0 === pt.size ? [...tt] : tt.map((tt => "string" !== typeof tt ? tt : tt.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((tt, Lt, Rt, At) => {
+                                 const bt = `${Lt.toLowerCase()}\n${Rt}`,
```

#### 2141. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23599` → after: `L23694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23694) · [Before (L23599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23599)

```diff
-                                 return void 0 === ne || je.has(Re) || null !== ae && void 0 !== ae && ae.includes("\u2192") ? ee : (je.add(Re), void 0 === ae ? `${le} ${Me} (${ne.paren})` : `${le} ${Me}, ${ne.inline}${ae}`)
+                                 return void 0 === Ut || ht.has(bt) || null !== At && void 0 !== At && At.includes("\u2192") ? tt : (ht.add(bt), void 0 === At ? `${Lt} ${Rt} (${Ut.paren})` : `${Lt} ${Rt}, ${Ut.inline}${At}`)
```

#### 2142. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23634` → after: `L23729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23729) · [Before (L23634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23634)

```diff
-                                 keep: (0, Ia.k)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                                 keep: (0, zA.h)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2143. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23695` → after: `L23790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23790) · [Before (L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23695)

```diff
-                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${je}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${je}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ee.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${ht}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${ht}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(tt.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2144. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23700` → after: `L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23795) · [Before (L23700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23700)

```diff
-                               return new RegExp(`(?:^|\\W)${ba(Qe)}(?![\\w])`).test(ee)
+                               return new RegExp(`(?:^|\\W)${SA(pt)}(?![\\w])`).test(tt)
```

#### 2145. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23736` → after: `L23831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23831) · [Before (L23736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23736)

```diff
-                                 } = re[0], ie = oe.split(".").pop(), Ae = /(?:ms|millis?)$/i.test(ie) || /\*\s*1000$/.test(Ke) ? eI(/ms$/i.test(ie) ? ie : `${ie}_MS`, Ke.trim()) : null, we = null === Ae ? null : /^[\d.]+/.exec(Ae)[0];
+                                 } = et[0], Tt = kt.split(".").pop(), Ot = /(?:ms|millis?)$/i.test(Tt) || /\*\s*1000$/.test(mt) ? mv(/ms$/i.test(Tt) ? Tt : `${Tt}_MS`, mt.trim()) : null, rt = null === Ot ? null : /^[\d.]+/.exec(Ot)[0];
```

#### 2146. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23747` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23842) · [Before (L23747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23747)

```diff
-                                     return `${ee} (\`${oe}${ae?"":` = ${Ke.trim()}${null===Ae?"":` // ${Ae}`}`}\`)`
+                                     return `${tt} (\`${kt}${At?"":` = ${mt.trim()}${null===Ot?"":` // ${Ot}`}`}\`)`
```

#### 2147. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23758` → after: `L23853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23853) · [Before (L23758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23758)

```diff
-                                 const le = null !== (je = ee.calls) && void 0 !== je ? je : null;
+                                 const Lt = null !== (ht = tt.calls) && void 0 !== ht ? ht : null;
```

#### 2148. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23830` → after: `L23925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23925) · [Before (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23830)

```diff
-                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ee}\\b(?!\\s*-)`, "i"),
+                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${tt}\\b(?!\\s*-)`, "i"),
```

#### 2149. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23840` → after: `L23935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23935) · [Before (L23840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23840)

```diff
-                                     return [/^[A-Z]/.test(le) ? `${re[0].toUpperCase()}${re.slice(1)}` : re, ...Me, ae].join(" ")
+                                     return [/^[A-Z]/.test(Lt) ? `${et[0].toUpperCase()}${et.slice(1)}` : et, ...Rt, At].join(" ")
```

#### 2150. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23848` → after: `L23943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23943) · [Before (L23848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23848)

```diff
-                             function as(ee, Qe) {
+                             function fy(tt, pt) {
```

#### 2151. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23862` → after: `L23957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23957) · [Before (L23862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23862)

```diff
-                                   return [`\`${Qe}\``, `${Qe}:`, `"${Qe}"`, `${Qe} event`]
+                                   return [`\`${pt}\``, `${pt}:`, `"${pt}"`, `${pt} event`]
```

#### 2152. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23870` → after: `L23965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23965) · [Before (L23870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23870)

```diff
-                                 rewrite: ee => `${ee} (logged as \`${Re}\`)`
+                                 rewrite: tt => `${tt} (logged as \`${bt}\`)`
```

#### 2153. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23878` → after: `L23973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23973) · [Before (L23878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23878)

```diff
-                                 rewrite: ee => `${ee} (logged as \`${ne}\`)`
+                                 rewrite: tt => `${tt} (logged as \`${Ut}\`)`
```

#### 2154. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23898` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L23993) · [Before (L23898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23898)

```diff
-                                     return Qe.includes(le) ? `${je} (logged as \`${ee}: ${le}\`)` : null
+                                     return pt.includes(Lt) ? `${ht} (logged as \`${tt}: ${Lt}\`)` : null
```

#### 2155. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23916` → after: `L24011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24011) · [Before (L23916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23916)

```diff
-                                 if (null !== ne && ne !== le[0]) return `${ee.slice(0,Me)}${ne}${ee.slice(ae)}`
+                                 if (null !== Ut && Ut !== Lt[0]) return `${tt.slice(0,Rt)}${Ut}${tt.slice(At)}`
```

#### 2156. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L23967-L23971` → after: `L24062-L24066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24062-L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24062-L24066) · [Before (L23967-L23971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L23967-L23971)

```diff
-                               rs = new RegExp(String.raw`(${Ys})\s*,\s*(${Ys})\s*,\s*(${Ys})(?![\w.])`, "g"),
-                               os = (0, Ia.o)("\\w."),
-                               Ks = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${Ys}|x)(\s*,\s*)(${Ys}|y)(\s*,\s*)(${Ys}|z)(\s*\]?\s*\))`, "g"),
-                               is = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${Ys}|x)(\s*,\s*)(${Ys}|y)(\s*,\s*)(${Ys}|z)(\s*\]?\s*,)`, "g"),
-                               As = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${Ys})\s*,\s*(${Ys})\s*,\s*(${Ys})\s*\]`),
+                               oy = new RegExp(String.raw`(${qy})\s*,\s*(${qy})\s*,\s*(${qy})(?![\w.])`, "g"),
+                               Iy = (0, zA.k)("\\w."),
+                               Qy = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${qy}|x)(\s*,\s*)(${qy}|y)(\s*,\s*)(${qy}|z)(\s*\]?\s*\))`, "g"),
+                               Yy = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${qy}|x)(\s*,\s*)(${qy}|y)(\s*,\s*)(${qy}|z)(\s*\]?\s*,)`, "g"),
+                               By = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${qy})\s*,\s*(${qy})\s*,\s*(${qy})\s*\]`),
```

#### 2157. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24003` → after: `L24098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24098) · [Before (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24003)

```diff
-                                     const ae = null !== (Me = je.get(ee)) && void 0 !== Me ? Me : new Map;
+                                     const At = null !== (Rt = ht.get(tt)) && void 0 !== Rt ? Rt : new Map;
```

#### 2158. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24018` → after: `L24113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24113) · [Before (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24018)

```diff
-                                   for (const ae of [...ee.callbacks, ...null !== (je = ee.functions) && void 0 !== je ? je : []]) {
+                                   for (const At of [...tt.callbacks, ...null !== (ht = tt.functions) && void 0 !== ht ? ht : []]) {
```

#### 2159. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24041` → after: `L24136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24136) · [Before (L24041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24041)

```diff
-                                     of [...null !== (le = ee.messages) && void 0 !== le ? le : [], ...null !== (Me = ee.calls) && void 0 !== Me ? Me : []]) {
+                                     of [...null !== (Lt = tt.messages) && void 0 !== Lt ? Lt : [], ...null !== (Rt = tt.calls) && void 0 !== Rt ? Rt : []]) {
```

#### 2160. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24050` → after: `L24145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24145) · [Before (L24050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24050)

```diff
-                                     text: `${ae.name} = ${ae.value}`,
+                                     text: `${At.name} = ${At.value}`,
```

#### 2161. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24066` → after: `L24161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24161) · [Before (L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24066)

```diff
-                                     test: `${null!==Re&&void 0!==Re?Re:""} ${Me.slice(0,ee.index)}`,
+                                     test: `${null!==bt&&void 0!==bt?bt:""} ${Rt.slice(0,tt.index)}`,
```

#### 2162. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24070` → after: `L24165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24165) · [Before (L24070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24070)

```diff
-                                     test: `${null!==Re&&void 0!==Re?Re:""} ${je[1]}`,
+                                     test: `${null!==bt&&void 0!==bt?bt:""} ${ht[1]}`,
```

#### 2163. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24076` → after: `L24171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24171) · [Before (L24076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24076)

```diff
-                                 le(re ? hs(Ye.test, !1) : null !== oe && void 0 !== oe ? oe : hs(ae, !1), Ye.position, ae)
+                                 Lt(et ? uy(Gt.test, !1) : null !== kt && void 0 !== kt ? kt : uy(At, !1), Gt.position, At)
```

#### 2164. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24094-L24096` → after: `L24189-L24191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24189-L24191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24189-L24191) · [Before (L24094-L24096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24094-L24096)

```diff
-                                     if (null === ee || "" === ee[1] || !new RegExp(`^${Ys}$`).test(Re)) continue;
-                                     const ne = null !== (le = Qe.get(ee[1])) && void 0 !== le ? le : {};
-                                     ne[ee[2].toLowerCase()] = Re, Qe.set(ee[1], ne), je.set(ee[1], [...null !== (Me = je.get(ee[1])) && void 0 !== Me ? Me : [], ae])
+                                     if (null === tt || "" === tt[1] || !new RegExp(`^${qy}$`).test(bt)) continue;
+                                     const Ut = null !== (Lt = pt.get(tt[1])) && void 0 !== Lt ? Lt : {};
+                                     Ut[tt[2].toLowerCase()] = bt, pt.set(tt[1], Ut), ht.set(tt[1], [...null !== (Rt = ht.get(tt[1])) && void 0 !== Rt ? Rt : [], At])
```

#### 2165. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24129-L24131` → after: `L24224-L24226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24224-L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24224-L24226) · [Before (L24129-L24131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24129-L24131)

```diff
-                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ee}\b|\{[^}]*\b${ee}\b|${ee}\b)|\(([^()]*\b)?${ee}\b[^()]*\)\s*=>`).test(Qe)) return !0;
-                               const Ye = new Set(null !== (Me = je.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Me ? Me : []),
-                                 re = [...null !== (ae = le.messages) && void 0 !== ae ? ae : [], ...null !== (Re = le.calls) && void 0 !== Re ? Re : []].flatMap((ee => {
+                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${tt}\b|\{[^}]*\b${tt}\b|${tt}\b)|\(([^()]*\b)?${tt}\b[^()]*\)\s*=>`).test(pt)) return !0;
+                               const Gt = new Set(null !== (Rt = ht.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Rt ? Rt : []),
+                                 et = [...null !== (At = Lt.messages) && void 0 !== At ? At : [], ...null !== (bt = Lt.calls) && void 0 !== bt ? bt : []].flatMap((tt => {
```

#### 2166. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24138` → after: `L24233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24233) · [Before (L24138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24138)

```diff
-                               return [...le.callbacks, ...null !== (ne = le.functions) && void 0 !== ne ? ne : []].some((Qe => {
+                               return [...Lt.callbacks, ...null !== (Ut = Lt.functions) && void 0 !== Ut ? Ut : []].some((pt => {
```

#### 2167. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24140` → after: `L24235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24235) · [Before (L24140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24140)

```diff
-                                 return (Ye.has(Qe.name) || re.includes(Qe.name)) && ((null !== (je = Qe.params) && void 0 !== je ? je : []).includes(ee) || (null !== (le = null === (Me = Qe.body) || void 0 === Me ? void 0 : Me.locals) && void 0 !== le ? le : []).includes(ee))
+                                 return (Gt.has(pt.name) || et.includes(pt.name)) && ((null !== (ht = pt.params) && void 0 !== ht ? ht : []).includes(tt) || (null !== (Lt = null === (Rt = pt.body) || void 0 === Rt ? void 0 : Rt.locals) && void 0 !== Lt ? Lt : []).includes(tt))
```

#### 2168. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24168` → after: `L24263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24263) · [Before (L24168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24168)

```diff
-                                 const je = [...ee.matchAll(new RegExp(String.raw`\b${ZC}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ee => {
+                                 const ht = [...tt.matchAll(new RegExp(String.raw`\b${bn}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((tt => {
```

#### 2169. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24196` → after: `L24291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24291) · [Before (L24196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24196)

```diff
-                               for (const Pe of null !== (we = null === Me || void 0 === Me ? void 0 : Me.codeLines) && void 0 !== we ? we : []) {
+                               for (const it of null !== (rt = null === Rt || void 0 === Rt ? void 0 : Rt.codeLines) && void 0 !== rt ? rt : []) {
```

#### 2170. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24217-L24220` → after: `L24312-L24315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24312-L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24312-L24315) · [Before (L24217-L24220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24217-L24220)

```diff
-                               const Me = new RegExp(String.raw`\bthe\s+(?:${le.join("|")})\b`, "gi");
-                               return ee.replace(Qe ? Ss : vs, (ee => ee.replace(Me, (ee => {
-                                 const Qe = `the ${je}`;
-                                 return ee === ee.toUpperCase() ? Qe.toUpperCase() : /^The/.test(ee) ? `T${Qe.slice(1)}` : Qe
+                               const Rt = new RegExp(String.raw`\bthe\s+(?:${Lt.join("|")})\b`, "gi");
+                               return tt.replace(pt ? Wy : dy, (tt => tt.replace(Rt, (tt => {
+                                 const pt = `the ${ht}`;
+                                 return tt === tt.toUpperCase() ? pt.toUpperCase() : /^The/.test(tt) ? `T${pt.slice(1)}` : pt
```

#### 2171. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24254` → after: `L24349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24349) · [Before (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24254)

```diff
-                                 fe = zs(ie.code, null !== (Me = ie.where) && void 0 !== Me ? Me : "", Ae, Qe, je, le, ae);
+                                 ft = Zy(Tt.code, null !== (Rt = Tt.where) && void 0 !== Rt ? Rt : "", Ot, pt, ht, Lt, At);
```

#### 2172. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24260` → after: `L24355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24355) · [Before (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24260)

```diff
-                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(Qe=arguments.length<=2?void 0:arguments[2])&&void 0!==Qe?Qe:""}${je}${arguments.length<=4?void 0:arguments[4]}${le}${arguments.length<=6?void 0:arguments[6]}${Me}${arguments.length<=8?vo … [truncated]
+                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(pt=arguments.length<=2?void 0:arguments[2])&&void 0!==pt?pt:""}${ht}${arguments.length<=4?void 0:arguments[4]}${Lt}${arguments.length<=6?void 0:arguments[6]}${Rt}${arguments.length<=8?vo … [truncated]
```

#### 2173. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24281` → after: `L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24376) · [Before (L24281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24281)

```diff
-                                 const ee = [...Qe.playerText, ...(null !== (Pe = Qe.messages) && void 0 !== Pe ? Pe : []).map((ee => {
+                                 const tt = [...pt.playerText, ...(null !== (it = pt.messages) && void 0 !== it ? it : []).map((tt => {
```

#### 2174. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24286-L24287` → after: `L24381-L24382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24381-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24381-L24382) · [Before (L24286-L24287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24286-L24287)

```diff
-                                   })), null !== (me = null === je || void 0 === je ? void 0 : je.gameText) && void 0 !== me ? me : ""].join("\n"),
-                                   le = ["exit", "finish line", "finish"].filter((Qe => !new RegExp(`\\b${Qe.split(" ")[0]}`, "i").test(ee)));
+                                   })), null !== (qt = null === ht || void 0 === ht ? void 0 : ht.gameText) && void 0 !== qt ? qt : ""].join("\n"),
+                                   Lt = ["exit", "finish line", "finish"].filter((pt => !new RegExp(`\\b${pt.split(" ")[0]}`, "i").test(tt)));
```

#### 2175. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24297` → after: `L24392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24392) · [Before (L24297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24297)

```diff
-                               return 0 === we.length ? Re : {
+                               return 0 === rt.length ? bt : {
```

#### 2176. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24302` → after: `L24397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24397) · [Before (L24302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24302)

```diff
-                             const Us = (0, Ia.o)("\\w");
+                             const wy = (0, zA.k)("\\w");
```

#### 2177. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24318` → after: `L24413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24413) · [Before (L24318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24318)

```diff
-                                 ne = null !== Re && Re.length >= 3 && !/^-?\d+$/.test(Re) ? Re : null,
+                                 Ut = null !== bt && bt.length >= 3 && !/^-?\d+$/.test(bt) ? bt : null,
```

#### 2178. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24320-L24322` → after: `L24415-L24417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24415-L24417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24415-L24417) · [Before (L24320-L24322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24320-L24322)

```diff
-                                 re = null !== (Qe = null === (je = /(?:^|\s|:)(-?\d+)$/.exec(ee)) || void 0 === je ? void 0 : je[1]) && void 0 !== Qe ? Qe : null,
-                                 oe = null === re ? "" : `|([A-Za-z][\\w-]*)\\s+${ba(re)}(?![\\w]|\\.\\d)`,
-                                 Ke = `(${Ye.join("|")})(?![\\w])${oe}`,
+                                 et = null !== (pt = null === (ht = /(?:^|\s|:)(-?\d+)$/.exec(tt)) || void 0 === ht ? void 0 : ht[1]) && void 0 !== pt ? pt : null,
+                                 kt = null === et ? "" : `|([A-Za-z][\\w-]*)\\s+${SA(et)}(?![\\w]|\\.\\d)`,
+                                 mt = `(${Gt.join("|")})(?![\\w])${kt}`,
```

#### 2179. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24328-L24329` → after: `L24423-L24424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24423-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24423-L24424) · [Before (L24328-L24329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24328-L24329)

```diff
-                                   atStart: new RegExp(`^(?:${Ke})`, "i"),
-                                   anywhere: new RegExp(`(?:${Ke})`, "gi")
+                                   atStart: new RegExp(`^(?:${mt})`, "i"),
+                                   anywhere: new RegExp(`(?:${mt})`, "gi")
```

#### 2180. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24392` → after: `L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24487) · [Before (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24392)

```diff
-                               for (const je of (0, Ia.g)(ee, Xs, (0, Ia.o)("\\w.,"))) {
+                               for (const ht of (0, zA.g)(tt, hN, (0, zA.k)("\\w.,"))) {
```

#### 2181. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24429` → after: `L24524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24524) · [Before (L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24429)

```diff
-                               }(Qe, ee)))))) && void 0 !== Me ? Me : null : 1 === je.length && eb.test(Qe) ? je[0] : null
+                               }(pt, tt)))))) && void 0 !== Rt ? Rt : null : 1 === ht.length && eN.test(pt) ? ht[0] : null
```

#### 2182. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24462` → after: `L24557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24557) · [Before (L24462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24462)

```diff
-                               return null !== Qe.word && null !== ee.number && Hs(Qe.word, ee) ? `${Qe.word} ${ee.number}` : Qe.isValue && null !== ee.value ? ee.value : ee.plain
+                               return null !== pt.word && null !== tt.number && ay(pt.word, tt) ? `${pt.word} ${tt.number}` : pt.isValue && null !== tt.value ? tt.value : tt.plain
```

#### 2183. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24475` → after: `L24570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24570) · [Before (L24475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24475)

```diff
-                               const Re = null === Qe.to.number ? null : new RegExp(`^${ba(Qe.to.number)}(?![\\w]|\\.\\d)`).exec(Me);
+                               const bt = null === pt.to.number ? null : new RegExp(`^${SA(pt.to.number)}(?![\\w]|\\.\\d)`).exec(Rt);
```

#### 2184. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24529` → after: `L24624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24624) · [Before (L24529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24529)

```diff
-                                   Te = null !== (Ye = null !== (re = Qb(Le, ce, ze)) && void 0 !== re ? re : Qb(Le, ce, fb(ze, ge))) && void 0 !== Ye ? Ye : te && 1 === ze.length && 0 === us(Le).length ? ze[0] : null;
+                                   dt = null !== (Gt = null !== (et = kN(st, It, Xt)) && void 0 !== et ? et : kN(st, It, DN(Xt, Ct))) && void 0 !== Gt ? Gt : jt && 1 === Xt.length && 0 === bN(st).length ? Xt[0] : null;
```

#### 2185. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24539-L24540` → after: `L24634-L24635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24634-L24635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24634-L24635) · [Before (L24539-L24540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24539-L24540)

```diff
-                                 })), Je = Kb(ob(null === we || void 0 === we ? void 0 : we.toLowerCase(), fe, Ne), le), We = me + Ae.indexOf(Ne) - (null !== (oe = null === Se || void 0 === Se || null === (Ke = Se[1]) || void 0 === Ke ? void 0 : Ke.length) && void 0 !== oe ? oe :  … [truncated]
-                                 let Ce = `${Je} `,
+                                 })), Pt = IN(oN(null === rt || void 0 === rt ? void 0 : rt.toLowerCase(), ft, Kt), Lt), gt = qt + Ot.indexOf(Kt) - (null !== (kt = null === Yt || void 0 === Yt || null === (mt = Yt[1]) || void 0 === mt ? void 0 : mt.length) && void 0 !== kt ? kt :  … [truncated]
+                                 let Ft = `${Pt} `,
```

#### 2186. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24543` → after: `L24638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24638) · [Before (L24543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24543)

```diff
-                                 if (null !== qe) Ce = `${Je} ${qe.text} after ${Fe.slice(0,Ue.length)}`, ye = pe + Ge.length + Ue.length + qe.length, Ie = ye;
+                                 if (null !== ut) Ft = `${Pt} ${ut.text} after ${Mt.slice(0,Wt.length)}`, nt = ot + Dt.length + Wt.length + ut.length, vt = nt;
```

#### 2187. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24550` → after: `L24645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24645) · [Before (L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24550)

```diff
-                                     Ce = `${Je} ${Qe.slice(je[0].length,je[0].length+le.length)} after ${ee}`, ye = pe + ee.length + je[0].length + le.length, Ie = ye
+                                     Ft = `${Pt} ${pt.slice(ht[0].length,ht[0].length+Lt.length)} after ${tt}`, nt = ot + tt.length + ht[0].length + Lt.length, vt = nt
```

#### 2188. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24553` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24648) · [Before (L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24553)

```diff
-                                     Ce = `${Je} ${/^[a-z][a-z_]*$/.test(ee)&&new RegExp(`\\bthe\\s+${ba(ee)}\\b`,"i").test(Le)?"the ":""}${ee} after `, ye = pe
+                                     Ft = `${Pt} ${/^[a-z][a-z_]*$/.test(tt)&&new RegExp(`\\bthe\\s+${SA(tt)}\\b`,"i").test(st)?"the ":""}${tt} after `, nt = ot
```

#### 2189. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24579` → after: `L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24674) · [Before (L24579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24579)

```diff
-                                     Se = null === pe ? Qb(Ne, me, ce) : null !== (Ye = Qe.find((ee => ve.some((Qe => Ds(Qe, ee)))))) && void 0 !== Ye ? Ye : null;
+                                     Yt = null === ot ? kN(Kt, qt, It) : null !== (Gt = pt.find((tt => Qt.some((pt => GN(pt, tt)))))) && void 0 !== Gt ? Gt : null;
```

#### 2190. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24582-L24584` → after: `L24677-L24679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24677-L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24677-L24679) · [Before (L24582-L24584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24582-L24584)

```diff
-                                     Ge = /[_:]/.test(Se.to.plain) ? `\`${Se.step.to}\`` : Se.to.plain,
-                                     Fe = `${Kb(ob(void 0,void 0,Ae),le)} ${null===he?Ge:ib(Se.to,he)}`,
-                                     ge = we - (null !== (re = null === pe || void 0 === pe || null === (oe = pe[1]) || void 0 === oe ? void 0 : oe.length) && void 0 !== re ? re : 0);
+                                     Dt = /[_:]/.test(Yt.to.plain) ? `\`${Yt.step.to}\`` : Yt.to.plain,
+                                     Mt = `${IN(oN(void 0,void 0,Ot),Lt)} ${null===Bt?Dt:QN(Yt.to,Bt)}`,
+                                     Ct = rt - (null !== (et = null === ot || void 0 === ot || null === (kt = ot[1]) || void 0 === kt ? void 0 : kt.length) && void 0 !== et ? et : 0);
```

#### 2191. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24621` → after: `L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24716) · [Before (L24621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24621)

```diff
-                                     Ke = pb.test((0, Ia.x)((0, Ia.x)(Ye, Me.to.anywhere, Us, qs), Me.from.anywhere, Us, qs));
+                                     mt = lN.test((0, zA.v)((0, zA.v)(Gt, Rt.to.anywhere, wy, xy), Rt.from.anywhere, wy, xy));
```

#### 2192. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24648` → after: `L24743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24743) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24648)

```diff
-                               return `${(je>hb/2?Qe.slice(0,je):Qe).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                               return `${(ht>WN/2?pt.slice(0,ht):pt).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2193. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24672` → after: `L24767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24767) · [Before (L24672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24672)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${gb}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${gN}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
```

#### 2194. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24684` → after: `L24779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24779) · [Before (L24684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24684)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Fb}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${gb}(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${PN}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${gN}(?!\w)\s*`, "i"),
```

#### 2195. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24696` → after: `L24791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24791) · [Before (L24696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24696)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fb}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Fb}dies?)(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${PN}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${PN}dies?)(?!\w)\s*`, "i"),
```

#### 2196. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24709` → after: `L24804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24804) · [Before (L24709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24709)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Fb}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${PN}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2197. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24721` → after: `L24816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24816) · [Before (L24721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24721)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fb}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${PN}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2198. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24733` → after: `L24828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24828) · [Before (L24733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24733)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Fb}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${PN}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2199. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24743` → after: `L24838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24838) · [Before (L24743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24743)

```diff
-                               return /[|&?=<>!,]/.test(Qe) ? `(${Qe})` : Qe
+                               return /[|&?=<>!,]/.test(pt) ? `(${pt})` : pt
```

#### 2200. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24749` → after: `L24844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24844) · [Before (L24749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24749)

```diff
-                               return null !== (Qe = null !== (je = null === (le = /^(.+)\.toString\(\)$/.exec(ae)) || void 0 === le ? void 0 : le[1]) && void 0 !== je ? je : null === (Me = /^String\((.+)\)$/.exec(ae)) || void 0 === Me ? void 0 : Me[1]) && void 0 !== Qe ? Qe : ee
+                               return null !== (pt = null !== (ht = null === (Lt = /^(.+)\.toString\(\)$/.exec(At)) || void 0 === Lt ? void 0 : Lt[1]) && void 0 !== ht ? ht : null === (Rt = /^String\((.+)\)$/.exec(At)) || void 0 === Rt ? void 0 : Rt[1]) && void 0 !== pt ? pt : tt
```

#### 2201. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24759` → after: `L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24854) · [Before (L24759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24759)

```diff
-                                 return "literal" in je && new RegExp(String.raw`\b${Qe}\s*[:#]?\s*$`, "i").test(je.literal) && void 0 !== Me && "code" in Me
+                                 return "literal" in ht && new RegExp(String.raw`\b${pt}\s*[:#]?\s*$`, "i").test(ht.literal) && void 0 !== Rt && "code" in Rt
```

#### 2202. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24784` → after: `L24879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24879) · [Before (L24784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24784)

```diff
-                               if (Wy(Me) && /\p{L}{2}/u.test(Me)) return `"${tb(Me)}"`;
+                               if (cn(Rt) && /\p{L}{2}/u.test(Rt)) return `"${FN(Rt)}"`;
```

#### 2203. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24788` → after: `L24883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24883) · [Before (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24788)

```diff
-                               }(ae) ? `\`${ae}\`` : null
+                               }(At) ? `\`${At}\`` : null
```

#### 2204. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24793` → after: `L24888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24888) · [Before (L24793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24793)

```diff
-                               const Me = (null !== (le = ee.messages) && void 0 !== le ? le : []).filter((ee => Qe.isMessage(ee) && (null === je || Bb(ee.where).includes(je)))),
+                               const Rt = (null !== (Lt = tt.messages) && void 0 !== Lt ? Lt : []).filter((tt => pt.isMessage(tt) && (null === ht || nN(tt.where).includes(ht)))),
```

#### 2205. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24815` → after: `L24910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24910) · [Before (L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24815)

```diff
-                                               '"' === Re || "'" === Re ? le = Re : "([{".includes(Re) ? je++ : ")]}".includes(Re) ? je-- : "+" === Re && 0 === je && (Qe.push(ee.slice(Me, ae).trim()), Me = ae + 1)
+                                               '"' === bt || "'" === bt ? Lt = bt : "([{".includes(bt) ? ht++ : ")]}".includes(bt) ? ht-- : "+" === bt && 0 === ht && (pt.push(tt.slice(Rt, At).trim()), Rt = At + 1)
```

#### 2206. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24818` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24913) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24818)

```diff
-                                           return Qe.push(ee.slice(Me).trim()), Qe.every((ee => "" !== ee)) ? Qe : null
+                                           return pt.push(tt.slice(Rt).trim()), pt.every((tt => "" !== tt)) ? pt : null
```

#### 2207. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24826-L24827` → after: `L24921-L24922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24921-L24922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24921-L24922) · [Before (L24826-L24827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24826-L24827)

```diff
-                                         }))) && void 0 !== Qe ? Qe : null
-                                       }(null !== (je = null === le || void 0 === le ? void 0 : le[1]) && void 0 !== je ? je : Qe);
+                                         }))) && void 0 !== pt ? pt : null
+                                       }(null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt[1]) && void 0 !== ht ? ht : pt);
```

#### 2208. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24839` → after: `L24934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24934) · [Before (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24839)

```diff
-                                   } = Re[0], oe = le.indexOf(ne, Me[0].length), Ke = null !== (Qe = null === (je = /["']/.exec(ne)) || void 0 === je ? void 0 : je[0]) && void 0 !== Qe ? Qe : '"';
+                                   } = bt[0], kt = Lt.indexOf(Ut, Rt[0].length), mt = null !== (pt = null === (ht = /["']/.exec(Ut)) || void 0 === ht ? void 0 : ht[0]) && void 0 !== pt ? pt : '"';
```

#### 2209. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24858` → after: `L24953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24953) · [Before (L24858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24858)

```diff
-                               return new Set([...ee.callbacks, ...null !== (Qe = ee.functions) && void 0 !== Qe ? Qe : []].map((ee => {
+                               return new Set([...tt.callbacks, ...null !== (pt = tt.functions) && void 0 !== pt ? pt : []].map((tt => {
```

#### 2210. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24873` → after: `L24968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24968) · [Before (L24873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24873)

```diff
-                               if (null === le || null === Me || FI.test(null !== (je = Me[1]) && void 0 !== je ? je : "") || bb.test(le.text)) return null;
+                               if (null === Lt || null === Rt || Fv.test(null !== (ht = Rt[1]) && void 0 !== ht ? ht : "") || SN.test(Lt.text)) return null;
```

#### 2211. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24888` → after: `L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24983) · [Before (L24888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24888)

```diff
-                                   const Me = null !== (Qe = null === (je = ee.ideaPlace) || void 0 === je ? void 0 : je.exec(Re)) && void 0 !== Qe ? Qe : null;
+                                   const Rt = null !== (pt = null === (ht = tt.ideaPlace) || void 0 === ht ? void 0 : ht.exec(bt)) && void 0 !== pt ? pt : null;
```

#### 2212. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24891` → after: `L24986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R24986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L24986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L24986) · [Before (L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24891)

```diff
-                                     number: null !== (le = Me[1]) && void 0 !== le ? le : null,
+                                     number: null !== (Lt = Rt[1]) && void 0 !== Lt ? Lt : null,
```

#### 2213. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24909-L24911` → after: `L25004-L25006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25004-L25006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25004-L25006) · [Before (L24909-L24911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24909-L24911)

```diff
-                               const fe = null === ie ? "" : `at ${Ke.numberWord} ${ie} `,
-                                 Ne = `hange your ${Ke.noun} message (${we}) so ${fe}it also ${re.verb} ${re.after}`;
-                               return `${le.head}${/^[A-Z]/.test(le.text)?"C":"c"}${Ne}`
+                               const ft = null === Tt ? "" : `at ${mt.numberWord} ${Tt} `,
+                                 Kt = `hange your ${mt.noun} message (${rt}) so ${ft}it also ${et.verb} ${et.after}`;
+                               return `${Lt.head}${/^[A-Z]/.test(Lt.text)?"C":"c"}${Kt}`
```

#### 2214. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24971` → after: `L25066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25066) · [Before (L24971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24971)

```diff
-                                     player: "broadcastMessage" === ae[3] ? null : null !== (Qe = Re[0]) && void 0 !== Qe ? Qe : null,
+                                     player: "broadcastMessage" === At[3] ? null : null !== (pt = bt[0]) && void 0 !== pt ? pt : null,
```

#### 2215. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24973` → after: `L25068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25068) · [Before (L24973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24973)

```diff
-                                     condition: null !== (je = ae[2]) && void 0 !== je ? je : null,
+                                     condition: null !== (ht = At[2]) && void 0 !== ht ? ht : null,
```

#### 2216. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L24982-L24983` → after: `L25077-L25078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25077-L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25077-L25078) · [Before (L24982-L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L24982-L24983)

```diff
-                                   const le = null === ee.mention ? "join" === ee.kind && "onPlayerJoin" === fe : ee.mention.test(Ne),
-                                     Me = (null !== (je = Qe.messages) && void 0 !== je ? je : []).filter((Qe => ee.isMessage(Qe) && Bb(Qe.where).includes(fe)));
+                                   const Lt = null === tt.mention ? "join" === tt.kind && "onPlayerJoin" === ft : tt.mention.test(Kt),
+                                     Rt = (null !== (ht = pt.messages) && void 0 !== ht ? ht : []).filter((pt => tt.isMessage(pt) && nN(pt.where).includes(ft)));
```

#### 2217. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25007-L25008` → after: `L25102-L25103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25102-L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25102-L25103) · [Before (L25007-L25008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25007-L25008)

```diff
-                                 Fe = null !== pe.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${pe.numberWord}s?\b`, "i").test(Ne),
-                                 ge = null === pe.numberWord || Fe ? new Set : new Set(Xa(Ne).filter((ee => !/\d\s*%/.test(ee))).flatMap((ee => [...ee.matchAll(new RegExp(String.raw`\b${pe.numberWord}\s*:?\s*(\d{1,3})\b${gb}`, "gi"))].map((ee => ee[1])))));
+                                 Mt = null !== ot.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${ot.numberWord}s?\b`, "i").test(Kt),
+                                 Ct = null === ot.numberWord || Mt ? new Set : new Set(hb(Kt).filter((tt => !/\d\s*%/.test(tt))).flatMap((tt => [...tt.matchAll(new RegExp(String.raw`\b${ot.numberWord}\s*:?\s*(\d{1,3})\b${gN}`, "gi"))].map((tt => tt[1])))));
```

#### 2218. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25010` → after: `L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25105) · [Before (L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25010)

```diff
-                               const te = null !== (je = null === Ge || void 0 === Ge ? void 0 : Ge[2]) && void 0 !== je ? je : 1 === ge.size ? [...ge][0] : null;
+                               const jt = null !== (ht = null === Dt || void 0 === Dt ? void 0 : Dt[2]) && void 0 !== ht ? ht : 1 === Ct.size ? [...Ct][0] : null;
```

#### 2219. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25019` → after: `L25114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25114) · [Before (L25019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25019)

```diff
-                               })) && xb.test(ee), Ue = null !== (le = pe.mention) && void 0 !== le ? le : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                               })) && Lw.test(tt), Wt = null !== (Lt = ot.mention) && void 0 !== Lt ? Lt : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2220. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25023-L25025` → after: `L25118-L25120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25118-L25120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25118-L25120) · [Before (L25023-L25025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25023-L25025)

```diff
-                                     je = null === Qe ? ee : ee.slice(Qe[0].length),
-                                     le = (null === Qe ? (0, Ia.z)(je, /\s+(?=[A-Z`"])/g, (0, Ia.v)(".!?")) : [je]).some((ee => {
-                                       const Qe = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ee) ? `${qe} ${ee}` : ee;
+                                     ht = null === pt ? tt : tt.slice(pt[0].length),
+                                     Lt = (null === pt ? (0, zA.w)(ht, /\s+(?=[A-Z`"])/g, (0, zA.r)(".!?")) : [ht]).some((tt => {
+                                       const pt = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(tt) ? `${ut} ${tt}` : tt;
```

#### 2221. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25039` → after: `L25134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25134) · [Before (L25039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25039)

```diff
-                                       literal: `${le}${/[.!?]$/.test(le)||""===le?" ":". "}${Qe}`
+                                       literal: `${Lt}${/[.!?]$/.test(Lt)||""===Lt?" ":". "}${pt}`
```

#### 2222. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25043` → after: `L25138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25138) · [Before (L25043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25043)

```diff
-                                     literal: `. ${Qe}`
+                                     literal: `. ${pt}`
```

#### 2223. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25056-L25057` → after: `L25151-L25152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25151-L25152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25151-L25152) · [Before (L25056-L25057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25056-L25057)

```diff
-                                 Ie = `${ze.line.slice(0,ze.start)}${ze.isList?`[${ye}]`:ye}${ze.line.slice(ze.end)}`,
-                                 He = null === te ? Ae.map((ee => ee === we.line ? `${we.indent}${Ie}` : ee)) : [`${we.indent}if (${null!==(Me=null===(ae=we.condition)||void 0===ae?void 0:ae.trim())&&void 0!==Me?Me:`${Tb(Ub(he))} === ${te}`}) ${Ie}`, `${we.indent}else ${ze.line}`] … [truncated]
+                                 vt = `${Xt.line.slice(0,Xt.start)}${Xt.isList?`[${nt}]`:nt}${Xt.line.slice(Xt.end)}`,
+                                 Zt = null === jt ? Ot.map((tt => tt === rt.line ? `${rt.indent}${vt}` : tt)) : [`${rt.indent}if (${null!==(Rt=null===(At=rt.condition)||void 0===At?void 0:At.trim())&&void 0!==Rt?Rt:`${yN(NN(Bt))} === ${jt}`}) ${vt}`, `${rt.indent}else ${Xt.line}`] … [truncated]
```

#### 2224. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25059` → after: `L25154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25154) · [Before (L25059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25059)

```diff
-                                 be = Je ? `Change your ${pe.noun} message (${Be}) to "${we.words}"${se}` : `Change your ${pe.noun} message (${Be}) so ${null===te?"":`at ${pe.numberWord} ${te} `}it also says "${we.words}"${se}`,
+                                 Nt = Pt ? `Change your ${ot.noun} message (${lt}) to "${rt.words}"${yt}` : `Change your ${ot.noun} message (${lt}) so ${null===jt?"":`at ${ot.numberWord} ${jt} `}it also says "${rt.words}"${yt}`,
```

#### 2225. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25078` → after: `L25173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25173) · [Before (L25078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25078)

```diff
-                               const le = null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.messages) && void 0 !== je ? je : [];
+                               const Lt = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.messages) && void 0 !== ht ? ht : [];
```

#### 2226. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25103` → after: `L25198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25198) · [Before (L25103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25103)

```diff
-                                 return ed(null !== Me && void 0 !== Me ? Me : ae, void 0 === Re ? Ye ? "players coming back" : "keeping players" : Ye ? "how many players come back" : "how many players stay")
+                                 return ew(null !== Rt && void 0 !== Rt ? Rt : At, void 0 === bt ? Gt ? "players coming back" : "keeping players" : Gt ? "how many players come back" : "how many players stay")
```

#### 2227. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25117-L25118` → after: `L25212-L25213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25212-L25213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25212-L25213) · [Before (L25117-L25118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25117-L25118)

```diff
-                                   const Me = null !== (je = ee.match(Md)) && void 0 !== je ? je : [],
-                                     ae = null !== (le = Qe.match(Md)) && void 0 !== le ? le : [],
+                                   const Rt = null !== (ht = tt.match(Ow)) && void 0 !== ht ? ht : [],
+                                     At = null !== (Lt = pt.match(Ow)) && void 0 !== Lt ? Lt : [],
```

#### 2228. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25131` → after: `L25226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25226) · [Before (L25131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25131)

```diff
-                                   return "" === Ye ? ne : [...ne, Ye]
+                                   return "" === Gt ? Ut : [...Ut, Gt]
```

#### 2229. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25156` → after: `L25251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25251) · [Before (L25156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25156)

```diff
-                                   Me.set(oe.name, (null !== (ae = Me.get(oe.name)) && void 0 !== ae ? ae : 0) + 1)
+                                   Rt.set(kt.name, (null !== (At = Rt.get(kt.name)) && void 0 !== At ? At : 0) + 1)
```

#### 2230. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25164-L25165` → after: `L25259-L25260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25259-L25260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25259-L25260) · [Before (L25164-L25165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25164-L25165)

```diff
-                                     ie = null !== (Re = oe.usedIn) && void 0 !== Re ? Re : "",
-                                     Ae = void 0 === ae ? null : null !== (ne = Wi(ae)) && void 0 !== ne ? ne : null;
+                                     Tt = null !== (bt = kt.usedIn) && void 0 !== bt ? bt : "",
+                                     Ot = void 0 === At ? null : null !== (Ut = ZT(At)) && void 0 !== Ut ? Ut : null;
```

#### 2231. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25172` → after: `L25267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25267) · [Before (L25172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25172)

```diff
-                                     value: null !== (Ye = null === ae || void 0 === ae ? void 0 : ae.value) && void 0 !== Ye ? Ye : ee,
+                                     value: null !== (Gt = null === At || void 0 === At ? void 0 : At.value) && void 0 !== Gt ? Gt : tt,
```

#### 2232. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25174` → after: `L25269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25269) · [Before (L25174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25174)

```diff
-                                     codeKind: null === fe ? Ae : null,
+                                     codeKind: null === ft ? Ot : null,
```

#### 2233. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25176` → after: `L25271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25271) · [Before (L25176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25176)

```diff
-                                     hazard: null !== (re = null === fe || void 0 === fe ? void 0 : fe.hazard) && void 0 !== re ? re : null,
+                                     hazard: null !== (et = null === ft || void 0 === ft ? void 0 : ft.hazard) && void 0 !== et ? et : null,
```

#### 2234. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25184` → after: `L25279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25279) · [Before (L25184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25184)

```diff
-                               }(ae), fe), me = AA(nB(ae), fe), pe = null !== (je = null === Re || void 0 === Re ? void 0 : Re.places) && void 0 !== je ? je : ld, ce = null !== (le = null === Ye || void 0 === Ye ? void 0 : Ye.grounds) && void 0 !== le ? le : null, ve = (() => {
+                               }(At), ft), qt = iO(ml(At), ft), ot = null !== (ht = null === bt || void 0 === bt ? void 0 : bt.places) && void 0 !== ht ? ht : Tw, It = null !== (Lt = null === Gt || void 0 === Gt ? void 0 : Gt.grounds) && void 0 !== Lt ? Lt : null, Qt = (() => {
```

#### 2235. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25205` → after: `L25300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25300) · [Before (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25205)

```diff
-                                         const Qe = (null !== (Me = le.get(ee.name)) && void 0 !== Me ? Me : []).filter((ee => JSON.stringify(ee.selection) !== JSON.stringify(Ne.selection)));
+                                         const pt = (null !== (Rt = Lt.get(tt.name)) && void 0 !== Rt ? Rt : []).filter((tt => JSON.stringify(tt.selection) !== JSON.stringify(Kt.selection)));
```

#### 2236. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25217` → after: `L25312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25312) · [Before (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25217)

```diff
-                                     const [Re, [ne]] = ae[0], Ye = new RegExp(`${ba(Re)}(?![\\w$])`);
+                                     const [bt, [Ut]] = At[0], Gt = new RegExp(`${SA(bt)}(?![\\w$])`);
```

#### 2237. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25231` → after: `L25326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25326) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25231)

```diff
-                                       if (re || !oe || /^\s*[#|]/.test(Pe) || Om.test(Pe) || 0 === (0, Ia.g)(Pe.replace(/\[\[[^\]\n]+\]\]/g, " "), Ye, Ia.s).length) continue;
+                                       if (et || !kt || /^\s*[#|]/.test(it) || aq.test(it) || 0 === (0, zA.g)(it.replace(/\[\[[^\]\n]+\]\]/g, " "), Gt, zA.l).length) continue;
```

#### 2238. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25236` → after: `L25331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25331) · [Before (L25236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25236)

```diff
-                                       const Qe = null !== (ie = null === (Ae = km.exec(Pe)) || void 0 === Ae ? void 0 : Ae[0].length) && void 0 !== ie ? ie : 0,
+                                       const pt = null !== (Tt = null === (Ot = zq.exec(it)) || void 0 === Ot ? void 0 : Ot[0].length) && void 0 !== Tt ? Tt : 0,
```

#### 2239. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25244` → after: `L25339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25339) · [Before (L25244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25244)

```diff
-                                         ae = Me + (null !== (we = null === (fe = ht.exec(Pe.slice(Me))) || void 0 === fe ? void 0 : fe[0].length) && void 0 !== we ? we : 0),
+                                         At = Rt + (null !== (rt = null === (ft = jj.exec(it.slice(Rt))) || void 0 === ft ? void 0 : ft[0].length) && void 0 !== rt ? rt : 0),
```

#### 2240. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25246-L25247` → after: `L25341-L25342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25341-L25342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25341-L25342) · [Before (L25246-L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25246-L25247)

```diff
-                                         me = `${Gt(ne)} [[Heatmap]].`;
-                                       return Ke[Ne] = `${Pe.slice(0,ae)}${Re} ${me}${Pe.slice(ae)}`, {
+                                         qt = `${lj(Ut)} [[Heatmap]].`;
+                                       return mt[Kt] = `${it.slice(0,At)}${bt} ${qt}${it.slice(At)}`, {
```

#### 2241. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25263` → after: `L25358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25358) · [Before (L25263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25263)

```diff
-                                   }(Ye.markdown, [...null !== ie && void 0 !== ie ? ie : [], ...null !== Ae && void 0 !== Ae ? Ae : []], ae);
+                                   }(Gt.markdown, [...null !== Tt && void 0 !== Tt ? Tt : [], ...null !== Ot && void 0 !== Ot ? Ot : []], At);
```

#### 2242. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25271-L25273` → after: `L25366-L25368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25366-L25368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25366-L25368) · [Before (L25271-L25273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25271-L25273)

```diff
-                                 const ee = [...(null !== Ke && void 0 !== Ke ? Ke : []).flatMap((ee => [ee.reason, ee.typical])), ...ve.repairs.map((ee => ee.to))];
-                                 return rm(re, null === oe ? ee : [oe.change, ...ee])
-                               })(), he = new Set((null !== Ke && void 0 !== Ke ? Ke : []).flatMap((ee => "good" === ee.verdict ? [ee.key] : []))), Ge = bN(ne), Fe = function(ee, Qe) {
+                                 const tt = [...(null !== mt && void 0 !== mt ? mt : []).flatMap((tt => [tt.reason, tt.typical])), ...Qt.repairs.map((tt => tt.to))];
+                                 return rq(et, null === kt ? tt : [kt.change, ...tt])
+                               })(), Bt = new Set((null !== mt && void 0 !== mt ? mt : []).flatMap((tt => "good" === tt.verdict ? [tt.key] : []))), Dt = HK(Ut), Mt = function(tt, pt) {
```

#### 2243. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25281-L25282` → after: `L25376-L25377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25376-L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25376-L25377) · [Before (L25281-L25282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25281-L25282)

```diff
-                                     return `${Qe} ${je}`
-                                   })), ...(null !== (je = Qe.calls) && void 0 !== je ? je : []).flatMap((ee => {
+                                     return `${pt} ${ht}`
+                                   })), ...(null !== (ht = pt.calls) && void 0 !== ht ? ht : []).flatMap((tt => {
```

#### 2244. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25287` → after: `L25382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25382) · [Before (L25287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25287)

```diff
-                                   })), ...(null !== (le = Qe.messages) && void 0 !== le ? le : []).map((ee => {
+                                   })), ...(null !== (Lt = pt.messages) && void 0 !== Lt ? Lt : []).map((tt => {
```

#### 2245. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25298-L25299` → after: `L25393-L25394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25393-L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25393-L25394) · [Before (L25298-L25299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25298-L25299)

```diff
-                                     return [Qe, ...je, null !== le && void 0 !== le ? le : ""]
-                                   })), ...(null !== (Me = Qe.functions) && void 0 !== Me ? Me : []).map((ee => {
+                                     return [pt, ...ht, null !== Lt && void 0 !== Lt ? Lt : ""]
+                                   })), ...(null !== (Rt = pt.functions) && void 0 !== Rt ? Rt : []).map((tt => {
```

#### 2246. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25307` → after: `L25402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25402) · [Before (L25307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25307)

```diff
-                                   text: `${ee.gameText}\n${ae.toLowerCase()}${Re===ae?"":`\n${Re.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                                   text: `${tt.gameText}\n${At.toLowerCase()}${bt===At?"":`\n${bt.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2247. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25310` → after: `L25405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25405) · [Before (L25310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25310)

```diff
-                               }(ce, ae), ge = ve.markdown, te = null === Ye ? ge : BW(ge, Ye, he, "young" === ne, Se).markdown, Be = Ge ? xg(te, (ze = Re, null === ze ? [] : [...ze.flowSteps, ...ze.progressSteps].flatMap((ee => {
+                               }(It, At), Ct = Qt.markdown, jt = null === Gt ? Ct : Fg(Ct, Gt, Bt, "young" === Ut, Yt).markdown, lt = Dt ? JC(jt, (Xt = bt, null === Xt ? [] : [...Xt.flowSteps, ...Xt.progressSteps].flatMap((tt => {
```

#### 2248. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25329` → after: `L25424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25424) · [Before (L25329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25329)

```diff
-                                     markdown: 0 === Me.length ? ee : ae,
+                                     markdown: 0 === Rt.length ? tt : At,
```

#### 2249. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25358` → after: `L25453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25453) · [Before (L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25358)

```diff
-                                     return `${ee.slice(0,Me.end)}${Re}${ee.slice(ae)}`
+                                     return `${tt.slice(0,Rt.end)}${bt}${tt.slice(At)}`
```

#### 2250. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25396` → after: `L25491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25491) · [Before (L25396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25396)

```diff
-                                     markdown: 0 === Qe.length ? ee : je,
+                                     markdown: 0 === pt.length ? tt : ht,
```

#### 2251. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25413` → after: `L25508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25508) · [Before (L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25413)

```diff
-                                       const Qe = `the ${ee}`;
+                                       const pt = `the ${tt}`;
```

#### 2252. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25424` → after: `L25519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25519) · [Before (L25424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25424)

```diff
-                                     of je) Me = (0, Ia.x)(Me, new RegExp(`(${ba(ae)})(?![\\w-])`, "gi"), (0, Ia.o)("\\w-"), (ee => {
+                                     of ht) Rt = (0, zA.v)(Rt, new RegExp(`(${SA(At)})(?![\\w-])`, "gi"), (0, zA.k)("\\w-"), (tt => {
```

#### 2253. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25426` → after: `L25521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25521) · [Before (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25426)

```diff
-                                     return /^T/.test(Qe) ? `T${Re.slice(1)}` : Re
+                                     return /^T/.test(pt) ? `T${bt.slice(1)}` : bt
```

#### 2254. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25433` → after: `L25528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25528) · [Before (L25433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25433)

```diff
-                                 We = [...null !== ie && void 0 !== ie ? ie : [], ...null !== Ae && void 0 !== Ae ? Ae : []].flatMap((ee => "deaths" === ee.kind ? [ee.square] : [])),
+                                 gt = [...null !== Tt && void 0 !== Tt ? Tt : [], ...null !== Ot && void 0 !== Ot ? Ot : []].flatMap((tt => "deaths" === tt.kind ? [tt.square] : [])),
```

#### 2255. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25438` → after: `L25533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25533) · [Before (L25438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25438)

```diff
-                                     fK: []
+                                     km: []
```

#### 2256. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25464` → after: `L25559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25559) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25464)

```diff
-                                     fK: []
+                                     km: []
```

#### 2257. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25467` → after: `L25562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25562) · [Before (L25467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25467)

```diff
-                                     fK: le
+                                     km: Lt
```

#### 2258. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25491` → after: `L25586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25586) · [Before (L25491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25491)

```diff
-                                     ne = `${null!==je&&void 0!==je?je:""}\n${Re}\n${Re.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                                     Ut = `${null!==ht&&void 0!==ht?ht:""}\n${bt}\n${bt.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2259. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25500` → after: `L25595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25595) · [Before (L25500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25500)

```diff
-                                 }(ye, ae, null !== (Me = null === Fe || void 0 === Fe ? void 0 : Fe.text) && void 0 !== Me ? Me : null, Ie).markdown,
+                                 }(nt, At, null !== (Rt = null === Mt || void 0 === Mt ? void 0 : Mt.text) && void 0 !== Rt ? Rt : null, vt).markdown,
```

#### 2260. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25504` → after: `L25599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25599) · [Before (L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25504)

```diff
-                                       if (null === Qe || void 0 === Qe || ee.length > sa || 0 === (null !== (je = Qe.messages) && void 0 !== je ? je : []).length) return {
+                                       if (null === pt || void 0 === pt || tt.length > EA || 0 === (null !== (ht = pt.messages) && void 0 !== ht ? ht : []).length) return {
```

#### 2261. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25554` → after: `L25649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25649) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25554)

```diff
-                                         if (null !== ee && pY(ee.text)) Me = null !== (Ye = je.get("fixFirst")) && void 0 !== Ye ? Ye : [], je.set("fixFirst", Me), Me.push(Ke);
+                                         if (null !== tt && MG(tt.text)) Rt = null !== (Gt = ht.get("fixFirst")) && void 0 !== Gt ? Gt : [], ht.set("fixFirst", Rt), Rt.push(mt);
```

#### 2262. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25557` → after: `L25652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25652) · [Before (L25557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25557)

```diff
-                                           ae ??= ee.style, tY(ee.text) === cY(Ae, !0).toLowerCase() && le.add(Ae), Me = null !== (re = je.get(Ae)) && void 0 !== re ? re : [], je.set(Ae, Me), Me.length > 0 && Me.push(LY)
+                                           At ??= tt.style, uG(tt.text) === CG(Ot, !0).toLowerCase() && Lt.add(Ot), Rt = null !== (et = ht.get(Ot)) && void 0 !== et ? et : [], ht.set(Ot, Rt), Rt.length > 0 && Rt.push(FG)
```

#### 2263. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25576` → after: `L25671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25671) · [Before (L25576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25576)

```diff
-                                     Me = null === le || null === ae ? le : {
+                                     Rt = null === Lt || null === At ? Lt : {
```

#### 2264. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25639` → after: `L25734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25734) · [Before (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25639)

```diff
-                                       return null === ee || 0 === je.length ? ee : {
+                                       return null === tt || 0 === ht.length ? tt : {
```

#### 2265. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25643` → after: `L25738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25738) · [Before (L25643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25643)

```diff
-                                     }(null !== (ee = null === Ye || void 0 === Ye ? void 0 : Ye.grounds) && void 0 !== ee ? ee : null, ve.repairs),
+                                     }(null !== (tt = null === Gt || void 0 === Gt ? void 0 : Gt.grounds) && void 0 !== tt ? tt : null, Qt.repairs),
```

#### 2266. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25677` → after: `L25772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25772) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25677)

```diff
-                                         je = null === Re ? Qe : Bp(Qe, Re, Se).markdown;
+                                         ht = null === bt ? pt : Po(pt, bt, Yt).markdown;
```

#### 2267. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25734` → after: `L25829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25829) · [Before (L25734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25734)

```diff
-                                         markdown: 0 === le.length ? ee : Me.join("\n"),
+                                         markdown: 0 === Lt.length ? tt : Rt.join("\n"),
```

#### 2268. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25744` → after: `L25839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25839) · [Before (L25744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25744)

```diff
-                                     layout: 0 === Qe ? se : {
+                                     layout: 0 === pt ? yt : {
```

#### 2269. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25768` → after: `L25863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25863) · [Before (L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25768)

```diff
-                                 }(ae, ce)), (xe = ce, Ee = "young" === ne, null === (Xe = ae) || void 0 === Xe ? [] : [...ZH(Xe), ...Qs(Xe, xe), ...Ee ? [] : as(Xe, xe)]));
+                                 }(At, It)), (ct = It, zt = "young" === Ut, null === (Vt = At) || void 0 === Vt ? [] : [...ey(Vt), ...Ty(Vt, ct), ...zt ? [] : fy(Vt, ct)]));
```

#### 2270. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25779` → after: `L25874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25874) · [Before (L25779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25779)

```diff
-                                 Ze = null === Se || null === Oe || null === Ve || Ve === Oe ? Se : rm(Se, Rd(Oe, Ve));
+                                 Jt = null === Yt || null === Ht || null === Et || Et === Ht ? Yt : rq(Yt, rw(Ht, Et));
```

#### 2271. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25823` → after: `L25918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25918) · [Before (L25823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25823)

```diff
-                               return new RegExp(`(?:^|[^\\w$])${ba(Qe)}(?![\\w$])`, "i").test(ee)
+                               return new RegExp(`(?:^|[^\\w$])${SA(pt)}(?![\\w$])`, "i").test(tt)
```

#### 2272. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25831` → after: `L25926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25926) · [Before (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25831)

```diff
-                               return (0, Ia.g)(ee, /[A-Za-z_$][\w$]*(?![\w$])/g, Ia.s).map((ee => {
+                               return (0, zA.g)(tt, /[A-Za-z_$][\w$]*(?![\w$])/g, zA.l).map((tt => {
```

#### 2273. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25840` → after: `L25935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25935) · [Before (L25840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25840)

```diff
-                                 le = null !== (Qe = new RegExp(String.raw`^\s*${je}\s*===?\s*(-?\d+)\s*$`).exec(ee)) && void 0 !== Qe ? Qe : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${je}\s*$`).exec(ee);
+                                 Lt = null !== (pt = new RegExp(String.raw`^\s*${ht}\s*===?\s*(-?\d+)\s*$`).exec(tt)) && void 0 !== pt ? pt : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${ht}\s*$`).exec(tt);
```

#### 2274. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25851` → after: `L25946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25946) · [Before (L25851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25851)

```diff
-                               const le = new Set([...Qe.callbacks, ...null !== (je = Qe.functions) && void 0 !== je ? je : []].map((ee => {
+                               const Lt = new Set([...pt.callbacks, ...null !== (ht = pt.functions) && void 0 !== ht ? ht : []].map((tt => {
```

#### 2275. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25869` → after: `L25964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25964) · [Before (L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25869)

```diff
-                                     const ae = new RegExp(`^${ba(Qe)} (\\d{1,4})$`).exec(ee);
+                                     const At = new RegExp(`^${SA(pt)} (\\d{1,4})$`).exec(tt);
```

#### 2276. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25876` → after: `L25971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R25971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L25971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L25971) · [Before (L25876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25876)

```diff
-                                     else if (ee.startsWith(`${Qe}: `) && ee.length > Qe.length + 2) {
+                                     else if (tt.startsWith(`${pt}: `) && tt.length > pt.length + 2) {
```

#### 2277. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25908` → after: `L26003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26003) · [Before (L25908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25908)

```diff
-                               const Re = Ld(Me, `${je}\n${Qe}`, le)[0],
+                               const bt = nw(Rt, `${ht}\n${pt}`, Lt)[0],
```

#### 2278. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25916` → after: `L26011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26011) · [Before (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25916)

```diff
-                                   const le = [...Qe.callbacks, ...null !== (je = Qe.functions) && void 0 !== je ? je : []].filter((Qe => Qe.name === ee));
+                                   const Lt = [...pt.callbacks, ...null !== (ht = pt.functions) && void 0 !== ht ? ht : []].filter((pt => pt.name === tt));
```

#### 2279. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25944` → after: `L26039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26039) · [Before (L25944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25944)

```diff
-                                   const re = null !== (le = null === (Me = ee.valueExpression) || void 0 === Me ? void 0 : Me.trim()) && void 0 !== le ? le : null;
+                                   const et = null !== (Lt = null === (Rt = tt.valueExpression) || void 0 === Rt ? void 0 : Rt.trim()) && void 0 !== Lt ? Lt : null;
```

#### 2280. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25950` → after: `L26045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26045) · [Before (L25950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25950)

```diff
-                                         Me = Ne === Nd[0] || Ne === Nd[3] || le !== je || /^[A-Za-z_$][\w$.]*$/.test(null !== je && void 0 !== je ? je : "");
+                                         Rt = Kt === Bw[0] || Kt === Bw[3] || Lt !== ht || /^[A-Za-z_$][\w$.]*$/.test(null !== ht && void 0 !== ht ? ht : "");
```

#### 2281. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25952` → after: `L26047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26047) · [Before (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25952)

```diff
-                                         Ye = `${le} === ${Number(Qe)}`;
+                                         Gt = `${Lt} === ${Number(pt)}`;
```

#### 2282. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25957-L25958` → after: `L26052-L26053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26052-L26053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26052-L26053) · [Before (L25957-L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25957-L25958)

```diff
-                                     Ke = null === oe ? null : null !== (ae = null !== (Re = null !== (ne = oe[1]) && void 0 !== ne ? ne : oe[2]) && void 0 !== Re ? Re : oe[3]) && void 0 !== ae ? ae : null,
-                                     ie = null !== Ke && void 0 !== Ke ? Ke : ee.numberExpression,
+                                     mt = null === kt ? null : null !== (At = null !== (bt = null !== (Ut = kt[1]) && void 0 !== Ut ? Ut : kt[2]) && void 0 !== bt ? bt : kt[3]) && void 0 !== At ? At : null,
+                                     Tt = null !== mt && void 0 !== mt ? mt : tt.numberExpression,
```

#### 2283. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25965-L25966` → after: `L26060-L26061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26060-L26061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26060-L26061) · [Before (L25965-L25966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25965-L25966)

```diff
-                                       le = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${ba(ee)}(?![\\w$])`).test(re);
-                                     td(re).includes(ee) && je >= 0 && (null !== Ke || !le) && (Ye = `${ee} === ${je}`)
+                                       Lt = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${SA(tt)}(?![\\w$])`).test(et);
+                                     Pw(et).includes(tt) && ht >= 0 && (null !== mt || !Lt) && (Gt = `${tt} === ${ht}`)
```

#### 2284. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25969` → after: `L26064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26064) · [Before (L25969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25969)

```diff
-                                   return null !== Ye && td(Ye).every((ee => fe.has(ee))) ? Ye : null
+                                   return null !== Gt && Pw(Gt).every((tt => ft.has(tt))) ? Gt : null
```

#### 2285. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25984` → after: `L26079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26079) · [Before (L25984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25984)

```diff
-                               const he = (null !== (ae = le.messages) && void 0 !== ae ? ae : []).filter((ee => {
+                               const Bt = (null !== (At = Lt.messages) && void 0 !== At ? At : []).filter((tt => {
```

#### 2286. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L25988` → after: `L26083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26083) · [Before (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L25988)

```diff
-                                 Ge = 1 !== he.length || rd.test(`${je}\n${Qe}`) ? ne : he[0].at;
+                                 Dt = 1 !== Bt.length || iw.test(`${ht}\n${pt}`) ? Ut : Bt[0].at;
```

#### 2287. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26020` → after: `L26115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26115) · [Before (L26020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26020)

```diff
-                                 for (const ne of (0, Ia.g)(ee, HP, Ia.s)) XP(ne[0], Qe, je, le) || (ne.index > Re && ae.push({
+                                 for (const Ut of (0, zA.g)(tt, Hi, zA.l)) Si(Ut[0], pt, ht, Lt) || (Ut.index > bt && At.push({
```

#### 2288. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26030` → after: `L26125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26125) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26030)

```diff
-                                 title: !0 === ee.isApiCall ? ne : Re("Not found in your code"),
+                                 title: !0 === tt.isApiCall ? Ut : bt("Not found in your code"),
```

#### 2289. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26032` → after: `L26127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26127) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26032)

```diff
-                               }, `${Qe}-name-${je}`) : ee.text))
+                               }, `${pt}-name-${ht}`) : tt.text))
```

#### 2290. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26059` → after: `L26154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26154) · [Before (L26059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26059)

```diff
-                               }, `${je}-number-${Qe}`)] : Jd(ee.text, `${je}-${Qe}`, le)))
+                               }, `${ht}-number-${pt}`)] : Nw(tt.text, `${ht}-${pt}`, Lt)))
```

#### 2291. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26063` → after: `L26158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26158) · [Before (L26063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26063)

```diff
-                               return null === ee.suggestion ? Qe("Not a Bloxd item") : `${Qe("Not a Bloxd item")}: ${Qe("Bloxd writes it")} "${ee.suggestion}"`
+                               return null === tt.suggestion ? pt("Not a Bloxd item") : `${pt("Not a Bloxd item")}: ${pt("Bloxd writes it")} "${tt.suggestion}"`
```

#### 2292. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26074` → after: `L26169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26169) · [Before (L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26074)

```diff
-                               for (const re of Re) ne.push(...Jd(ee.slice(Ye, re.start), `${Qe}-${Ye}`, je, le)), ne.push((0, ze.jsx)("span", {
+                               for (const et of bt) Ut.push(...Nw(tt.slice(Gt, et.start), `${pt}-${Gt}`, ht, Lt)), Ut.push((0, Xt.jsx)("span", {
```

#### 2293. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26078-L26079` → after: `L26173-L26174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26173-L26174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26173-L26174) · [Before (L26078-L26079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26078-L26079)

```diff
-                               }, `${Qe}-item-${re.start}`)), Ye = re.end;
-                               return ne.push(...Jd(ee.slice(Ye), `${Qe}-${Ye}`, je, le)), ne
+                               }, `${pt}-item-${et.start}`)), Gt = et.end;
+                               return Ut.push(...Nw(tt.slice(Gt), `${pt}-${Gt}`, ht, Lt)), Ut
```

#### 2294. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26094` → after: `L26189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26189) · [Before (L26094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26094)

```diff
-                                 ie <= ae || (ae > ne && Re.push(...Wd(ee.slice(ne, ae), Qe + ee.slice(0, ne), `${le}-${ne}`, Me)), Re.push((0, ze.jsx)("span", {
+                                 Tt <= At || (At > Ut && bt.push(...ww(tt.slice(Ut, At), pt + tt.slice(0, Ut), `${Lt}-${Ut}`, Rt)), bt.push((0, Xt.jsx)("span", {
```

#### 2295. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26098` → after: `L26193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26193) · [Before (L26098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26098)

```diff
-                                 }, `${le}-marked-${ae}`)), ne = ie)
+                                 }, `${Lt}-marked-${At}`)), Ut = Tt)
```

#### 2296. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26100` → after: `L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26195) · [Before (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26100)

```diff
-                               return 0 === ne ? Wd(ee, Qe, le, Me) : (ne < ee.length && Re.push(...Wd(ee.slice(ne), Qe + ee.slice(0, ne), `${le}-${ne}`, Me)), Re)
+                               return 0 === Ut ? ww(tt, pt, Lt, Rt) : (Ut < tt.length && bt.push(...ww(tt.slice(Ut), pt + tt.slice(0, Ut), `${Lt}-${Ut}`, Rt)), bt)
```

#### 2297. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26111` → after: `L26206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26206) · [Before (L26111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26111)

```diff
-                                 title: `${je("What your code says")}: ${Qe.hint}`,
+                                 title: `${ht("What your code says")}: ${pt.hint}`,
```

#### 2298. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26125` → after: `L26220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26220) · [Before (L26125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26125)

```diff
-                                 title: `${je("Worked out by Studio from your code")}:\n${Qe.hint}`,
+                                 title: `${ht("Worked out by Studio from your code")}:\n${pt.hint}`,
```

#### 2299. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26165` → after: `L26260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26260) · [Before (L26165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26165)

```diff
-                                   }, `${Qe}-note-${Re}`))
+                                   }, `${pt}-note-${bt}`))
```

#### 2300. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26171-L26172` → after: `L26266-L26267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26266-L26267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26266-L26267) · [Before (L26171-L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26171-L26172)

```diff
-                                     const Ye = Math.min(re, Math.max(oe, null !== (Ke = null === (ie = ae[Re]) || void 0 === ie ? void 0 : ie.end) && void 0 !== Ke ? Ke : re));
-                                     Ye > oe && le.push(...Id(ee.slice(oe, Ye), ee.slice(0, oe), oe, `${Qe}-${oe}`, je, Me)), oe = Ye, ne(oe)
+                                     const Gt = Math.min(et, Math.max(kt, null !== (mt = null === (Tt = At[bt]) || void 0 === Tt ? void 0 : Tt.end) && void 0 !== mt ? mt : et));
+                                     Gt > kt && Lt.push(...Vw(tt.slice(kt, Gt), tt.slice(0, kt), kt, `${pt}-${kt}`, ht, Rt)), kt = Gt, Ut(kt)
```

#### 2301. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26176` → after: `L26271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26271) · [Before (L26176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26176)

```diff
-                               for (const Ae of ee.matchAll(AU.e)) {
+                               for (const Ot of tt.matchAll(QW.c)) {
```

#### 2302. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26178` → after: `L26273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26273) · [Before (L26178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26178)

```diff
-                                 const [, ae, Re, we, fe, Ne, Pe] = Ae, me = `${Qe}-${Ae.index}`, pe = ee.slice(0, Ae.index);
+                                 const [, At, bt, rt, ft, Kt, it] = Ot, qt = `${pt}-${Ot.index}`, ot = tt.slice(0, Ot.index);
```

#### 2303. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26183` → after: `L26278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26278) · [Before (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26183)

```diff
-                                     children: Id(null !== (oe = null !== we && void 0 !== we ? we : fe) && void 0 !== oe ? oe : "", pe, Ae.index + 2, me, je, Me)
+                                     children: Vw(null !== (kt = null !== rt && void 0 !== rt ? rt : ft) && void 0 !== kt ? kt : "", ot, Ot.index + 2, qt, ht, Rt)
```

#### 2304. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26197` → after: `L26292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26292) · [Before (L26197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26197)

```diff
-                                       children: yd(null !== Pe && void 0 !== Pe ? Pe : "", me, je, "code")
+                                       children: Hw(null !== it && void 0 !== it ? it : "", qt, ht, "code")
```

#### 2305. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26199` → after: `L26294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26294) · [Before (L26199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26199)

```diff
-                                     ae = void 0 === ee ? ew(null !== Pe && void 0 !== Pe ? Pe : "") : null;
+                                     At = void 0 === tt ? Rr(null !== it && void 0 !== it ? it : "") : null;
```

#### 2306. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26202` → after: `L26297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26297) · [Before (L26202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26202)

```diff
-                                     title: (Ke = ae, ie = je.t, `${ie("World Code has no")} ${Ke}, ${ie("so this code won't run")}`),
+                                     title: (mt = At, Tt = ht.t, `${Tt("World Code has no")} ${mt}, ${Tt("so this code won't run")}`),
```

#### 2307. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26204` → after: `L26299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26299) · [Before (L26204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26204)

```diff
-                                   }, me) : void 0 === ee ? Qe : (0, ze.jsx)("span", {
+                                   }, qt) : void 0 === tt ? pt : (0, Xt.jsx)("span", {
```

#### 2308. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26232` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26327) · [Before (L26232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26232)

```diff
-                                 }), void 0 === Ye ? ne : (0, ze.jsxs)(ze.Fragment, {
+                                 }), void 0 === Gt ? Ut : (0, Xt.jsxs)(Xt.Fragment, {
```

#### 2309. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26255` → after: `L26350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26350) · [Before (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26255)

```diff
-                               Ed = new RegExp(`${Xd}([${String.fromCharCode(xd)}-${String.fromCharCode(63743)}])`, "g");
+                               Lx = new RegExp(`${px}([${String.fromCharCode(hx)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2310. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26259` → after: `L26354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26354) · [Before (L26259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26259)

```diff
-                                 le = ee.replace(kd, ((ee, Qe) => Od.test(Qe) ? ee : Qe.startsWith("[[") && Qe.endsWith("]]") && null !== gj(Qe.slice(2, -2)) ? Qe : (je.push(ee), Xd + String.fromCharCode(xd + je.length - 1)))),
+                                 Lt = tt.replace(Jw, ((tt, pt) => tx.test(pt) ? tt : pt.startsWith("[[") && pt.endsWith("]]") && null !== lh(pt.slice(2, -2)) ? pt : (ht.push(tt), px + String.fromCharCode(hx + ht.length - 1)))),
```

#### 2311. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26266` → after: `L26361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26361) · [Before (L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26266)

```diff
-                                     "" !== ee && ("text" === (null === je || void 0 === je ? void 0 : je.kind) ? je.text += ee : Qe.push({
+                                     "" !== tt && ("text" === (null === ht || void 0 === ht ? void 0 : ht.kind) ? ht.text += tt : pt.push({
```

#### 2312. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26284` → after: `L26379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26379) · [Before (L26284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26284)

```diff
-                                     const ie = null !== (ae = null === (Re = Bj.exec(ee.slice(le))) || void 0 === Re ? void 0 : Re[0]) && void 0 !== ae ? ae : "";
+                                     const Tt = null !== (At = null === (bt = sh.exec(tt.slice(Lt))) || void 0 === bt ? void 0 : bt[0]) && void 0 !== At ? At : "";
```

#### 2313. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26308` → after: `L26403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26403) · [Before (L26308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26308)

```diff
-                                   const Ae = Qi(Number((null !== (ie = null !== Me && void 0 !== Me ? Me : Re) && void 0 !== ie ? ie : "").replace(/,/g, "")), null !== ae && void 0 !== ae ? ae : ne, Number(Ye.replace(/,/g, "")), re);
+                                   const Ot = UT(Number((null !== (Tt = null !== Rt && void 0 !== Rt ? Rt : bt) && void 0 !== Tt ? Tt : "").replace(/,/g, "")), null !== At && void 0 !== At ? At : Ut, Number(Gt.replace(/,/g, "")), et);
```

#### 2314. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26313` → after: `L26408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26408) · [Before (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26313)

```diff
-                                   return void 0 === Pe ? ee : `${li(Pe,Qe)}${ee.slice(Qe.length)}`
+                                   return void 0 === it ? tt : `${eT(it,pt)}${tt.slice(pt.length)}`
```

#### 2315. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26332` → after: `L26427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26427) · [Before (L26332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26332)

```diff
-                               return void 0 === ee[3] || !(0, Ia.e)(ee, "*\\w")
+                               return void 0 === tt[3] || !(0, zA.d)(tt, "*\\w")
```

#### 2316. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26342` → after: `L26437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26437) · [Before (L26342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26342)

```diff
-                                 return (0, Ia.x)(ee, Zd, Dd, (ee => {
+                                 return (0, zA.v)(tt, bx, Ux, (tt => {
```

#### 2317. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26348-L26349` → after: `L26443-L26444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26443-L26444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26443-L26444) · [Before (L26348-L26349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26348-L26349)

```diff
-                                   const Re = null !== le && void 0 !== le ? le : "*";
-                                   return (null !== Me && void 0 !== Me ? Me : ae).split(/(\[\[[^\]\n]+\]\])/).map(((ee, Qe) => {
+                                   const bt = null !== Lt && void 0 !== Lt ? Lt : "*";
+                                   return (null !== Rt && void 0 !== Rt ? Rt : At).split(/(\[\[[^\]\n]+\]\])/).map(((tt, pt) => {
```

#### 2318. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26353` → after: `L26448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26448) · [Before (L26353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26353)

```diff
-                                     return `${je}${Re}${ee.trim()}${Re}${le}`
+                                     return `${ht}${bt}${tt.trim()}${bt}${Lt}`
```

#### 2319. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26366-L26367` → after: `L26461-L26462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26461-L26462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26461-L26462) · [Before (L26366-L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26366-L26367)

```diff
-                                     Ae = null === ie || "heatmap" !== ee.link.key ? ie : wR(PR(ie, null === (re = je.checkData) || void 0 === re ? void 0 : re.heatmapEvents), Ke),
-                                     we = null !== Ae || "heatmap" !== ee.link.key ? Ae : TT(pR(ne(le), Re(le + 1, ae.length) + Me), {
+                                     Ot = null === Tt || "heatmap" !== tt.link.key ? Tt : Bb(Cb(Tt, null === (et = ht.checkData) || void 0 === et ? void 0 : et.heatmapEvents), mt),
+                                     rt = null !== Ot || "heatmap" !== tt.link.key ? Ot : vd(lb(Ut(Lt), bt(Lt + 1, At.length) + Rt), {
```

#### 2320. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26375` → after: `L26470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26470) · [Before (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26375)

```diff
-                                   }, `${Qe}stat-${le}`)]
+                                   }, `${pt}stat-${Lt}`)]
```

#### 2321. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26377` → after: `L26472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26472) · [Before (L26377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26377)

```diff
-                                 return bd(ee.text, `${Qe}${le}`, je)
+                                 return Ew(tt.text, `${pt}${Lt}`, ht)
```

#### 2322. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26392` → after: `L26487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26487) · [Before (L26392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26392)

```diff
-                                 }), null === Qe ? je("Studio has no data on this: a guess") : `${je("Only")} ${Qe} ${je("players so far: a guess")}`]
+                                 }), null === pt ? ht("Studio has no data on this: a guess") : `${ht("Only")} ${pt} ${ht("players so far: a guess")}`]
```

#### 2323. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26405` → after: `L26500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26500) · [Before (L26405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26405)

```diff
-                                 title: `${je("What your code says")}: ${Qe.hint}`,
+                                 title: `${ht("What your code says")}: ${pt.hint}`,
```

#### 2324. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26434` → after: `L26529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26529) · [Before (L26434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26434)

```diff
-                                     }), " ", je("events"), "" === ee.category ? "" : ` ${je("in")} ${ee.category}`, " ", je("are at"), " ", ee.text]
+                                     }), " ", ht("events"), "" === tt.category ? "" : ` ${ht("in")} ${tt.category}`, " ", ht("are at"), " ", tt.text]
```

#### 2325. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26466` → after: `L26561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26561) · [Before (L26466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26466)

```diff
-                                 }), je ? `${Qe.from} ${le("also leads to")} ${Qe.other}, ${le("so players who didn't get to")} ${Qe.to} ${le("may have gone there instead")}.` : `${Qe.from} ${le("also leads on to")} ${Qe.other} (${Qe.otherShare}% ${le("of its players")}), ${le("so … [truncated]
+                                 }), ht ? `${pt.from} ${Lt("also leads to")} ${pt.other}, ${Lt("so players who didn't get to")} ${pt.to} ${Lt("may have gone there instead")}.` : `${pt.from} ${Lt("also leads on to")} ${pt.other} (${pt.otherShare}% ${Lt("of its players")}), ${Lt("so … [truncated]
```

#### 2326. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26492-L26493` → after: `L26587-L26588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26587-L26588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26587-L26588) · [Before (L26492-L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26492-L26493)

```diff
-                                       text: "turned" === re ? `Studio turned this round: in your code ${oe}.` : `${le?"Careful":"Check the direction"}: in your code ${oe}.`,
-                                       hint: "" === Qe.usedIn ? `its name, ${Qe.name}` : Qe.usedIn
+                                       text: "turned" === et ? `Studio turned this round: in your code ${kt}.` : `${Lt?"Careful":"Check the direction"}: in your code ${kt}.`,
+                                       hint: "" === pt.usedIn ? `its name, ${pt.name}` : pt.usedIn
```

#### 2327. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26512` → after: `L26607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26607) · [Before (L26512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26512)

```diff
-                                     }, `bump-${Me}`)
+                                     }, `bump-${Rt}`)
```

#### 2328. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26519` → after: `L26614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26614) · [Before (L26519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26519)

```diff
-                                   }, `guess-${je}`)
+                                   }, `guess-${ht}`)
```

#### 2329. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26525` → after: `L26620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26620) · [Before (L26525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26525)

```diff
-                                   }, `place-${je}`)
+                                   }, `place-${ht}`)
```

#### 2330. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26532` → after: `L26627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26627) · [Before (L26532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26532)

```diff
-                                   }, `branch-${je}`)
+                                   }, `branch-${ht}`)
```

#### 2331. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26538` → after: `L26633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26633) · [Before (L26538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26538)

```diff
-                                   }, `constant-${je}`)
+                                   }, `constant-${ht}`)
```

#### 2332. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26544` → after: `L26639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26639) · [Before (L26544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26544)

```diff
-                                   }, `goal-${je}`)
+                                   }, `goal-${ht}`)
```

#### 2333. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26547` → after: `L26642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26642) · [Before (L26547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26547)

```diff
-                               for (const le of ee.matchAll(AU.e)) {
+                               for (const Lt of tt.matchAll(QW.c)) {
```

#### 2334. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26562` → after: `L26657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26657) · [Before (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26562)

```diff
-                                 const ae = ek(Ye(re, le), `g${je}-`, Qe, ud(Ye(0, re)), ud(Ye(le)));
+                                 const At = Gx(Gt(et, Lt), `g${ht}-`, pt, Ax(Gt(0, et)), Ax(Gt(Lt)));
```

#### 2335. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26564` → after: `L26659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26659) · [Before (L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26564)

```diff
-                               })), ...ek(Ye(re), `g${ne.length}-`, Qe, ud(Ye(0, re)))]
+                               })), ...Gx(Gt(et), `g${Ut.length}-`, pt, Ax(Gt(0, et)))]
```

#### 2336. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26592` → after: `L26687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26687) · [Before (L26592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26592)

```diff
-                                     const Ke = (null !== (ae = Qe.calls) && void 0 !== ae ? ae : []).find((ee => {
+                                     const mt = (null !== (At = pt.calls) && void 0 !== At ? At : []).find((tt => {
```

#### 2337. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26599` → after: `L26694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26694) · [Before (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26599)

```diff
-                                       line: null !== (Re = Ke.line) && void 0 !== Re ? Re : null,
+                                       line: null !== (bt = mt.line) && void 0 !== bt ? bt : null,
```

#### 2338. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26687` → after: `L26782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26782) · [Before (L26687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26687)

```diff
-                                 title: null !== (Qe = je.line) && void 0 !== Qe ? Qe : `"${je.text}"`,
+                                 title: null !== (pt = ht.line) && void 0 !== pt ? pt : `"${ht.text}"`,
```

#### 2339. `bundles/bloxd.io/chunks/js/113.js` (Changed code · before: `L26707` → after: `L26802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787R26802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4dbe95d646970250dd03996f2da07cbab75d9e17...build/bloxd.io/8wx45.6e265ffb#diff-475979b6c4836872a745b376c7ba5c2391e5db3cb95c64f0b9c38878f2f95787) · [After (L26802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/8wx45.6e265ffb/bundles/bloxd.io/chunks/js/113.js#L26802) · [Before (L26707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4dbe95d646970250dd03996f2da07cbab75d9e17/bundles/bloxd.io/chunks/js/113.js#L26707)

```diff
-                                   return `"${Qe}"`
+                                   return `"${pt}"`
```
