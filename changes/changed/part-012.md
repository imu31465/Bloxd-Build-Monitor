# Changed — Bundle Modifications Report (Part 012 / 150)

- **Updated at**: `2026-12-05T01:40 JST`
- **Part**: `12 / 150` (**370** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 011](part-011.md) · [Part 013 →](part-013.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (2872 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1185. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14407-L14409` → after: `L14407-L14409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14407-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14407-L14409) · [Before (L14407-L14409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14407-L14409)

```diff
-                     steps: [...ds.values()],
-                     allTimeEvents: xs,
-                     ratios: fs
+                     steps: [...cF.values()],
+                     allTimeEvents: IF,
+                     ratios: KF
```

#### 1186. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14413-L14419` → after: `L14413-L14419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14413-L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14413-L14419) · [Before (L14413-L14419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14413-L14419)

```diff
-                 function KO(ss) {
-                   const ds = jE(ss).trim(),
-                     xs = ds.lastIndexOf(": ");
-                   if (xs <= 0) return [ds];
-                   const fs = ds.slice(0, xs),
-                     Bs = ds.slice(xs + 2);
-                   return /^-?\d+$/.test(Bs) ? [ds, ...BB(fs, Bs)] : /[a-z]{3}/i.test(Bs) ? [ds, Bs] : [ds]
+                 function kt(FF) {
+                   const cF = cG(FF).trim(),
+                     IF = cF.lastIndexOf(": ");
+                   if (IF <= 0) return [cF];
+                   const KF = cF.slice(0, IF),
+                     sF = cF.slice(IF + 2);
+                   return /^-?\d+$/.test(sF) ? [cF, ...Iu(KF, sF)] : /[a-z]{3}/i.test(sF) ? [cF, sF] : [cF]
```

#### 1187. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14422-L14423` → after: `L14422-L14423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14422-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14422-L14423) · [Before (L14422-L14423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14422-L14423)

```diff
-                 function wO(ss, ds) {
-                   return KO(ds).some((ds => (0, QJ.g)(ss, new RegExp(`\`?${GB(ds)}(?![\\w]|\\.\\d)`, "i"), (0, QJ.j)("\\w")).length > 0))
+                 function Qt(FF, cF) {
+                   return kt(cF).some((cF => (0, UA.g)(FF, new RegExp(`\`?${Ku(cF)}(?![\\w]|\\.\\d)`, "i"), (0, UA.k)("\\w")).length > 0))
```

#### 1188. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14425` → after: `L14425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14425) · [Before (L14425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14425)

```diff
-                 const LO = new RegExp(`(${fO})(?![\\w%]|[.,:]\\d|\\s*%)`, "g"), VO = (0, QJ.j)("\\w.,:%$#-"), FO = new RegExp(`\\s*\\((?:about |around |over |nearly )?(?:${fO})(?:\\s+[a-z]+){0,2}(?:,\\s*all[- ]time)?\\)$`, "i"), iO = /^\s+(?:[A-Za-z_:`]+\s+){0,2}?(?:players?|peop … [truncated]
+                 const Yt = new RegExp(`(${It})(?![\\w%]|[.,:]\\d|\\s*%)`, "g"), zt = (0, UA.k)("\\w.,:%$#-"), Bt = new RegExp(`\\s*\\((?:about |around |over |nearly )?(?:${It})(?:\\s+[a-z]+){0,2}(?:,\\s*all[- ]time)?\\)$`, "i"), Jt = /^\s+(?:[A-Za-z_:`]+\s+){0,2}?(?:players?|peop … [truncated]
```

#### 1189. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14427-L14434` → after: `L14427-L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14427-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14427-L14434) · [Before (L14427-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14427-L14434)

```diff
-                 function pO(ss, ds, xs, fs) {
-                   return 0 === ds.size || 0 === xs.steps.length ? [] : (0, QJ.g)(ss, LO, VO).flatMap((Bs => {
-                     const Gs = Bs.index,
-                       Ys = Gs + Bs[0].length,
-                       Xs = rO(Bs[1]),
-                       rs = fs.every((ss => {
-                         let [ds, xs] = ss;
-                         return xs <= Gs || ds >= Ys
+                 function Vt(FF, cF, IF, KF) {
+                   return 0 === cF.size || 0 === IF.steps.length ? [] : (0, UA.g)(FF, Yt, zt).flatMap((sF => {
+                     const AF = sF.index,
+                       uF = AF + sF[0].length,
+                       iF = bt(sF[1]),
+                       bF = KF.every((FF => {
+                         let [cF, IF] = FF;
+                         return IF <= AF || cF >= uF
```

#### 1190. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14436-L14442` → after: `L14436-L14442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14436-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14436-L14442) · [Before (L14436-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14436-L14442)

```diff
-                       Es = xs.allTimeEvents.get(Xs);
-                     if (!rs || !ds.has(Xs) || void 0 === Es) return [];
-                     const qs = ss.slice(...sB(ss, Gs)),
-                       Ns = new Set((0, QJ.g)(qs, LO, VO).flatMap((ss => {
-                         var fs;
-                         const Bs = rO(ss[1]);
-                         return ds.has(Bs) ? (null !== (fs = xs.allTimeEvents.get(Bs)) && void 0 !== fs ? fs : []).map(EO) : []
+                       oF = IF.allTimeEvents.get(iF);
+                     if (!bF || !cF.has(iF) || void 0 === oF) return [];
+                     const rF = FF.slice(...EA(FF, AF)),
+                       GF = new Set((0, UA.g)(rF, Yt, zt).flatMap((FF => {
+                         var KF;
+                         const sF = bt(FF[1]);
+                         return cF.has(sF) ? (null !== (KF = IF.allTimeEvents.get(sF)) && void 0 !== KF ? KF : []).map(ot) : []
```

#### 1191. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14444-L14447` → after: `L14444-L14447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14444-L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14444-L14447) · [Before (L14444-L14447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14444-L14447)

```diff
-                       Ks = new Set(Es.map(EO)),
-                       ws = xs.steps.find((ss => {
-                         const ds = wO(qs, ss.to) && !Ns.has(EO(ss.to));
-                         return Ks.has(EO(ss.from)) && (ds || (0, QJ.g)(qs, new RegExp(`${ss.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, QJ.j)("\\d,")).length > 0)
+                       kF = new Set(oF.map(ot)),
+                       QF = IF.steps.find((FF => {
+                         const cF = Qt(rF, FF.to) && !GF.has(ot(FF.to));
+                         return kF.has(ot(FF.from)) && (cF || (0, UA.g)(rF, new RegExp(`${FF.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, UA.k)("\\d,")).length > 0)
```

#### 1192. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14449-L14452` → after: `L14449-L14452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14449-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14449-L14452) · [Before (L14449-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14449-L14452)

```diff
-                     if (void 0 !== ws) return ws.fromPlayers === Xs ? [] : [{
-                       start: Gs,
-                       end: Ys,
-                       text: ws.fromPlayers.toLocaleString("en-US")
+                     if (void 0 !== QF) return QF.fromPlayers === iF ? [] : [{
+                       start: AF,
+                       end: uF,
+                       text: QF.fromPlayers.toLocaleString("en-US")
```

#### 1193. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14454-L14466` → after: `L14454-L14466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14454-L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14454-L14466) · [Before (L14454-L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14454-L14466)

```diff
-                     const Ls = xs.steps.some((ss => [ss.from, ss.to].some((ss => function(ss, ds) {
-                         return KO(ds).some((ds => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${GB(ds)}(?![\\w]|\\.\\d)`, "i").test(ss)))
-                       }(qs, ss))))),
-                       Vs = xs.steps.some((ss => [ss.from, ss.to].some((ss => Ns.has(EO(ss)) && wO(qs, ss)))));
-                     if (!Ls || Vs || /\bthan\b/i.test(qs)) return [];
-                     const Fs = function(ss, ds, xs) {
-                       const fs = ss.lastIndexOf("(", ds),
-                         Bs = ss.indexOf(")", xs);
-                       if (-1 !== fs && -1 !== Bs && !ss.slice(fs, Bs).includes(")")) {
-                         const ds = FO.exec(ss.slice(0, Bs + 1));
-                         if (null !== ds && ds.index <= fs && ds.index + ds[0].length === Bs + 1) return {
-                           start: ds.index,
-                           end: Bs + 1,
+                     const YF = IF.steps.some((FF => [FF.from, FF.to].some((FF => function(FF, cF) {
+                         return kt(cF).some((cF => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${Ku(cF)}(?![\\w]|\\.\\d)`, "i").test(FF)))
+                       }(rF, FF))))),
+                       zF = IF.steps.some((FF => [FF.from, FF.to].some((FF => GF.has(ot(FF)) && Qt(rF, FF)))));
+                     if (!YF || zF || /\bthan\b/i.test(rF)) return [];
+                     const BF = function(FF, cF, IF) {
+                       const KF = FF.lastIndexOf("(", cF),
+                         sF = FF.indexOf(")", IF);
+                       if (-1 !== KF && -1 !== sF && !FF.slice(KF, sF).includes(")")) {
+                         const cF = Bt.exec(FF.slice(0, sF + 1));
+                         if (null !== cF && cF.index <= KF && cF.index + cF[0].length === sF + 1) return {
+                           start: cF.index,
+                           end: sF + 1,
```

#### 1194. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14470-L14479` → after: `L14470-L14479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14470-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14470-L14479) · [Before (L14470-L14479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14470-L14479)

```diff
-                       if (!iO.test(ss.slice(xs))) return null;
-                       const Gs = OO.exec(ss.slice(0, ds)),
-                         Ys = null === Gs ? ds : Gs.index,
-                         Xs = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(ss.slice(0, Ys)),
-                         rs = ss.slice(xs).replace(/^\s+(?:of\s+)?/i, ""),
-                         Es = ss.length - rs.length;
-                       return Xs ? {
-                         start: Ys,
-                         end: Es + 1,
-                         text: rs.charAt(0).toUpperCase()
+                       if (!Jt.test(FF.slice(IF))) return null;
+                       const AF = St.exec(FF.slice(0, cF)),
+                         uF = null === AF ? cF : AF.index,
+                         iF = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(FF.slice(0, uF)),
+                         bF = FF.slice(IF).replace(/^\s+(?:of\s+)?/i, ""),
+                         oF = FF.length - bF.length;
+                       return iF ? {
+                         start: uF,
+                         end: oF + 1,
+                         text: bF.charAt(0).toUpperCase()
```

#### 1195. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14481-L14482` → after: `L14481-L14482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14481-L14482) · [Before (L14481-L14482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14481-L14482)

```diff
-                         start: Ys,
-                         end: Es,
+                         start: uF,
+                         end: oF,
```

#### 1196. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14485-L14486` → after: `L14485-L14486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14485-L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14485-L14486) · [Before (L14485-L14486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14485-L14486)

```diff
-                     }(ss, Gs, Ys);
-                     return null === Fs ? [] : [Fs]
+                     }(FF, AF, uF);
+                     return null === BF ? [] : [BF]
```

#### 1197. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14489` → after: `L14489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14489) · [Before (L14489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14489)

```diff
-                 const uO = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i, gO = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+                 const tt = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i, Rt = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
```

#### 1198. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14491-L14498` → after: `L14491-L14498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14491-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14491-L14498) · [Before (L14491-L14498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14491-L14498)

```diff
-                 function eO(ss, ds, xs) {
-                   return 0 === ds.ratios.size ? [] : (0, QJ.g)(ss, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, QJ.o).flatMap((fs => {
-                     var Bs;
-                     const Gs = fs.index + fs[0].length,
-                       Ys = uO.exec(ss.slice(Gs)),
-                       Xs = xs.every((ss => {
-                         let [ds, xs] = ss;
-                         return xs <= fs.index || ds >= Gs
+                 function pt(FF, cF, IF) {
+                   return 0 === cF.ratios.size ? [] : (0, UA.g)(FF, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, UA.n).flatMap((KF => {
+                     var sF;
+                     const AF = KF.index + KF[0].length,
+                       uF = tt.exec(FF.slice(AF)),
+                       iF = IF.every((FF => {
+                         let [cF, IF] = FF;
+                         return IF <= KF.index || cF >= AF
```

#### 1199. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14500-L14505` → after: `L14500-L14505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14500-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14500-L14505) · [Before (L14500-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14500-L14505)

```diff
-                     if (null === Ys || !Xs || !ds.ratios.has(Number(fs[1]))) return [];
-                     const rs = null !== (Bs = Ys[2]) && void 0 !== Bs ? Bs : "";
-                     return ("" === rs || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(rs)) && ("" !== rs || gO.test(ss.slice(Math.max(0, fs.index - 80), fs.index))) ? [{
-                       start: Gs,
-                       end: Gs + Ys[0].length,
-                       text: `${Ys[1]}as many${rs} as`
+                     if (null === uF || !iF || !cF.ratios.has(Number(KF[1]))) return [];
+                     const bF = null !== (sF = uF[2]) && void 0 !== sF ? sF : "";
+                     return ("" === bF || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(bF)) && ("" !== bF || Rt.test(FF.slice(Math.max(0, KF.index - 80), KF.index))) ? [{
+                       start: AF,
+                       end: AF + uF[0].length,
+                       text: `${uF[1]}as many${bF} as`
```

#### 1200. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14509-L14525` → after: `L14509-L14525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14509-L14525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14509-L14525) · [Before (L14509-L14525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14509-L14525)

```diff
-                 const RO = 50, SO = JE, bO = 3, WO = .1, cO = .05, HO = 2, vO = 7, UO = 7, TO = 14, yO = 7, ZO = 2;
- 
-                 function CO(ss) {
-                   var ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es, qs, Ns, Ks;
-                   const ws = XL(ss),
-                     Ls = ss.stats,
-                     Vs = null === Ls ? null : (0, Bj.P)(Ls.rankingWindow),
-                     Fs = null !== (ds = null === (xs = ss.baseline) || void 0 === xs ? void 0 : xs.rankingWindow) && void 0 !== ds ? ds : null,
-                     is = null !== (fs = null === Ls || void 0 === Ls ? void 0 : Ls.sessionDurationHistogram) && void 0 !== fs ? fs : null,
-                     Os = null === is ? null : (0, Bj.U)(is.sessionCounts, is.maxBucketMinute),
-                     ps = ws.biggestProblem,
-                     us = (null !== (Bs = null === (Gs = ws.flow) || void 0 === Gs ? void 0 : Gs.steps) && void 0 !== Bs ? Bs : []).flatMap((ss => ss.isPastNearer ? [] : [{
-                       from: jE(ss.from),
-                       to: jE(ss.to),
-                       fromPlayers: ss.fromPlayers,
-                       toPlayers: ss.players,
- ... (1 more removed lines; see GitHub link above)
+                 const ft = 50, Mt = AG, et = 3, Dt = .1, Lt = .05, Ct = 2, xt = 7, qt = 7, Pt = 14, Tt = 7, dt = 2;
+ 
+                 function Xt(FF) {
+                   var cF, IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF;
+                   const QF = oB(FF),
+                     YF = FF.stats,
+                     zF = null === YF ? null : (0, sc.L)(YF.rankingWindow),
+                     BF = null !== (cF = null === (IF = FF.baseline) || void 0 === IF ? void 0 : IF.rankingWindow) && void 0 !== cF ? cF : null,
+                     JF = null !== (KF = null === YF || void 0 === YF ? void 0 : YF.sessionDurationHistogram) && void 0 !== KF ? KF : null,
+                     SF = null === JF ? null : (0, sc.U)(JF.sessionCounts, JF.maxBucketMinute),
+                     VF = QF.biggestProblem,
+                     tF = (null !== (sF = null === (AF = QF.flow) || void 0 === AF ? void 0 : AF.steps) && void 0 !== sF ? sF : []).flatMap((FF => FF.isPastNearer ? [] : [{
+                       from: cG(FF.from),
+                       to: cG(FF.to),
+                       fromPlayers: FF.fromPlayers,
+                       toPlayers: FF.players,
+ ... (1 more added lines; see GitHub link above)
```

#### 1201. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14527-L14528` → after: `L14527-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14527-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14527-L14528) · [Before (L14527-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14527-L14528)

```diff
-                       isBranch: !ss.isChain,
-                       isOrLater: ss.isOrLater,
+                       isBranch: !FF.isChain,
+                       isOrLater: FF.isOrLater,
```

#### 1202. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14531-L14539` → after: `L14531-L14539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14531-L14539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14531-L14539) · [Before (L14531-L14539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14531-L14539)

```diff
-                     gs = ws.progressions.flatMap((ss => {
-                       const ds = ds => dE(ss.eventType, ds);
-                       return ss.steps.flatMap((xs => xs.reached !== xs.to.players ? [] : [{
-                         from: ds(xs.from.value),
-                         to: ds(xs.to.value),
-                         fromPlayers: xs.from.players,
-                         toPlayers: xs.to.players,
-                         share: 100 * xs.share,
-                         group: `${ss.gameCategory}/${ss.eventType}`,
+                     RF = QF.progressions.flatMap((FF => {
+                       const cF = cF => IG(FF.eventType, cF);
+                       return FF.steps.flatMap((IF => IF.reached !== IF.to.players ? [] : [{
+                         from: cF(IF.from.value),
+                         to: cF(IF.to.value),
+                         fromPlayers: IF.from.players,
+                         toPlayers: IF.to.players,
+                         share: 100 * IF.share,
+                         group: `${FF.gameCategory}/${FF.eventType}`,
```

#### 1203. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14543-L14544` → after: `L14543-L14544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14543-L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14543-L14544) · [Before (L14543-L14544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14543-L14544)

```diff
-                           gameCategory: ss.gameCategory,
-                           eventType: ss.eventType,
+                           gameCategory: FF.gameCategory,
+                           eventType: FF.eventType,
```

#### 1204. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14549-L14550` → after: `L14549-L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14549-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14549-L14550) · [Before (L14549-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14549-L14550)

```diff
-                   let es = null;
-                   if ("dropoff" === (null === ps || void 0 === ps ? void 0 : ps.kind)) es = {
+                   let pF = null;
+                   if ("dropoff" === (null === VF || void 0 === VF ? void 0 : VF.kind)) pF = {
```

#### 1205. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14552` → after: `L14552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14552) · [Before (L14552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14552)

```diff
-                     minute: ps.minute.minute
+                     minute: VF.minute.minute
```

#### 1206. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14554` → after: `L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14554) · [Before (L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14554)

```diff
-                   else if ("flowStep" === (null === ps || void 0 === ps ? void 0 : ps.kind)) es = {
+                   else if ("flowStep" === (null === VF || void 0 === VF ? void 0 : VF.kind)) pF = {
```

#### 1207. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14556-L14557` → after: `L14556-L14557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14556-L14557) · [Before (L14556-L14557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14556-L14557)

```diff
-                     from: jE(ps.step.from),
-                     to: jE(ps.step.to)
+                     from: cG(VF.step.from),
+                     to: cG(VF.step.to)
```

#### 1208. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14559` → after: `L14559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14559) · [Before (L14559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14559)

```diff
-                   else if ("progressStep" === (null === ps || void 0 === ps ? void 0 : ps.kind)) {
+                   else if ("progressStep" === (null === VF || void 0 === VF ? void 0 : VF.kind)) {
```

#### 1209. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14561-L14563` → after: `L14561-L14563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14561-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14561-L14563) · [Before (L14561-L14563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14561-L14563)

```diff
-                       eventType: ss
-                     } = ps.progression;
-                     es = {
+                       eventType: FF
+                     } = VF.progression;
+                     pF = {
```

#### 1210. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14565-L14566` → after: `L14565-L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14565-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14565-L14566) · [Before (L14565-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14565-L14566)

```diff
-                       from: dE(ss, ps.step.from.value),
-                       to: dE(ss, ps.step.to.value)
+                       from: IG(FF, VF.step.from.value),
+                       to: IG(FF, VF.step.to.value)
```

#### 1211. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14568` → after: `L14568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14568) · [Before (L14568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14568)

```diff
-                   } else "playsFalling" === (null === ps || void 0 === ps ? void 0 : ps.kind) && (es = {
+                   } else "playsFalling" === (null === VF || void 0 === VF ? void 0 : VF.kind) && (pF = {
```

#### 1212. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14571-L14574` → after: `L14571-L14574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14571-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14571-L14574) · [Before (L14571-L14574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14571-L14574)

```diff
-                   const Rs = null === Ls ? [] : (0, Bj.X)(Ls).slice(-TO),
-                     Ss = null !== (Ys = null === Vs || void 0 === Vs ? void 0 : Vs.avgSessionMs) && void 0 !== Ys ? Ys : null,
-                     bs = null !== (Xs = null === Vs || void 0 === Vs ? void 0 : Vs.sessionsPerPlayer) && void 0 !== Xs ? Xs : null,
-                     Ws = null !== (rs = null === Vs || void 0 === Vs ? void 0 : Vs.avgDailyPlays) && void 0 !== rs ? rs : null;
+                   const fF = null === YF ? [] : (0, sc.Y)(YF).slice(-Pt),
+                     MF = null !== (uF = null === zF || void 0 === zF ? void 0 : zF.avgSessionMs) && void 0 !== uF ? uF : null,
+                     eF = null !== (iF = null === zF || void 0 === zF ? void 0 : zF.sessionsPerPlayer) && void 0 !== iF ? iF : null,
+                     DF = null !== (bF = null === zF || void 0 === zF ? void 0 : zF.avgDailyPlays) && void 0 !== bF ? bF : null;
```

#### 1213. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14576-L14581` → after: `L14576-L14581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14576-L14581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14576-L14581) · [Before (L14576-L14581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14576-L14581)

```diff
-                     dailyPlays: Ws,
-                     weeklyPlayers: null === Ls || Ls.rankingWindow.days !== UO ? null : Ls.rankingWindow.uniquePlayers,
-                     sessions: null === is || null === Os ? null : {
-                       days: is.days,
-                       percents: Os.points.map((ss => ss.percent)),
-                       typicalPercents: null !== (Es = null === (qs = ss.baseline) || void 0 === qs ? void 0 : qs.dropoffCurve.survivalPercents.map((ss => ss.p50))) && void 0 !== Es ? Es : []
+                     dailyPlays: DF,
+                     weeklyPlayers: null === YF || YF.rankingWindow.days !== qt ? null : YF.rankingWindow.uniquePlayers,
+                     sessions: null === JF || null === SF ? null : {
+                       days: JF.days,
+                       percents: SF.points.map((FF => FF.percent)),
+                       typicalPercents: null !== (oF = null === (rF = FF.baseline) || void 0 === rF ? void 0 : rF.dropoffCurve.survivalPercents.map((FF => FF.p50))) && void 0 !== oF ? oF : []
```

#### 1214. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14583-L14585` → after: `L14583-L14585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14583-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14583-L14585) · [Before (L14583-L14585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14583-L14585)

```diff
-                     averageSessionMinutes: null === Ss ? null : {
-                       now: Ss / 6e4,
-                       typical: null === Fs ? null : Fs.sessionMs.p50 / 6e4
+                     averageSessionMinutes: null === MF ? null : {
+                       now: MF / 6e4,
+                       typical: null === BF ? null : BF.sessionMs.p50 / 6e4
```

#### 1215. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14587-L14590` → after: `L14587-L14590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14587-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14587-L14590) · [Before (L14587-L14590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14587-L14590)

```diff
-                     sessionsPerPlayer: null === bs || null === Ls ? null : {
-                       now: bs,
-                       typical: null !== (Ns = null === Fs || void 0 === Fs ? void 0 : Fs.sessionsPerPlayer.p50) && void 0 !== Ns ? Ns : null,
-                       days: Ls.sessionsPerPlayerWindowDays
+                     sessionsPerPlayer: null === eF || null === YF ? null : {
+                       now: eF,
+                       typical: null !== (GF = null === BF || void 0 === BF ? void 0 : BF.sessionsPerPlayer.p50) && void 0 !== GF ? GF : null,
+                       days: YF.sessionsPerPlayerWindowDays
```

#### 1216. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14592-L14594` → after: `L14592-L14594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14592-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14592-L14594) · [Before (L14592-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14592-L14594)

```diff
-                     playsPerDay: null === Ws ? null : {
-                       now: Ws,
-                       typical: "playsFalling" === (null === ps || void 0 === ps ? void 0 : ps.kind) ? ps.previous : null !== (Ks = null === Fs || void 0 === Fs ? void 0 : Fs.dailyPlays.p50) && void 0 !== Ks ? Ks : null
+                     playsPerDay: null === DF ? null : {
+                       now: DF,
+                       typical: "playsFalling" === (null === VF || void 0 === VF ? void 0 : VF.kind) ? VF.previous : null !== (kF = null === BF || void 0 === BF ? void 0 : BF.dailyPlays.p50) && void 0 !== kF ? kF : null
```

#### 1217. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14597-L14598` → after: `L14597-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14597-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14597-L14598) · [Before (L14597-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14597-L14598)

```diff
-                       plays: Rs.flatMap((ss => null === ss.plays ? [] : [ss.plays])),
-                       sessionMinutes: Rs.flatMap((ss => null === ss.avgSessionMs ? [] : [ss.avgSessionMs / 6e4]))
+                       plays: fF.flatMap((FF => null === FF.plays ? [] : [FF.plays])),
+                       sessionMinutes: fF.flatMap((FF => null === FF.avgSessionMs ? [] : [FF.avgSessionMs / 6e4]))
```

#### 1218. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14600-L14606` → after: `L14600-L14606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14600-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14600-L14606) · [Before (L14600-L14606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14600-L14606)

```diff
-                     flowSteps: us,
-                     progressSteps: gs,
-                     problem: es,
-                     deaths: Lw(ss),
-                     heatmapEvents: ss.heatmaps.map((ss => ({
-                       gameCategory: ss.gameCategoryId,
-                       eventTypes: [...new Set(ss.events.map((ss => ss.eventType)))]
+                     flowSteps: tF,
+                     progressSteps: RF,
+                     problem: pF,
+                     deaths: Jz(FF),
+                     heatmapEvents: FF.heatmaps.map((FF => ({
+                       gameCategory: FF.gameCategoryId,
+                       eventTypes: [...new Set(FF.events.map((FF => FF.eventType)))]
```

#### 1219. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14608-L14609` → after: `L14608-L14609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14608-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14608-L14609) · [Before (L14608-L14609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14608-L14609)

```diff
-                     places: vi(ss),
-                     loggedValues: qB(ss)
+                     places: aV(FF),
+                     loggedValues: bu(FF)
```

#### 1220. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14613-L14616` → after: `L14613-L14616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14613-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14613-L14616) · [Before (L14613-L14616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14613-L14616)

```diff
-                 function AO(ss) {
-                   return [...ss.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((ss => {
-                     const ds = cd(ss[1]);
-                     return null === ds ? [] : [ds.key]
+                 function yt(FF) {
+                   return [...FF.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((FF => {
+                     const cF = DI(FF[1]);
+                     return null === cF ? [] : [cF.key]
```

#### 1221. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14620-L14622` → after: `L14620-L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14620-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14620-L14622) · [Before (L14620-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14620-L14622)

```diff
-                 function zO(ss) {
-                   const ds = ss => ss.flatMap((ss => [ss.text, ...ds(ss.children)]));
-                   return ss.blocks.flatMap((ss => "paragraph" === ss.kind ? [ss.text] : "list" === ss.kind ? ds(ss.items) : []))
+                 function lt(FF) {
+                   const cF = FF => FF.flatMap((FF => [FF.text, ...cF(FF.children)]));
+                   return FF.blocks.flatMap((FF => "paragraph" === FF.kind ? [FF.text] : "list" === FF.kind ? cF(FF.items) : []))
```

#### 1222. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14625-L14627` → after: `L14625-L14627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14625-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14625-L14627) · [Before (L14625-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14625-L14627)

```diff
-                 function aO(ss, ds) {
-                   const xs = nJ(ds.toLowerCase());
-                   return (0, QJ.g)(ss.toLowerCase(), new RegExp(`${xs}(?![\\w])`), (0, QJ.j)("\\w")).length > 0
+                 function Ht(FF, cF) {
+                   const IF = nA(cF.toLowerCase());
+                   return (0, UA.g)(FF.toLowerCase(), new RegExp(`${IF}(?![\\w])`), (0, UA.k)("\\w")).length > 0
```

#### 1223. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14630-L14634` → after: `L14630-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14630-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14630-L14634) · [Before (L14630-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14630-L14634)

```diff
-                 function lO(ss, ds, xs) {
-                   var fs;
-                   const Bs = ss.filter((ss => aO(ds, ss.from) && aO(ds, ss.to))).sort(((ss, ds) => ds.fromPlayers - ss.fromPlayers)),
-                     Gs = null === xs || "flowStep" !== xs.kind && "progressStep" !== xs.kind ? void 0 : ss.find((ss => ss.from === xs.from && ss.to === xs.to));
-                   return void 0 === Gs || 0 !== Bs.length && !Bs.includes(Gs) ? null !== (fs = Bs[0]) && void 0 !== fs ? fs : null : Gs
+                 function Ot(FF, cF, IF) {
+                   var KF;
+                   const sF = FF.filter((FF => Ht(cF, FF.from) && Ht(cF, FF.to))).sort(((FF, cF) => cF.fromPlayers - FF.fromPlayers)),
+                     AF = null === IF || "flowStep" !== IF.kind && "progressStep" !== IF.kind ? void 0 : FF.find((FF => FF.from === IF.from && FF.to === IF.to));
+                   return void 0 === AF || 0 !== sF.length && !sF.includes(AF) ? null !== (KF = sF[0]) && void 0 !== KF ? KF : null : AF
```

#### 1224. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14637-L14638` → after: `L14637-L14638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14637-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14637-L14638) · [Before (L14637-L14638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14637-L14638)

```diff
-                 function oO(ss) {
-                   return ss < 100 ? Math.max(10, 10 * Math.round(ss / 10)) : Number(ss.toPrecision(2))
+                 function Ut(FF) {
+                   return FF < 100 ? Math.max(10, 10 * Math.round(FF / 10)) : Number(FF.toPrecision(2))
```

#### 1225. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14641-L14642` → after: `L14641-L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14641-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14641-L14642) · [Before (L14641-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14641-L14642)

```diff
-                 function mO(ss) {
-                   return ss < 1e3 ? Math.round(ss) : Number(ss.toPrecision(2))
+                 function ht(FF) {
+                   return FF < 1e3 ? Math.round(FF) : Number(FF.toPrecision(2))
```

#### 1226. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14645-L14647` → after: `L14645-L14647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14645-L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14645-L14647) · [Before (L14645-L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14645-L14647)

```diff
-                 function IO(ss, ds) {
-                   const xs = Math.max(bO, null === ds ? 0 : (ds - ss) * WO);
-                   return Math.min(99, Math.round(ss + xs))
+                 function mt(FF, cF) {
+                   const IF = Math.max(et, null === cF ? 0 : (cF - FF) * Dt);
+                   return Math.min(99, Math.round(FF + IF))
```

#### 1227. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14650-L14651` → after: `L14650-L14651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14650-L14651) · [Before (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14650-L14651)

```diff
-                 function QO(ss, ds, xs) {
-                   return ss + Math.max(ss * cO, null === ds ? 0 : (ds - ss) * WO, xs)
+                 function nt(FF, cF, IF) {
+                   return FF + Math.max(FF * Lt, null === cF ? 0 : (cF - FF) * Dt, IF)
```

#### 1228. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14653` → after: `L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14653) · [Before (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14653)

```diff
-                 const kO = {
+                 const Zt = {
```

#### 1229. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14663` → after: `L14663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14663) · [Before (L14663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14663)

```diff
-                 }, PO = `(\\d{1,2}|${Object.keys(kO).join("|")})`, nO = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${PO}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${PO}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|pr … [truncated]
+                 }, jt = `(\\d{1,2}|${Object.keys(Zt).join("|")})`, Nt = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${jt}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${jt}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|pr … [truncated]
```

#### 1230. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14665-L14667` → after: `L14665-L14667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14665-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14665-L14667) · [Before (L14665-L14667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14665-L14667)

```diff
-                 function DO(ss) {
-                   var ds;
-                   return null !== (ds = kO[ss.toLowerCase()]) && void 0 !== ds ? ds : Number(ss)
+                 function Wt(FF) {
+                   var cF;
+                   return null !== (cF = Zt[FF.toLowerCase()]) && void 0 !== cF ? cF : Number(FF)
```

#### 1231. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14670-L14671` → after: `L14670-L14671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14670-L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14670-L14671) · [Before (L14670-L14671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14670-L14671)

```diff
-                 function sp(ss, ds) {
-                   return null === ds || ds * ss < RO ? null : {
+                 function vt(FF, cF) {
+                   return null === cF || cF * FF < ft ? null : {
```

#### 1232. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14673-L14674` → after: `L14673-L14674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14673-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14673-L14674) · [Before (L14673-L14674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14673-L14674)

```diff
-                     days: ss,
-                     count: oO(ds * ss),
+                     days: FF,
+                     count: Ut(cF * FF),
```

#### 1233. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14679-L14682` → after: `L14679-L14682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14679-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14679-L14682) · [Before (L14679-L14682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14679-L14682)

```diff
-                 function jp(ss) {
-                   if (ss.length < yO) return null;
-                   const ds = ss.slice(1).reduce(((ds, xs, fs) => ds + (xs - ss[fs]) ** 2), 0) / (2 * (ss.length - 1)),
-                     xs = ss.slice(-vO);
+                 function FR(FF) {
+                   if (FF.length < Tt) return null;
+                   const cF = FF.slice(1).reduce(((cF, IF, KF) => cF + (IF - FF[KF]) ** 2), 0) / (2 * (FF.length - 1)),
+                     IF = FF.slice(-xt);
```

#### 1234. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14684-L14686` → after: `L14684-L14686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14684-L14686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14684-L14686) · [Before (L14684-L14686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14684-L14686)

```diff
-                     low: Math.min(...xs),
-                     high: Math.max(...xs),
-                     averageMargin: ZO * Math.sqrt(ds / vO)
+                     low: Math.min(...IF),
+                     high: Math.max(...IF),
+                     averageMargin: dt * Math.sqrt(cF / xt)
```

#### 1235. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14690-L14691` → after: `L14690-L14691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14690-L14691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14690-L14691) · [Before (L14690-L14691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14690-L14691)

```diff
-                 function dp(ss, ds) {
-                   return null === ss || ss <= 0 || ss * vO < RO ? null : null !== ds ? {
+                 function cR(FF, cF) {
+                   return null === FF || FF <= 0 || FF * xt < ft ? null : null !== cF ? {
```

#### 1236. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14693` → after: `L14693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14693) · [Before (L14693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14693)

```diff
-                     days: vO,
+                     days: xt,
```

#### 1237. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14695-L14696` → after: `L14695-L14696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14695-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14695-L14696) · [Before (L14695-L14696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14695-L14696)

```diff
-                       low: ds.low,
-                       high: ds.high
+                       low: cF.low,
+                       high: cF.high
```

#### 1238. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14700` → after: `L14700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14700) · [Before (L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14700)

```diff
-                     days: Math.min(vO, Math.max(HO, Math.ceil(RO / ss))),
+                     days: Math.min(xt, Math.max(Ct, Math.ceil(ft / FF))),
```

#### 1239. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14705-L14715` → after: `L14705-L14715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14705-L14715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14705-L14715) · [Before (L14705-L14715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14705-L14715)

```diff
-                 function xp(ss, ds) {
-                   var xs, fs;
-                   const Bs = (null !== ss && void 0 !== ss ? ss : "").split("\n").filter((ss => "" !== ss.trim())),
-                     Gs = 1 === Bs.length ? dr(Bs[0]) : null;
-                   if (null === Gs || null === ds) return null;
-                   let Ys = Gs.path,
-                     Xs = null !== (xs = ds.get(Ys)) && void 0 !== xs ? xs : null;
-                   if (null === Xs && !Ys.includes(".")) {
-                     const ss = [...ds].filter((ss => {
-                       let [ds] = ss;
-                       return ds.endsWith(`.${Gs.path}`)
+                 function IR(FF, cF) {
+                   var IF, KF;
+                   const sF = (null !== FF && void 0 !== FF ? FF : "").split("\n").filter((FF => "" !== FF.trim())),
+                     AF = 1 === sF.length ? Ir(sF[0]) : null;
+                   if (null === AF || null === cF) return null;
+                   let uF = AF.path,
+                     iF = null !== (IF = cF.get(uF)) && void 0 !== IF ? IF : null;
+                   if (null === iF && !uF.includes(".")) {
+                     const FF = [...cF].filter((FF => {
+                       let [cF] = FF;
+                       return cF.endsWith(`.${AF.path}`)
```

#### 1240. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14717` → after: `L14717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14717) · [Before (L14717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14717)

```diff
-                     Ys = 1 === ss.length ? ss[0][0] : Ys, Xs = 1 === ss.length ? ss[0][1] : null
+                     uF = 1 === FF.length ? FF[0][0] : uF, iF = 1 === FF.length ? FF[0][1] : null
```

#### 1241. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14719-L14722` → after: `L14719-L14722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14719-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14719-L14722) · [Before (L14719-L14722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14719-L14722)

```diff
-                   const rs = null === Xs ? null : null === (fs = dr(Xs)) || void 0 === fs ? void 0 : fs.value,
-                     Es = ss => ss.replace(/\s+/g, "");
-                   if (null === Xs || void 0 === rs || null === rs || Es(rs) === Es(Gs.value)) return null;
-                   const qs = Ys.lastIndexOf(".");
+                   const bF = null === iF ? null : null === (KF = Ir(iF)) || void 0 === KF ? void 0 : KF.value,
+                     oF = FF => FF.replace(/\s+/g, "");
+                   if (null === iF || void 0 === bF || null === bF || oF(bF) === oF(AF.value)) return null;
+                   const rF = uF.lastIndexOf(".");
```

#### 1242. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14724-L14725` → after: `L14724-L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14724-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14724-L14725) · [Before (L14724-L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14724-L14725)

```diff
-                     line: Xs,
-                     inside: -1 === qs ? null : Ys.slice(0, qs)
+                     line: iF,
+                     inside: -1 === rF ? null : uF.slice(0, rF)
```

#### 1243. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14729-L14734` → after: `L14729-L14734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14729-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14729-L14734) · [Before (L14729-L14734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14729-L14734)

```diff
-                 function fp(ss) {
-                   var ds, xs;
-                   const fs = null === ss ? null : null !== (ds = null !== (xs = (0, QJ.g)(ss, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, QJ.j)("\\w.,"))[0]) && void 0 !== xs ? xs : (0, QJ.g)(ss, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+ … [truncated]
-                   return null === fs ? null : {
-                     now: Number(fs[1].replace(/,/g, "")),
-                     target: Number(fs[2].replace(/,/g, ""))
+                 function KR(FF) {
+                   var cF, IF;
+                   const KF = null === FF ? null : null !== (cF = null !== (IF = (0, UA.g)(FF, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, UA.k)("\\w.,"))[0]) && void 0 !== IF ? IF : (0, UA.g)(FF, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+ … [truncated]
+                   return null === KF ? null : {
+                     now: Number(KF[1].replace(/,/g, "")),
+                     target: Number(KF[2].replace(/,/g, ""))
```

#### 1244. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14738-L14739` → after: `L14738-L14739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14738-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14738-L14739) · [Before (L14738-L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14738-L14739)

```diff
-                 function Jp(ss) {
-                   return "playersStillPlaying" === ss ? "sessionDropoff" : ss
+                 function sR(FF) {
+                   return "playersStillPlaying" === FF ? "sessionDropoff" : FF
```

#### 1245. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14742-L14744` → after: `L14742-L14744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14742-L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14742-L14744) · [Before (L14742-L14744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14742-L14744)

```diff
-                 function Bp(ss, ds, xs, fs) {
-                   let Bs = null;
-                   if (null !== ds) Bs = Jp(ds.statKey) === Jp(xs) ? fp(ds.change) : null;
+                 function AR(FF, cF, IF, KF) {
+                   let sF = null;
+                   if (null !== cF) sF = sR(cF.statKey) === sR(IF) ? KR(cF.change) : null;
```

#### 1246. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14746-L14766` → after: `L14746-L14766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14746-L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14746-L14766) · [Before (L14746-L14766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14746-L14766)

```diff
-                     var Gs;
-                     const ds = zO(ss).find((ss => /\b(check|target|aim)\b/i.test(ss) && null !== fp(ss)));
-                     Bs = null !== (Gs = fp(ss.target)) && void 0 !== Gs ? Gs : fp(null !== ds && void 0 !== ds ? ds : null)
-                   }
-                   return null === Bs || ! function(ss, ds) {
-                     return Math.abs(ss - ds) <= (ds >= 10 ? Math.max(.5, .01 * ds) : .05) + 1e-9
-                   }(Bs.now, fs) || Bs.target <= fs ? null : Bs.target
-                 }
- 
-                 function Gp(ss, ds, xs, fs) {
-                   var Bs, Gs, Ys;
-                   const Xs = function(ss, ds) {
-                     const xs = null === ss.target ? void 0 : AO(ss.target)[0];
-                     if (void 0 !== xs) return xs;
-                     if (null !== ds) return ds.statKey;
-                     const fs = zO(ss).find((ss => /\b(check|target|aim)\b/i.test(ss) && AO(ss).length > 0));
- ... (5 more removed lines; see GitHub link above)
+                     var AF;
+                     const cF = lt(FF).find((FF => /\b(check|target|aim)\b/i.test(FF) && null !== KR(FF)));
+                     sF = null !== (AF = KR(FF.target)) && void 0 !== AF ? AF : KR(null !== cF && void 0 !== cF ? cF : null)
+                   }
+                   return null === sF || ! function(FF, cF) {
+                     return Math.abs(FF - cF) <= (cF >= 10 ? Math.max(.5, .01 * cF) : .05) + 1e-9
+                   }(sF.now, KF) || sF.target <= KF ? null : sF.target
+                 }
+ 
+                 function uR(FF, cF, IF, KF) {
+                   var sF, AF, uF;
+                   const iF = function(FF, cF) {
+                     const IF = null === FF.target ? void 0 : yt(FF.target)[0];
+                     if (void 0 !== IF) return IF;
+                     if (null !== cF) return cF.statKey;
+                     const KF = lt(FF).find((FF => /\b(check|target|aim)\b/i.test(FF) && yt(FF).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1247. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14769-L14788` → after: `L14769-L14788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14769-L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14769-L14788) · [Before (L14769-L14788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14769-L14788)

```diff
-                         var Bs, Gs, Ys;
-                         const ss = fs.sessions;
-                         if (null === ss) return null;
-                         const xs = function(ss) {
-                             var ds;
-                             if (null === ss) return null;
-                             if (/\bfirst minute\b/i.test(ss)) return 1;
-                             const xs = ss.replace(/\[\[[^\]]*\]\]/g, ""),
-                               fs = null !== (ds = (0, QJ.g)(xs, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, QJ.j)("\\w."))[0]) && void 0 !== ds ? ds : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(xs);
-                             return null === fs ? null : Number(fs[1])
-                           }(ds.target),
-                           Xs = null === xs ? function(ss, ds) {
-                             var xs;
-                             if (null === ss) return null;
-                             const fs = ss => ss >= 1 && void 0 !== ds[ss],
-                               Bs = tO.exec(ss);
- ... (4 more removed lines; see GitHub link above)
+                         var sF, AF, uF;
+                         const FF = KF.sessions;
+                         if (null === FF) return null;
+                         const IF = function(FF) {
+                             var cF;
+                             if (null === FF) return null;
+                             if (/\bfirst minute\b/i.test(FF)) return 1;
+                             const IF = FF.replace(/\[\[[^\]]*\]\]/g, ""),
+                               KF = null !== (cF = (0, UA.g)(IF, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, UA.k)("\\w."))[0]) && void 0 !== cF ? cF : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(IF);
+                             return null === KF ? null : Number(KF[1])
+                           }(cF.target),
+                           iF = null === IF ? function(FF, cF) {
+                             var IF;
+                             if (null === FF) return null;
+                             const KF = FF => FF >= 1 && void 0 !== cF[FF],
+                               sF = Et.exec(FF);
+ ... (4 more added lines; see GitHub link above)
```

#### 1248. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14792-L14799` → after: `L14792-L14799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14792-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14792-L14799) · [Before (L14792-L14799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14792-L14799)

```diff
-                             for (const Xs of nO) {
-                               const ds = Xs.exec(ss);
-                               if (null !== ds) {
-                                 const ss = DO(ds[1]),
-                                   xs = hO.find((ds => ds > ss && fs(ds)));
-                                 return void 0 === xs ? null : {
-                                   minutes: xs,
-                                   after: ss
+                             for (const iF of Nt) {
+                               const cF = iF.exec(FF);
+                               if (null !== cF) {
+                                 const FF = Wt(cF[1]),
+                                   IF = gt.find((cF => cF > FF && KF(cF)));
+                                 return void 0 === IF ? null : {
+                                   minutes: IF,
+                                   after: FF
```

#### 1249. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14803-L14806` → after: `L14803-L14806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14803-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14803-L14806) · [Before (L14803-L14806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14803-L14806)

```diff
-                             const Gs = MO.exec(ss),
-                               Ys = null === Gs ? null : DO(null !== (xs = Gs[1]) && void 0 !== xs ? xs : Gs[2]);
-                             return null !== Ys && fs(Ys) ? {
-                               minutes: Ys,
+                             const AF = wt.exec(FF),
+                               uF = null === AF ? null : Wt(null !== (IF = AF[1]) && void 0 !== IF ? IF : AF[2]);
+                             return null !== uF && KF(uF) ? {
+                               minutes: uF,
```

#### 1250. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14809-L14814` → after: `L14809-L14814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14809-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14809-L14814) · [Before (L14809-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14809-L14814)

```diff
-                           }(ds.title, ss.percents) : null,
-                           rs = null !== (Bs = null !== xs && void 0 !== xs ? xs : null === Xs || void 0 === Xs ? void 0 : Xs.minutes) && void 0 !== Bs ? Bs : "dropoff" === (null === (Gs = fs.problem) || void 0 === Gs ? void 0 : Gs.kind) ? fs.problem.minute : Bj.l,
-                           Es = ss.percents[rs],
-                           qs = sp(ss.days, fs.dailyPlays);
-                         return void 0 === Es || rs < 1 || null === qs ? null : {
-                           measure: null === Xs || null === Xs.after ? {
+                           }(cF.title, FF.percents) : null,
+                           bF = null !== (sF = null !== IF && void 0 !== IF ? IF : null === iF || void 0 === iF ? void 0 : iF.minutes) && void 0 !== sF ? sF : "dropoff" === (null === (AF = KF.problem) || void 0 === AF ? void 0 : AF.kind) ? KF.problem.minute : sc.m,
+                           oF = FF.percents[bF],
+                           rF = vt(FF.days, KF.dailyPlays);
+                         return void 0 === oF || bF < 1 || null === rF ? null : {
+                           measure: null === iF || null === iF.after ? {
```

#### 1251. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14816` → after: `L14816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14816) · [Before (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14816)

```diff
-                             minutes: rs
+                             minutes: bF
```

#### 1252. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14819-L14820` → after: `L14819-L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14819-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14819-L14820) · [Before (L14819-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14819-L14820)

```diff
-                             minutes: rs,
-                             after: Xs.after
+                             minutes: bF,
+                             after: iF.after
```

#### 1253. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14822-L14824` → after: `L14822-L14824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14822-L14824) · [Before (L14822-L14824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14822-L14824)

```diff
-                           now: Math.round(Es),
-                           helped: IO(Es, null !== (Ys = ss.typicalPercents[rs]) && void 0 !== Ys ? Ys : null),
-                           wait: qs
+                           now: Math.round(oF),
+                           helped: mt(oF, null !== (uF = FF.typicalPercents[bF]) && void 0 !== uF ? uF : null),
+                           wait: rF
```

#### 1254. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14828-L14833` → after: `L14828-L14833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14828-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14828-L14833) · [Before (L14828-L14833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14828-L14833)

```diff
-                         const ss = lO(fs.flowSteps, xs, fs.problem);
-                         if (null === ss || ss.fromPlayers < SO) return null;
-                         const ds = function(ss, ds, xs) {
-                             const fs = Math.max(ds.fromPlayers, ...ss.filter((ss => ss.group === ds.group)).map((ss => ss.fromPlayers)));
-                             return null === xs || xs <= 0 || fs <= xs ? {
-                               players: ds.fromPlayers,
+                         const FF = Ot(KF.flowSteps, IF, KF.problem);
+                         if (null === FF || FF.fromPlayers < Mt) return null;
+                         const cF = function(FF, cF, IF) {
+                             const KF = Math.max(cF.fromPlayers, ...FF.filter((FF => FF.group === cF.group)).map((FF => FF.fromPlayers)));
+                             return null === IF || IF <= 0 || KF <= IF ? {
+                               players: cF.fromPlayers,
```

#### 1255. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14836` → after: `L14836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14836) · [Before (L14836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14836)

```diff
-                               players: ds.fromPlayers * xs / fs,
+                               players: cF.fromPlayers * IF / KF,
```

#### 1256. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14839-L14841` → after: `L14839-L14841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14839-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14839-L14841) · [Before (L14839-L14841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14839-L14841)

```diff
-                           }(fs.flowSteps, ss, fs.weeklyPlayers),
-                           Bs = ds.isScaled && ds.players < 100 ? Math.round(ds.players) : oO(ds.players),
-                           Gs = {
+                           }(KF.flowSteps, FF, KF.weeklyPlayers),
+                           sF = cF.isScaled && cF.players < 100 ? Math.round(cF.players) : Ut(cF.players),
+                           AF = {
```

#### 1257. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14843-L14844` → after: `L14843-L14844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14843-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14843-L14844) · [Before (L14843-L14844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14843-L14844)

```diff
-                             days: UO,
-                             count: Bs,
+                             days: qt,
+                             count: sF,
```

#### 1258. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14850-L14852` → after: `L14850-L14852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14850-L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14850-L14852) · [Before (L14850-L14852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14850-L14852)

```diff
-                             from: ss.from,
-                             to: ss.to,
-                             isOrLater: ss.isOrLater
+                             from: FF.from,
+                             to: FF.to,
+                             isOrLater: FF.isOrLater
```

#### 1259. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14854-L14856` → after: `L14854-L14856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14854-L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14854-L14856) · [Before (L14854-L14856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14854-L14856)

```diff
-                           now: Math.round(ss.share),
-                           helped: IO(ss.share, Xp(fs.flowSteps, ss)),
-                           wait: Gs
+                           now: Math.round(FF.share),
+                           helped: mt(FF.share, bR(KF.flowSteps, FF)),
+                           wait: AF
```

#### 1260. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14860-L14864` → after: `L14860-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14860-L14864) · [Before (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14860-L14864)

```diff
-                         const ss = lO(fs.progressSteps, xs, fs.problem);
-                         if (null === ss || ss.fromPlayers < SO) return null;
-                         const ds = IO(ss.share, Xp(fs.progressSteps, ss)),
-                           Bs = null !== fs.weeklyPlayers ? 2 * fs.weeklyPlayers / UO : null === fs.dailyPlays ? 1 / 0 : 2 * fs.dailyPlays,
-                           Gs = oO(Math.max(RO, Math.min(.1 * ss.fromPlayers, Bs)));
+                         const FF = Ot(KF.progressSteps, IF, KF.problem);
+                         if (null === FF || FF.fromPlayers < Mt) return null;
+                         const cF = mt(FF.share, bR(KF.progressSteps, FF)),
+                           sF = null !== KF.weeklyPlayers ? 2 * KF.weeklyPlayers / qt : null === KF.dailyPlays ? 1 / 0 : 2 * KF.dailyPlays,
+                           AF = Ut(Math.max(ft, Math.min(.1 * FF.fromPlayers, sF)));
```

#### 1261. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14868-L14871` → after: `L14868-L14871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14868-L14871) · [Before (L14868-L14871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14868-L14871)

```diff
-                             from: ss.from,
-                             to: ss.to,
-                             fromPlayers: ss.fromPlayers,
-                             toPlayers: ss.toPlayers
+                             from: FF.from,
+                             to: FF.to,
+                             fromPlayers: FF.fromPlayers,
+                             toPlayers: FF.toPlayers
```

#### 1262. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14873-L14875` → after: `L14873-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14873-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14873-L14875) · [Before (L14873-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14873-L14875)

```diff
-                           selection: ss.selection,
-                           now: Math.round(ss.share),
-                           helped: ds,
+                           selection: FF.selection,
+                           now: Math.round(FF.share),
+                           helped: cF,
```

#### 1263. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14878-L14882` → after: `L14878-L14882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14878-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14878-L14882) · [Before (L14878-L14882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14878-L14882)

```diff
-                             at: ss.from,
-                             players: ss.fromPlayers + Gs,
-                             more: Gs,
-                             helpedAt: ss.to,
-                             helpedPlayers: Yp(ss.toPlayers, ds, Gs)
+                             at: FF.from,
+                             players: FF.fromPlayers + AF,
+                             more: AF,
+                             helpedAt: FF.to,
+                             helpedPlayers: iR(FF.toPlayers, cF, AF)
```

#### 1264. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14887-L14892` → after: `L14887-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14887-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14887-L14892) · [Before (L14887-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14887-L14892)

```diff
-                         var Xs;
-                         const ss = fs.playsPerDay,
-                           ds = jp(fs.dailySeries.plays),
-                           xs = dp(fs.dailyPlays, ds);
-                         if (null === ss || null === xs) return null;
-                         const Bs = Math.max(QO(ss.now, ss.typical, 1), ss.now + (null !== (Xs = null === ds || void 0 === ds ? void 0 : ds.averageMargin) && void 0 !== Xs ? Xs : 0));
+                         var iF;
+                         const FF = KF.playsPerDay,
+                           cF = FR(KF.dailySeries.plays),
+                           IF = cR(KF.dailyPlays, cF);
+                         if (null === FF || null === IF) return null;
+                         const sF = Math.max(nt(FF.now, FF.typical, 1), FF.now + (null !== (iF = null === cF || void 0 === cF ? void 0 : cF.averageMargin) && void 0 !== iF ? iF : 0));
```

#### 1265. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14897-L14900` → after: `L14897-L14900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14897-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14897-L14900) · [Before (L14897-L14900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14897-L14900)

```diff
-                           now: Math.round(ss.now),
-                           helped: Bs < 1e3 ? Math.round(Bs) : Number(Bs.toPrecision(3)),
-                           wait: "days" === xs.kind && null !== xs.swing ? {
-                             ...xs,
+                           now: Math.round(FF.now),
+                           helped: sF < 1e3 ? Math.round(sF) : Number(sF.toPrecision(3)),
+                           wait: "days" === IF.kind && null !== IF.swing ? {
+                             ...IF,
```

#### 1266. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14902-L14903` → after: `L14902-L14903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14902-L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14902-L14903) · [Before (L14902-L14903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14902-L14903)

```diff
-                               low: mO(xs.swing.low),
-                               high: mO(xs.swing.high)
+                               low: ht(IF.swing.low),
+                               high: ht(IF.swing.high)
```

#### 1267. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14905` → after: `L14905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14905) · [Before (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14905)

```diff
-                           } : xs
+                           } : IF
```

#### 1268. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14909-L14914` → after: `L14909-L14914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14909-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14909-L14914) · [Before (L14909-L14914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14909-L14914)

```diff
-                         var rs;
-                         const ss = fs.averageSessionMinutes,
-                           ds = jp(fs.dailySeries.sessionMinutes),
-                           xs = dp(fs.dailyPlays, ds);
-                         if (null === ss || null === xs) return null;
-                         const Bs = ss => Math.round(10 * ss) / 10;
+                         var bF;
+                         const FF = KF.averageSessionMinutes,
+                           cF = FR(KF.dailySeries.sessionMinutes),
+                           IF = cR(KF.dailyPlays, cF);
+                         if (null === FF || null === IF) return null;
+                         const sF = FF => Math.round(10 * FF) / 10;
```

#### 1269. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14919-L14922` → after: `L14919-L14922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14919-L14922) · [Before (L14919-L14922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14919-L14922)

```diff
-                           now: Bs(ss.now),
-                           helped: Bs(Math.max(QO(ss.now, ss.typical, .1), ss.now + (null !== (rs = null === ds || void 0 === ds ? void 0 : ds.averageMargin) && void 0 !== rs ? rs : 0))),
-                           wait: "days" === xs.kind && null !== xs.swing ? {
-                             ...xs,
+                           now: sF(FF.now),
+                           helped: sF(Math.max(nt(FF.now, FF.typical, .1), FF.now + (null !== (bF = null === cF || void 0 === cF ? void 0 : cF.averageMargin) && void 0 !== bF ? bF : 0))),
+                           wait: "days" === IF.kind && null !== IF.swing ? {
+                             ...IF,
```

#### 1270. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14924-L14925` → after: `L14924-L14925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14924-L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14924-L14925) · [Before (L14924-L14925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14924-L14925)

```diff
-                               low: Bs(xs.swing.low),
-                               high: Bs(xs.swing.high)
+                               low: sF(IF.swing.low),
+                               high: sF(IF.swing.high)
```

#### 1271. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14927` → after: `L14927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14927) · [Before (L14927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14927)

```diff
-                           } : xs
+                           } : IF
```

#### 1272. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14931-L14934` → after: `L14931-L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14931-L14934) · [Before (L14931-L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14931-L14934)

```diff
-                         const ss = fs.sessionsPerPlayer,
-                           ds = null === ss ? null : sp(ss.days, fs.dailyPlays);
-                         if (null === ss || null === ds) return null;
-                         const xs = ss => Math.round(100 * ss) / 100;
+                         const FF = KF.sessionsPerPlayer,
+                           cF = null === FF ? null : vt(FF.days, KF.dailyPlays);
+                         if (null === FF || null === cF) return null;
+                         const IF = FF => Math.round(100 * FF) / 100;
```

#### 1273. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14938` → after: `L14938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14938) · [Before (L14938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14938)

```diff
-                             days: ss.days
+                             days: FF.days
```

#### 1274. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14940-L14942` → after: `L14940-L14942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14940-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14940-L14942) · [Before (L14940-L14942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14940-L14942)

```diff
-                           now: xs(ss.now),
-                           helped: xs(ss.now + Math.max(.05, null === ss.typical ? 0 : (ss.typical - ss.now) * WO)),
-                           wait: ds
+                           now: IF(FF.now),
+                           helped: IF(FF.now + Math.max(.05, null === FF.typical ? 0 : (FF.typical - FF.now) * Dt)),
+                           wait: cF
```

#### 1275. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14948-L14952` → after: `L14948-L14952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14948-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14948-L14952) · [Before (L14948-L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14948-L14952)

```diff
-                   }(Xs, ss, [null !== (Bs = ss.title) && void 0 !== Bs ? Bs : "", ...zO(ss), null !== (Gs = ss.target) && void 0 !== Gs ? Gs : ""].join("\n"), ds);
-                   if (null === rs) return null;
-                   const Es = Bp(ss, xs, Xs, rs.now);
-                   let qs = null === Es ? rs.helped : Math.min(rs.helped, Es);
-                   if (null !== Es && Es - qs < (qs - rs.now) / 2 && (qs = Es), qs <= rs.now) return null;
+                   }(iF, FF, [null !== (sF = FF.title) && void 0 !== sF ? sF : "", ...lt(FF), null !== (AF = FF.target) && void 0 !== AF ? AF : ""].join("\n"), cF);
+                   if (null === bF) return null;
+                   const oF = AR(FF, IF, iF, bF.now);
+                   let rF = null === oF ? bF.helped : Math.min(bF.helped, oF);
+                   if (null !== oF && oF - rF < (rF - bF.now) / 2 && (rF = oF), rF <= bF.now) return null;
```

#### 1276. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14954-L14958` → after: `L14954-L14958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14954-L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14954-L14958) · [Before (L14954-L14958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14954-L14958)

```diff
-                     measure: Ns
-                   } = rs, Ks = "players" === rs.wait.kind && "progressStep" === Ns.kind ? {
-                     ...rs.wait,
-                     helpedPlayers: Yp(Ns.toPlayers, qs, rs.wait.more)
-                   } : rs.wait;
+                     measure: GF
+                   } = bF, kF = "players" === bF.wait.kind && "progressStep" === GF.kind ? {
+                     ...bF.wait,
+                     helpedPlayers: iR(GF.toPlayers, rF, bF.wait.more)
+                   } : bF.wait;
```

#### 1277. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14960-L14966` → after: `L14960-L14966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14960-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14960-L14966) · [Before (L14960-L14966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14960-L14966)

```diff
-                     statKey: Xs,
-                     ...rs,
-                     selection: null !== (Ys = rs.selection) && void 0 !== Ys ? Ys : null,
-                     helped: qs,
-                     goal: Es,
-                     wait: Ks,
-                     undo: xp(ss.code, fs)
+                     statKey: iF,
+                     ...bF,
+                     selection: null !== (uF = bF.selection) && void 0 !== uF ? uF : null,
+                     helped: rF,
+                     goal: oF,
+                     wait: kF,
+                     undo: IR(FF.code, KF)
```

#### 1278. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14970-L14971` → after: `L14970-L14971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14970-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14970-L14971) · [Before (L14970-L14971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14970-L14971)

```diff
-                 function Yp(ss, ds, xs) {
-                   return Math.round(ss + ds / 100 * xs)
+                 function iR(FF, cF, IF) {
+                   return Math.round(FF + cF / 100 * IF)
```

#### 1279. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14974-L14980` → after: `L14974-L14980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14974-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14974-L14980) · [Before (L14974-L14980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14974-L14980)

```diff
-                 function Xp(ss, ds) {
-                   return function(ss) {
-                     if (0 === ss.length) return null;
-                     const ds = [...ss].sort(((ss, ds) => ss - ds)),
-                       xs = Math.floor(ds.length / 2);
-                     return ds.length % 2 === 1 ? ds[xs] : (ds[xs - 1] + ds[xs]) / 2
-                   }(ss.filter((ss => ss !== ds && ss.group === ds.group && !ss.isBranch && ss.fromPlayers >= SO)).map((ss => ss.share)))
+                 function bR(FF, cF) {
+                   return function(FF) {
+                     if (0 === FF.length) return null;
+                     const cF = [...FF].sort(((FF, cF) => FF - cF)),
+                       IF = Math.floor(cF.length / 2);
+                     return cF.length % 2 === 1 ? cF[IF] : (cF[IF - 1] + cF[IF]) / 2
+                   }(FF.filter((FF => FF !== cF && FF.group === cF.group && !FF.isBranch && FF.fromPlayers >= Mt)).map((FF => FF.share)))
```

#### 1280. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14983-L14984` → after: `L14983-L14984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14983-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14983-L14984) · [Before (L14983-L14984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14983-L14984)

```diff
-                 function rp(ss) {
-                   return ss.toLocaleString("en-US", {
+                 function oR(FF) {
+                   return FF.toLocaleString("en-US", {
```

#### 1281. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14989-L14990` → after: `L14989-L14990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14989-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14989-L14990) · [Before (L14989-L14990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14989-L14990)

```diff
-                 function Ep(ss, ds) {
-                   return 1 === ss ? ds("last 1 minute or more") : `${ds("last")} ${ss} ${ds("minutes or more")}`
+                 function rR(FF, cF) {
+                   return 1 === FF ? cF("last 1 minute or more") : `${cF("last")} ${FF} ${cF("minutes or more")}`
```

#### 1282. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14993` → after: `L14993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14993) · [Before (L14993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14993)

```diff
-                 function qp(ss) {
+                 function GR(FF) {
```

#### 1283. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L14995-L14996` → after: `L14995-L14996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR14995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L14995-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L14995-L14996) · [Before (L14995-L14996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L14995-L14996)

```diff
-                     stat: ss.statKey,
-                     selection: ss.selection
+                     stat: FF.statKey,
+                     selection: FF.selection
```

#### 1284. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15000` → after: `L15000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15000) · [Before (L15000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15000)

```diff
-                 function Np(ss, ds) {
+                 function kR(FF, cF) {
```

#### 1285. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15002-L15007` → after: `L15002-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15002-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15002-L15007) · [Before (L15002-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15002-L15007)

```diff
-                     measure: xs,
-                     now: fs,
-                     wait: Bs
-                   } = ss, Gs = "players" === Bs.kind || 7 === Bs.days ? ds("in a week") : `${ds("in")} ${Bs.days} ${ds("days")}`;
-                   let Ys;
-                   switch (xs.kind) {
+                     measure: IF,
+                     now: KF,
+                     wait: sF
+                   } = FF, AF = "players" === sF.kind || 7 === sF.days ? cF("in a week") : `${cF("in")} ${sF.days} ${cF("days")}`;
+                   let uF;
+                   switch (IF.kind) {
```

#### 1286. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15009` → after: `L15009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15009) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15009)

```diff
-                       Ys = [`${ds("if more than")} ${fs} ${ds("in 100")} ${ds("sessions")} ${Ep(xs.minutes,ds)}`];
+                       uF = [`${cF("if more than")} ${KF} ${cF("in 100")} ${cF("sessions")} ${rR(IF.minutes,cF)}`];
```

#### 1287. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15012-L15016` → after: `L15012-L15016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15012-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15012-L15016) · [Before (L15012-L15016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15012-L15016)

```diff
-                       Ys = [`${ds("if more players at")} `, {
-                         code: xs.from
-                       }, ` ${ds("reach")} `, {
-                         code: xs.to
-                       }, xs.isOrLater ? ` ${ds("or a later one")}` : "", ` ${ds("than now")} (${fs} ${ds("in 100")})`];
+                       uF = [`${cF("if more players at")} `, {
+                         code: IF.from
+                       }, ` ${cF("reach")} `, {
+                         code: IF.to
+                       }, IF.isOrLater ? ` ${cF("or a later one")}` : "", ` ${cF("than now")} (${KF} ${cF("in 100")})`];
```

#### 1288. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15019` → after: `L15019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15019) · [Before (L15019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15019)

```diff
-                       Ys = [`${ds("if more players at")} ${xs.from} ${ds("reach")} ${xs.to} ${ds("than now")} (${fs} ${ds("in 100")})`];
+                       uF = [`${cF("if more players at")} ${IF.from} ${cF("reach")} ${IF.to} ${cF("than now")} (${KF} ${cF("in 100")})`];
```

#### 1289. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15022` → after: `L15022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15022) · [Before (L15022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15022)

```diff
-                       Ys = [ds("if most days have more plays than now")];
+                       uF = [cF("if most days have more plays than now")];
```

#### 1290. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15025` → after: `L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15025) · [Before (L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15025)

```diff
-                       Ys = [`${ds("if sessions last longer than now")} (${rp(fs)} ${ds("minutes")})`];
+                       uF = [`${cF("if sessions last longer than now")} (${oR(KF)} ${cF("minutes")})`];
```

#### 1291. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15028` → after: `L15028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15028) · [Before (L15028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15028)

```diff
-                       Ys = [ds("if players come back more often than now")]
+                       uF = [cF("if players come back more often than now")]
```

#### 1292. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15030` → after: `L15030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15030) · [Before (L15030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15030)

```diff
-                   return [`${ds("Check")} `, qp(ss), ` ${Gs}: `, ...Ys, `, ${ds("it helped")}.`]
+                   return [`${cF("Check")} `, GR(FF), ` ${AF}: `, ...uF, `, ${cF("it helped")}.`]
```

#### 1293. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15032` → after: `L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15032) · [Before (L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15032)

```diff
-                 const Kp = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, wp = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, Lp = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
+                 const QR = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i, YR = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i, zR = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengt … [truncated]
```

#### 1294. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15034-L15035` → after: `L15034-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15034-L15035) · [Before (L15034-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15034-L15035)

```diff
-                 function Vp(ss) {
-                   return Kp.test(ss) || wp.test(ss) && !Lp.test(ss)
+                 function BR(FF) {
+                   return QR.test(FF) || YR.test(FF) && !zR.test(FF)
```

#### 1295. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15038-L15049` → after: `L15038-L15049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15038-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15038-L15049) · [Before (L15038-L15049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15038-L15049)

```diff
-                 function Fp(ss) {
-                   let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-                   const xs = ss.steps.filter((ss => Vp(ss.text))),
-                     fs = new Set(ds ? xs.slice(1) : xs);
-                   if (0 === fs.size) return ss;
-                   const Bs = ss => !fs.has(ss),
-                     Gs = ss.blocks.flatMap((ss => {
-                       if ("list" !== ss.kind) return [ss];
-                       const ds = ss.items.filter(Bs);
-                       return 0 === ds.length ? [] : [{
-                         ...ss,
-                         items: ds
+                 function JR(FF) {
+                   let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+                   const IF = FF.steps.filter((FF => BR(FF.text))),
+                     KF = new Set(cF ? IF.slice(1) : IF);
+                   if (0 === KF.size) return FF;
+                   const sF = FF => !KF.has(FF),
+                     AF = FF.blocks.flatMap((FF => {
+                       if ("list" !== FF.kind) return [FF];
+                       const cF = FF.items.filter(sF);
+                       return 0 === cF.length ? [] : [{
+                         ...FF,
+                         items: cF
```

#### 1296. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15053-L15055` → after: `L15053-L15055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15053-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15053-L15055) · [Before (L15053-L15055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15053-L15055)

```diff
-                     ...ss,
-                     blocks: Gs,
-                     steps: ss.steps.filter(Bs)
+                     ...FF,
+                     blocks: AF,
+                     steps: FF.steps.filter(sF)
```

#### 1297. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15058` → after: `L15058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15058) · [Before (L15058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15058)

```diff
-                 const ip = TE, Op = 10, pp = 3, gp = 8, ep = /tutorial|onboarding/i, Rp = /event|flow|heatmap|order players/i, Sp = .15, bp = .1, Wp = 3, cp = .25, Hp = .1, vp = 2, Up = 3, Tp = .7, yp = 5;
+                 const SR = TG, VR = 10, tR = 3, RR = 8, pR = /tutorial|onboarding/i, fR = /event|flow|heatmap|order players/i, MR = .15, eR = .1, DR = 3, LR = .25, CR = .1, xR = 2, aR = 3, qR = .7, PR = 5;
```

#### 1298. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15060-L15061` → after: `L15060-L15061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15060-L15061) · [Before (L15060-L15061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15060-L15061)

```diff
-                 function Zp(ss, ds) {
-                   return "" === ds ? ss : /^-?\d+$/.test(ds) ? `${ss} ${ds}` : /\d/.test(ds) ? ds : `${ss}: ${ds}`
+                 function TR(FF, cF) {
+                   return "" === cF ? FF : /^-?\d+$/.test(cF) ? `${FF} ${cF}` : /\d/.test(cF) ? cF : `${FF}: ${cF}`
```

#### 1299. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15064-L15067` → after: `L15064-L15067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15064-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15064-L15067) · [Before (L15064-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15064-L15067)

```diff
-                 function Cp(ss) {
-                   const ds = jE(ss),
-                     xs = ds.lastIndexOf(": ");
-                   return -1 === xs ? ds : Zp(ds.slice(0, xs), ds.slice(xs + 2))
+                 function dR(FF) {
+                   const cF = cG(FF),
+                     IF = cF.lastIndexOf(": ");
+                   return -1 === IF ? cF : TR(cF.slice(0, IF), cF.slice(IF + 2))
```

#### 1300. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15070-L15079` → after: `L15070-L15079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15070-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15070-L15079) · [Before (L15070-L15079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15070-L15079)

```diff
-                 function Ap(ss, ds, xs) {
-                   var fs, Bs;
-                   const Gs = qw(ds.flow, ds.progressions, null, null, xs),
-                     Ys = null !== (fs = null === (Bs = ss.stats) || void 0 === Bs ? void 0 : Bs.rankingWindow.uniquePlayers) && void 0 !== fs ? fs : 0;
-                   if ("flowStep" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind)) {
-                     const ss = ds.flow,
-                       xs = Math.max(0, ...ss.steps.map((ss => ss.fromPlayers))),
-                       fs = ss.steps.filter((ss => {
-                         var ds, fs;
-                         return ss.isChain && ss.fromPlayers >= (null !== (ds = null === (fs = ss.start) || void 0 === fs ? void 0 : fs.players) && void 0 !== ds ? ds : xs) * bp
+                 function XR(FF, cF, IF) {
+                   var KF, sF;
+                   const AF = Qz(cF.flow, cF.progressions, null, null, IF),
+                     uF = null !== (KF = null === (sF = FF.stats) || void 0 === sF ? void 0 : sF.rankingWindow.uniquePlayers) && void 0 !== KF ? KF : 0;
+                   if ("flowStep" === (null === AF || void 0 === AF ? void 0 : AF.kind)) {
+                     const FF = cF.flow,
+                       IF = Math.max(0, ...FF.steps.map((FF => FF.fromPlayers))),
+                       KF = FF.steps.filter((FF => {
+                         var cF, KF;
+                         return FF.isChain && FF.fromPlayers >= (null !== (cF = null === (KF = FF.start) || void 0 === KF ? void 0 : KF.players) && void 0 !== cF ? cF : IF) * eR
```

#### 1301. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15081` → after: `L15081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15081) · [Before (L15081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15081)

```diff
-                       Bs = (ss, ds) => {
+                       sF = (FF, cF) => {
```

#### 1302. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15083-L15087` → after: `L15083-L15087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15083-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15083-L15087) · [Before (L15083-L15087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15083-L15087)

```diff
-                           from: Cp(ss.from),
-                           to: Cp(ss.to),
-                           isOrLater: ss.isOrLater,
-                           fromPlayers: ss.fromPlayers,
-                           lost: ss.lost,
+                           from: dR(FF.from),
+                           to: dR(FF.to),
+                           isOrLater: FF.isOrLater,
+                           fromPlayers: FF.fromPlayers,
+                           lost: FF.lost,
```

#### 1303. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15091-L15093` → after: `L15091-L15093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15091-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15091-L15093) · [Before (L15091-L15093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15091-L15093)

```diff
-                           share: ss.share,
-                           players: (xs = ss.fromPlayers, Ys > 0 ? Math.min(xs, Ys) : xs),
-                           later: ds
+                           share: FF.share,
+                           players: (IF = FF.fromPlayers, uF > 0 ? Math.min(IF, uF) : IF),
+                           later: cF
```

#### 1304. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15095` → after: `L15095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15095) · [Before (L15095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15095)

```diff
-                         var xs
+                         var IF
```

#### 1305. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15097-L15104` → after: `L15097-L15104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15097-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15097-L15104) · [Before (L15097-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15097-L15104)

```diff
-                       Xs = [Gs.step, Gs.mostLost, ss.lowestShare].filter((ss => null !== ss && fs.includes(ss)));
-                     return [...new Set(Xs)].map((ds => {
-                       const xs = function(ss, ds) {
-                           const xs = new Set([ds]),
-                             fs = [ds];
-                           for (; fs.length > 0;) {
-                             const ds = fs.shift();
-                             for (const Bs of ss) Bs.from !== ds || xs.has(Bs.to) || (xs.add(Bs.to), fs.push(Bs.to))
+                       iF = [AF.step, AF.mostLost, FF.lowestShare].filter((FF => null !== FF && KF.includes(FF)));
+                     return [...new Set(iF)].map((cF => {
+                       const IF = function(FF, cF) {
+                           const IF = new Set([cF]),
+                             KF = [cF];
+                           for (; KF.length > 0;) {
+                             const cF = KF.shift();
+                             for (const sF of FF) sF.from !== cF || IF.has(sF.to) || (IF.add(sF.to), KF.push(sF.to))
```

#### 1306. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15106-L15109` → after: `L15106-L15109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15106-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15106-L15109) · [Before (L15106-L15109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15106-L15109)

```diff
-                           return xs
-                         }(ss.steps, ds.to),
-                         Gs = fs.filter((ss => ss !== ds && xs.has(ss.from)));
-                       return Bs(ds, Gs.map((ss => Bs(ss, []))))
+                           return IF
+                         }(FF.steps, cF.to),
+                         AF = KF.filter((FF => FF !== cF && IF.has(FF.from)));
+                       return sF(cF, AF.map((FF => sF(FF, []))))
```

#### 1307. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15112` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15112) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15112)

```diff
-                   if ("progressStep" === (null === Gs || void 0 === Gs ? void 0 : Gs.kind)) {
+                   if ("progressStep" === (null === AF || void 0 === AF ? void 0 : AF.kind)) {
```

#### 1308. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15114-L15120` → after: `L15114-L15120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15114-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15114-L15120) · [Before (L15114-L15120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15114-L15120)

```diff
-                       progression: ss
-                     } = Gs, ds = ss.values[0].players, xs = ss.steps.filter((ss => ss.from.players >= ds * bp)), fs = (xs, fs) => ({
-                       from: Zp(ss.eventType, xs.from.value),
-                       to: Zp(ss.eventType, xs.to.value),
-                       isOrLater: xs.reached > xs.to.players,
-                       fromPlayers: xs.from.players,
-                       lost: xs.lost,
+                       progression: FF
+                     } = AF, cF = FF.values[0].players, IF = FF.steps.filter((FF => FF.from.players >= cF * eR)), KF = (IF, KF) => ({
+                       from: TR(FF.eventType, IF.from.value),
+                       to: TR(FF.eventType, IF.to.value),
+                       isOrLater: IF.reached > IF.to.players,
+                       fromPlayers: IF.from.players,
+                       lost: IF.lost,
```

#### 1309. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15124-L15125` → after: `L15124-L15125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15124-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15124-L15125) · [Before (L15124-L15125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15124-L15125)

```diff
-                         gameCategory: ss.gameCategory,
-                         eventType: ss.eventType,
+                         gameCategory: FF.gameCategory,
+                         eventType: FF.eventType,
```

#### 1310. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15128-L15132` → after: `L15128-L15132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15128-L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15128-L15132) · [Before (L15128-L15132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15128-L15132)

```diff
-                       share: xs.share,
-                       players: xs.from.players * Math.min(1, ds > 0 && Ys > 0 ? Ys / ds : 1),
-                       later: fs
-                     }), Bs = [Gs.step, Gs.mostLost, ss.lowestShare].filter((ss => null !== ss && xs.includes(ss)));
-                     return [...new Set(Bs)].map((ss => fs(ss, xs.slice(xs.indexOf(ss) + 1).map((ss => fs(ss, []))))))
+                       share: IF.share,
+                       players: IF.from.players * Math.min(1, cF > 0 && uF > 0 ? uF / cF : 1),
+                       later: KF
+                     }), sF = [AF.step, AF.mostLost, FF.lowestShare].filter((FF => null !== FF && IF.includes(FF)));
+                     return [...new Set(sF)].map((FF => KF(FF, IF.slice(IF.indexOf(FF) + 1).map((FF => KF(FF, []))))))
```

#### 1311. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15137-L15154` → after: `L15137-L15154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15137-L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15137-L15154) · [Before (L15137-L15154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15137-L15154)

```diff
-                 function zp(ss, ds) {
-                   const xs = jE(ss);
-                   return xs.startsWith(`${ds}: `) ? xs.slice(ds.length + 2) : null
-                 }
- 
-                 function ap(ss, ds) {
-                   var xs, fs;
-                   const Bs = function(ss) {
-                     var ds, xs, fs, Bs;
-                     const Gs = null !== (ds = null === (xs = ss.playerTotals) || void 0 === xs ? void 0 : xs.playerTotals) && void 0 !== ds ? ds : {},
-                       Ys = null !== (fs = null === (Bs = ss.flow) || void 0 === Bs ? void 0 : Bs.edges) && void 0 !== fs ? fs : [];
-                     let Xs = null;
-                     return xE(Gs, ((ds, xs, fs) => {
-                       var Bs;
-                       const Gs = null === (Bs = ss.worldCode) || void 0 === Bs ? void 0 : Bs.events.find((ss => ss.isLiteralType && ss.eventType === xs));
-                       if (!ep.test(xs) || void 0 === Gs || null !== Gs.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+                 function yR(FF, cF) {
+                   const IF = cG(FF);
+                   return IF.startsWith(`${cF}: `) ? IF.slice(cF.length + 2) : null
+                 }
+ 
+                 function lR(FF, cF) {
+                   var IF, KF;
+                   const sF = function(FF) {
+                     var cF, IF, KF, sF;
+                     const AF = null !== (cF = null === (IF = FF.playerTotals) || void 0 === IF ? void 0 : IF.playerTotals) && void 0 !== cF ? cF : {},
+                       uF = null !== (KF = null === (sF = FF.flow) || void 0 === sF ? void 0 : sF.edges) && void 0 !== KF ? KF : [];
+                     let iF = null;
+                     return KG(AF, ((cF, IF, KF) => {
+                       var sF;
+                       const AF = null === (sF = FF.worldCode) || void 0 === sF ? void 0 : sF.events.find((FF => FF.isLiteralType && FF.eventType === IF));
+                       if (!pR.test(IF) || void 0 === AF || null !== AF.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1312. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15156-L15157` → after: `L15156-L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15156-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15156-L15157) · [Before (L15156-L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15156-L15157)

```diff
-                             value: ds,
-                             players: xs
+                             value: cF,
+                             players: IF
```

#### 1313. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15159-L15160` → after: `L15159-L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15159-L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15159-L15160) · [Before (L15159-L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15159-L15160)

```diff
-                         })).sort(((ss, ds) => ds.players - ss.players)),
-                         Es = new Map(rs.map(((ss, ds) => {
+                         })).sort(((FF, cF) => cF.players - FF.players)),
+                         oF = new Map(bF.map(((FF, cF) => {
```

#### 1314. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15162-L15164` → after: `L15162-L15164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15162-L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15162-L15164) · [Before (L15162-L15164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15162-L15164)

```diff
-                             value: xs
-                           } = ss;
-                           return [xs, ds]
+                             value: IF
+                           } = FF;
+                           return [IF, cF]
```

#### 1315. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15166` → after: `L15166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15166) · [Before (L15166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15166)

```diff
-                         qs = rs.every((ss => {
+                         rF = bF.every((FF => {
```

#### 1316. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15168-L15170` → after: `L15168-L15170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15168-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15168-L15170) · [Before (L15168-L15170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15168-L15170)

```diff
-                             value: ds
-                           } = ss;
-                           return Gs.values.includes(ds)
+                             value: cF
+                           } = FF;
+                           return AF.values.includes(cF)
```

#### 1317. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15172` → after: `L15172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15172) · [Before (L15172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15172)

```diff
-                         Ns = rs.slice(1).every(((ss, ds) => {
+                         GF = bF.slice(1).every(((FF, cF) => {
```

#### 1318. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15174-L15176` → after: `L15174-L15176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15174-L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15174-L15176) · [Before (L15174-L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15174-L15176)

```diff
-                             players: xs
-                           } = ss;
-                           return xs < rs[ds].players
+                             players: IF
+                           } = FF;
+                           return IF < bF[cF].players
```

#### 1319. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15178-L15182` → after: `L15178-L15182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15178-L15182) · [Before (L15178-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15178-L15182)

```diff
-                         Ks = Ys.some((ss => {
-                           var ds, fs;
-                           const Bs = Es.get(null !== (ds = zp(ss.from, xs)) && void 0 !== ds ? ds : ""),
-                             Gs = Es.get(null !== (fs = zp(ss.to, xs)) && void 0 !== fs ? fs : "");
-                           return void 0 !== Bs && void 0 !== Gs && Bs > Gs
+                         kF = uF.some((FF => {
+                           var cF, KF;
+                           const sF = oF.get(null !== (cF = yR(FF.from, IF)) && void 0 !== cF ? cF : ""),
+                             AF = oF.get(null !== (KF = yR(FF.to, IF)) && void 0 !== KF ? KF : "");
+                           return void 0 !== sF && void 0 !== AF && sF > AF
```

#### 1320. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15184-L15188` → after: `L15184-L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15184-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15184-L15188) · [Before (L15184-L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15184-L15188)

```diff
-                         ws = null === Xs || rs[0].players > Xs.values[0].players;
-                       rs.length >= pp && qs && Ns && !Ks && ws && (Xs = {
-                         gameCategory: ds,
-                         eventType: xs,
-                         values: rs
+                         QF = null === iF || bF[0].players > iF.values[0].players;
+                       bF.length >= tR && rF && GF && !kF && QF && (iF = {
+                         gameCategory: cF,
+                         eventType: IF,
+                         values: bF
```

#### 1321. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15190-L15193` → after: `L15190-L15193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15190-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15190-L15193) · [Before (L15190-L15193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15190-L15193)

```diff
-                     })), Xs
-                   }(ss);
-                   if (null === Bs) return [];
-                   const Gs = null !== (xs = null === (fs = ss.stats) || void 0 === fs ? void 0 : fs.rankingWindow.uniquePlayers) && void 0 !== xs ? xs : 0,
+                     })), iF
+                   }(FF);
+                   if (null === sF) return [];
+                   const AF = null !== (IF = null === (KF = FF.stats) || void 0 === KF ? void 0 : KF.rankingWindow.uniquePlayers) && void 0 !== IF ? IF : 0,
```

#### 1322. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15195-L15201` → after: `L15195-L15201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15195-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15195-L15201) · [Before (L15195-L15201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15195-L15201)

```diff
-                       values: Ys,
-                       eventType: Xs
-                     } = Bs,
-                     rs = Ys[0].players,
-                     Es = {
-                       gameCategory: Bs.gameCategory,
-                       eventType: Xs,
+                       values: uF,
+                       eventType: iF
+                     } = sF,
+                     bF = uF[0].players,
+                     oF = {
+                       gameCategory: sF.gameCategory,
+                       eventType: iF,
```

#### 1323. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15204-L15209` → after: `L15204-L15209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15204-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15204-L15209) · [Before (L15204-L15209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15204-L15209)

```diff
-                     qs = Ys.slice(1).flatMap(((ss, xs) => {
-                       const fs = Ys[xs];
-                       return fs.players >= ds && fs.players >= rs * bp ? [{
-                         from: fs,
-                         to: ss,
-                         lost: fs.players - ss.players
+                     rF = uF.slice(1).flatMap(((FF, IF) => {
+                       const KF = uF[IF];
+                       return KF.players >= cF && KF.players >= bF * eR ? [{
+                         from: KF,
+                         to: FF,
+                         lost: KF.players - FF.players
```

#### 1324. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15212-L15214` → after: `L15212-L15214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15212-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15212-L15214) · [Before (L15212-L15214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15212-L15214)

```diff
-                     Ns = (ss, ds) => ({
-                       from: ss.from.value,
-                       to: ss.to.value,
+                     GF = (FF, cF) => ({
+                       from: FF.from.value,
+                       to: FF.to.value,
```

#### 1325. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15216-L15217` → after: `L15216-L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15216-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15216-L15217) · [Before (L15216-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15216-L15217)

```diff
-                       fromPlayers: ss.from.players,
-                       lost: ss.lost,
+                       fromPlayers: FF.from.players,
+                       lost: FF.lost,
```

#### 1326. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15220-L15224` → after: `L15220-L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15220-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15220-L15224) · [Before (L15220-L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15220-L15224)

```diff
-                       selection: Es,
-                       group: Xs,
-                       share: ss.to.players / ss.from.players,
-                       players: ss.from.players * Math.min(1, rs > 0 && Gs > 0 ? Gs / rs : 1),
-                       later: ds
+                       selection: oF,
+                       group: iF,
+                       share: FF.to.players / FF.from.players,
+                       players: FF.from.players * Math.min(1, bF > 0 && AF > 0 ? AF / bF : 1),
+                       later: cF
```

#### 1327. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15226-L15231` → after: `L15226-L15231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15226-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15226-L15231) · [Before (L15226-L15231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15226-L15231)

```diff
-                     Ks = [...qs].sort(((ss, ds) => ds.lost - ss.lost))[0],
-                     ws = [...qs].sort(((ss, ds) => ss.to.players / ss.from.players - ds.to.players / ds.from.players))[0];
-                   return [...new Set([Ks, ws])].flatMap((ss => {
-                     if (void 0 === ss) return [];
-                     const ds = qs.slice(qs.indexOf(ss) + 1).map((ss => Ns(ss, [])));
-                     return [Ns(ss, ds)]
+                     kF = [...rF].sort(((FF, cF) => cF.lost - FF.lost))[0],
+                     QF = [...rF].sort(((FF, cF) => FF.to.players / FF.from.players - cF.to.players / cF.from.players))[0];
+                   return [...new Set([kF, QF])].flatMap((FF => {
+                     if (void 0 === FF) return [];
+                     const cF = rF.slice(rF.indexOf(FF) + 1).map((FF => GF(FF, [])));
+                     return [GF(FF, cF)]
```

#### 1328. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15235` → after: `L15235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15235) · [Before (L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15235)

```diff
-                 function lp(ss, ds) {
+                 function HR(FF, cF) {
```

#### 1329. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15237-L15243` → after: `L15237-L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15237-L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15237-L15243) · [Before (L15237-L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15237-L15243)

```diff
-                     share: xs,
-                     players: fs,
-                     later: Bs,
-                     ...Gs
-                   } = ss, Ys = 1 - xs - Sp;
-                   return Ys > 0 && fs >= ds && Gs.fromPlayers >= ds ? {
-                     ...Gs,
+                     share: IF,
+                     players: KF,
+                     later: sF,
+                     ...AF
+                   } = FF, uF = 1 - IF - MR;
+                   return uF > 0 && KF >= cF && AF.fromPlayers >= cF ? {
+                     ...AF,
```

#### 1330. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15245` → after: `L15245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15245) · [Before (L15245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15245)

```diff
-                     score: Ys * fs
+                     score: uF * KF
```

#### 1331. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15249-L15254` → after: `L15249-L15254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15249-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15249-L15254) · [Before (L15249-L15254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15249-L15254)

```diff
-                 function op(ss, ds, xs, fs, Bs, Gs) {
-                   if (xs.length < pp || xs[0].players < fs) return null;
-                   const Ys = xs.slice(1).flatMap(((ss, ds) => {
-                     const Gs = xs[ds],
-                       Ys = Bs > 0 ? Math.min(Gs.players, Bs) : Gs.players;
-                     return Gs.players >= fs ? [(1 - Math.min(1, ss.players / Gs.players) - Sp) * Ys] : []
+                 function OR(FF, cF, IF, KF, sF, AF) {
+                   if (IF.length < tR || IF[0].players < KF) return null;
+                   const uF = IF.slice(1).flatMap(((FF, cF) => {
+                     const AF = IF[cF],
+                       uF = sF > 0 ? Math.min(AF.players, sF) : AF.players;
+                     return AF.players >= KF ? [(1 - Math.min(1, FF.players / AF.players) - MR) * uF] : []
```

#### 1332. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15258-L15275` → after: `L15258-L15275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15258-L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15258-L15275) · [Before (L15258-L15275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15258-L15275)

```diff
-                     eventType: ss,
-                     order: ds,
-                     values: xs.slice(0, gp),
-                     hasMore: xs.length > gp,
-                     selection: Gs,
-                     score: Math.max(0, ...Ys)
-                   }
-                 }
- 
-                 function mp(ss, ds, xs) {
-                   var fs, Bs, Gs, Ys;
-                   const Xs = null !== (fs = null === (Bs = ss.stats) || void 0 === Bs ? void 0 : Bs.rankingWindow.uniquePlayers) && void 0 !== fs ? fs : 0,
-                     rs = null !== (Gs = null === (Ys = ds.dropoff) || void 0 === Ys ? void 0 : Ys.mostAboveMedian) && void 0 !== Gs ? Gs : null;
-                   if (null === rs || Xs < xs) return null;
-                   const Es = sw(rs);
-                   if (null === Es.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+                     eventType: FF,
+                     order: cF,
+                     values: IF.slice(0, RR),
+                     hasMore: IF.length > RR,
+                     selection: AF,
+                     score: Math.max(0, ...uF)
+                   }
+                 }
+ 
+                 function UR(FF, cF, IF) {
+                   var KF, sF, AF, uF;
+                   const iF = null !== (KF = null === (sF = FF.stats) || void 0 === sF ? void 0 : sF.rankingWindow.uniquePlayers) && void 0 !== KF ? KF : 0,
+                     bF = null !== (AF = null === (uF = cF.dropoff) || void 0 === uF ? void 0 : uF.mostAboveMedian) && void 0 !== AF ? AF : null;
+                   if (null === bF || iF < IF) return null;
+                   const oF = cz(bF);
+                   if (null === oF.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1333. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15277-L15280` → after: `L15277-L15280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15277-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15277-L15280) · [Before (L15277-L15280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15277-L15280)

```diff
-                     minute: Es.minute,
-                     ended: Es.endedPercent,
-                     typicalEnded: Es.medianEndedPercent,
-                     score: qs / 100 * Xs
+                     minute: oF.minute,
+                     ended: oF.endedPercent,
+                     typicalEnded: oF.medianEndedPercent,
+                     score: rF / 100 * iF
```

#### 1334. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15284-L15285` → after: `L15284-L15285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15284-L15285) · [Before (L15284-L15285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15284-L15285)

```diff
-                 function Ip(ss, ds) {
-                   const xs = 1 === ss.events.filter((ss => ss.eventType === ds.eventType)).length;
+                 function hR(FF, cF) {
+                   const IF = 1 === FF.events.filter((FF => FF.eventType === cF.eventType)).length;
```

#### 1335. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15287-L15289` → after: `L15287-L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15287-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15287-L15289) · [Before (L15287-L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15287-L15289)

```diff
-                     gameCategory: ss.gameCategoryId,
-                     eventType: ds.eventType,
-                     eventValue: xs ? null : ds.eventValue
+                     gameCategory: FF.gameCategoryId,
+                     eventType: cF.eventType,
+                     eventValue: IF ? null : cF.eventValue
```

#### 1336. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15293-L15297` → after: `L15293-L15297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15293-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15293-L15297) · [Before (L15293-L15297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15293-L15297)

```diff
-                 function Qp(ss, ds) {
-                   var xs, fs;
-                   const Bs = null !== (xs = null === (fs = ss.stats) || void 0 === fs ? void 0 : fs.rankingWindow.uniquePlayers) && void 0 !== xs ? xs : 0,
-                     Gs = [...ss.heatmaps].sort(((ss, ds) => ds.players.totalCount - ss.players.totalCount))[0];
-                   if (void 0 === Gs || Bs < ds) return null;
+                 function mR(FF, cF) {
+                   var IF, KF;
+                   const sF = null !== (IF = null === (KF = FF.stats) || void 0 === KF ? void 0 : KF.rankingWindow.uniquePlayers) && void 0 !== IF ? IF : 0,
+                     AF = [...FF.heatmaps].sort(((FF, cF) => cF.players.totalCount - FF.players.totalCount))[0];
+                   if (void 0 === AF || sF < cF) return null;
```

#### 1337. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15299-L15306` → after: `L15299-L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15299-L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15299-L15306) · [Before (L15299-L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15299-L15306)

```diff
-                     areas: Ys,
-                     total: Xs
-                   } = OL(Gs.players), rs = Ys[0];
-                   if (void 0 === rs || Xs <= 0 || rs.count / Xs < cp) return null;
-                   const Es = ss => ({
-                       x: ss.x,
-                       z: ss.z,
-                       y: ss.busiestY
+                     areas: uF,
+                     total: iF
+                   } = tB(AF.players), bF = uF[0];
+                   if (void 0 === bF || iF <= 0 || bF.count / iF < LR) return null;
+                   const oF = FF => ({
+                       x: FF.x,
+                       z: FF.z,
+                       y: FF.busiestY
```

#### 1338. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15308` → after: `L15308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15308) · [Before (L15308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15308)

```diff
-                     qs = rs.count / Xs;
+                     rF = bF.count / iF;
```

#### 1339. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15311-L15316` → after: `L15311-L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15311-L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15311-L15316) · [Before (L15311-L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15311-L15316)

```diff
-                     category: Gs.gameCategoryId,
-                     square: Es(rs),
-                     share: qs,
-                     next: Ys.slice(1, 1 + vp).filter((ss => ss.count / Xs >= Hp)).map((ss => ({
-                       square: Es(ss),
-                       share: ss.count / Xs
+                     category: AF.gameCategoryId,
+                     square: oF(bF),
+                     share: rF,
+                     next: uF.slice(1, 1 + xR).filter((FF => FF.count / iF >= CR)).map((FF => ({
+                       square: oF(FF),
+                       share: FF.count / iF
```

#### 1340. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15319)

```diff
-                       gameCategory: Gs.gameCategoryId,
+                       gameCategory: AF.gameCategoryId,
```

#### 1341. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15323-L15338` → after: `L15323-L15338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15323-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15323-L15338) · [Before (L15323-L15338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15323-L15338)

```diff
-                     score: (qs - cp) * Bs
-                   }
-                 }
-                 const kp = /^(?:checkpoint|wave|island|zone|level)s?$/, Pp = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-                 function np(ss, ds) {
-                   var xs, fs, Bs, Gs;
-                   if (! function(ss) {
-                       var ds, xs, fs, Bs;
-                       const Gs = ss.worldCode;
-                       return [...(null !== (ds = null === Gs || void 0 === Gs ? void 0 : Gs.functions) && void 0 !== ds ? ds : []).map((ss => ss.name)), ...(null !== (xs = null === Gs || void 0 === Gs ? void 0 : Gs.constants) && void 0 !== xs ? xs : []).map((ss => ss.name)), ...( … [truncated]
-                     }(ss)) return null;
-                   const Ys = ss.heatmaps.some((ss => ss.players.totalCount > 0 || ss.events.some((ss => ss.heatmap.totalCount > 0)))),
-                     Xs = ss.missing.some((ss => Rp.test(ss)));
-                   if ((null !== (xs = null === (fs = ss.flow) || void 0 === fs ? void 0 : fs.edges.length) && void 0 !== xs ? xs : 0) > 0 || ds.progressions.length > 0 || Ys || Xs) return null;
-                   const rs = Object.values(null !== (Bs = null === (Gs = ss.playerTotals) || void 0 === Gs ? void 0 : Gs.playerTotals) && void 0 !== Bs ? Bs : {}).flatMap((ss => Object.keys(ss)));
+                     score: (rF - LR) * sF
+                   }
+                 }
+                 const nR = /^(?:checkpoint|wave|island|zone|level)s?$/, ZR = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+                 function jR(FF, cF) {
+                   var IF, KF, sF, AF;
+                   if (! function(FF) {
+                       var cF, IF, KF, sF;
+                       const AF = FF.worldCode;
+                       return [...(null !== (cF = null === AF || void 0 === AF ? void 0 : AF.functions) && void 0 !== cF ? cF : []).map((FF => FF.name)), ...(null !== (IF = null === AF || void 0 === AF ? void 0 : AF.constants) && void 0 !== IF ? IF : []).map((FF => FF.name)), ...( … [truncated]
+                     }(FF)) return null;
+                   const uF = FF.heatmaps.some((FF => FF.players.totalCount > 0 || FF.events.some((FF => FF.heatmap.totalCount > 0)))),
+                     iF = FF.missing.some((FF => fR.test(FF)));
+                   if ((null !== (IF = null === (KF = FF.flow) || void 0 === KF ? void 0 : KF.edges.length) && void 0 !== IF ? IF : 0) > 0 || cF.progressions.length > 0 || uF || iF) return null;
+                   const bF = Object.values(null !== (sF = null === (AF = FF.playerTotals) || void 0 === AF ? void 0 : AF.playerTotals) && void 0 !== sF ? sF : {}).flatMap((FF => Object.keys(FF)));
```

#### 1342. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15341` → after: `L15341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15341) · [Before (L15341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15341)

```diff
-                     line: TK(ss.worldCode, rs),
+                     line: dY(FF.worldCode, bF),
```

#### 1343. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15346-L15359` → after: `L15346-L15359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15346-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15346-L15359) · [Before (L15346-L15359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15346-L15359)

```diff
-                 function Mp(ss) {
-                   var ds, xs, fs, Bs;
-                   const Gs = XL(ss),
-                     Ys = null !== (ds = null === (xs = ss.stats) || void 0 === xs ? void 0 : xs.rankingWindow.uniquePlayers) && void 0 !== ds ? ds : 0,
-                     Xs = Ys >= Op && Ys < ip,
-                     rs = Xs ? Op : ip,
-                     Es = function(ss, ds) {
-                       return ss.flatMap((ss => {
-                         const xs = lp(ss, ds);
-                         if (null === xs) return [];
-                         const fs = ss.later.map((ss => lp(ss, ds))).filter((ss => null !== ss && ss.lost >= xs.lost * Tp)).sort(((ss, ds) => ds.lost - ss.lost))[0];
-                         return [void 0 === fs ? xs : {
-                           ...xs,
-                           next: fs
+                 function NR(FF) {
+                   var cF, IF, KF, sF;
+                   const AF = oB(FF),
+                     uF = null !== (cF = null === (IF = FF.stats) || void 0 === IF ? void 0 : IF.rankingWindow.uniquePlayers) && void 0 !== cF ? cF : 0,
+                     iF = uF >= VR && uF < SR,
+                     bF = iF ? VR : SR,
+                     oF = function(FF, cF) {
+                       return FF.flatMap((FF => {
+                         const IF = HR(FF, cF);
+                         if (null === IF) return [];
+                         const KF = FF.later.map((FF => HR(FF, cF))).filter((FF => null !== FF && FF.lost >= IF.lost * qR)).sort(((FF, cF) => cF.lost - FF.lost))[0];
+                         return [void 0 === KF ? IF : {
+                           ...IF,
+                           next: KF
```

#### 1344. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15361-L15366` → after: `L15361-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15361-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15361-L15366) · [Before (L15361-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15361-L15366)

```diff
-                       })).sort(((ss, ds) => ds.score - ss.score)).slice(0, Up)
-                     }([...Ap(ss, Gs, rs), ...ap(ss, rs)], rs),
-                     qs = null !== (fs = Xs ? function(ss, ds, xs) {
-                       var fs, Bs;
-                       const Gs = DK(null !== (fs = null === (Bs = ss.playerTotals) || void 0 === Bs ? void 0 : Bs.playerTotals) && void 0 !== fs ? fs : {}, ds)[0];
-                       if (void 0 === Gs) return null;
+                       })).sort(((FF, cF) => cF.score - FF.score)).slice(0, aR)
+                     }([...XR(FF, AF, bF), ...lR(FF, bF)], bF),
+                     rF = null !== (KF = iF ? function(FF, cF, IF) {
+                       var KF, sF;
+                       const AF = Fz(null !== (KF = null === (sF = FF.playerTotals) || void 0 === sF ? void 0 : sF.playerTotals) && void 0 !== KF ? KF : {}, cF)[0];
+                       if (void 0 === AF) return null;
```

#### 1345. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15368-L15369` → after: `L15368-L15369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15368-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15368-L15369) · [Before (L15368-L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15368-L15369)

```diff
-                         eventType: Ys
-                       } = Gs, Xs = Gs.values.map((ss => {
+                         eventType: uF
+                       } = AF, iF = AF.values.map((FF => {
```

#### 1346. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15371-L15373` → after: `L15371-L15373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15371-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15371-L15373) · [Before (L15371-L15373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15371-L15373)

```diff
-                           value: ds,
-                           players: xs
-                         } = ss;
+                           value: cF,
+                           players: IF
+                         } = FF;
```

#### 1347. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15375-L15376` → after: `L15375-L15376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15375-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15375-L15376) · [Before (L15375-L15376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15375-L15376)

```diff
-                           name: Zp(Ys, ds),
-                           players: xs
+                           name: TR(uF, cF),
+                           players: IF
```

#### 1348. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15378-L15380` → after: `L15378-L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15378-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15378-L15380) · [Before (L15378-L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15378-L15380)

```diff
-                       })), rs = {
-                         gameCategory: Gs.gameCategory,
-                         eventType: Ys,
+                       })), bF = {
+                         gameCategory: AF.gameCategory,
+                         eventType: uF,
```

#### 1349. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15382-L15384` → after: `L15382-L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15382-L15384) · [Before (L15382-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15382-L15384)

```diff
-                       }, Es = op(Ys, "number", Xs, ds, xs, rs), qs = Gs.steps.filter((ss => ss.from.players >= yp && 1 - ss.share > Sp)).sort(((ss, ds) => ss.share - ds.share || ds.lost - ss.lost))[0];
-                       return "ladder" !== (null === Es || void 0 === Es ? void 0 : Es.kind) || void 0 === qs ? Es : {
-                         ...Es,
+                       }, oF = OR(uF, "number", iF, cF, IF, bF), rF = AF.steps.filter((FF => FF.from.players >= PR && 1 - FF.share > MR)).sort(((FF, cF) => FF.share - cF.share || cF.lost - FF.lost))[0];
+                       return "ladder" !== (null === oF || void 0 === oF ? void 0 : oF.kind) || void 0 === rF ? oF : {
+                         ...oF,
```

#### 1350. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15386-L15390` → after: `L15386-L15390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15386-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15386-L15390) · [Before (L15386-L15390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15386-L15390)

```diff
-                           from: Zp(Ys, qs.from.value),
-                           to: Zp(Ys, qs.to.value),
-                           fromPlayers: qs.from.players,
-                           reached: qs.reached,
-                           isOrLater: qs.reached > qs.to.players
+                           from: TR(uF, rF.from.value),
+                           to: TR(uF, rF.to.value),
+                           fromPlayers: rF.from.players,
+                           reached: rF.reached,
+                           isOrLater: rF.reached > rF.to.players
```

#### 1351. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15393-L15399` → after: `L15393-L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15393-L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15393-L15399) · [Before (L15393-L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15393-L15399)

```diff
-                     }(ss, rs, Ys) : null) && void 0 !== fs ? fs : 0 === Es.length ? function(ss, ds, xs) {
-                       var fs, Bs;
-                       let Gs = null;
-                       return xE(null !== (fs = null === (Bs = ss.playerTotals) || void 0 === Bs ? void 0 : Bs.playerTotals) && void 0 !== fs ? fs : {}, ((ss, fs, Bs) => {
-                         if (!ep.test(fs)) return;
-                         const Ys = op(fs, "players", Object.entries(Bs).map((ss => {
-                           let [ds, xs] = ss;
+                     }(FF, bF, uF) : null) && void 0 !== KF ? KF : 0 === oF.length ? function(FF, cF, IF) {
+                       var KF, sF;
+                       let AF = null;
+                       return KG(null !== (KF = null === (sF = FF.playerTotals) || void 0 === sF ? void 0 : sF.playerTotals) && void 0 !== KF ? KF : {}, ((FF, KF, sF) => {
+                         if (!pR.test(KF)) return;
+                         const uF = OR(KF, "players", Object.entries(sF).map((FF => {
+                           let [cF, IF] = FF;
```

#### 1352. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15401-L15402` → after: `L15401-L15402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15401-L15402) · [Before (L15401-L15402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15401-L15402)

```diff
-                             name: ds,
-                             players: xs
+                             name: cF,
+                             players: IF
```

#### 1353. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15404-L15406` → after: `L15404-L15406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15404-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15404-L15406) · [Before (L15404-L15406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15404-L15406)

```diff
-                         })).sort(((ss, ds) => ds.players - ss.players)), ds, xs, {
-                           gameCategory: ss,
-                           eventType: fs,
+                         })).sort(((FF, cF) => cF.players - FF.players)), cF, IF, {
+                           gameCategory: FF,
+                           eventType: KF,
```

#### 1354. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15409-L15421` → after: `L15409-L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15409-L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15409-L15421) · [Before (L15409-L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15409-L15421)

```diff
-                         "ladder" === (null === Ys || void 0 === Ys ? void 0 : Ys.kind) && (null === Gs || Ys.values[0].players > Gs.values[0].players) && (Gs = Ys)
-                       })), Gs
-                     }(ss, rs, Ys) : null,
-                     Ns = null === qs ? Es : [qs],
-                     Ks = mp(ss, Gs, rs),
-                     ws = null !== (Bs = function(ss, ds) {
-                       var xs, fs;
-                       const Bs = null !== (xs = null === (fs = ss.stats) || void 0 === fs ? void 0 : fs.rankingWindow.uniquePlayers) && void 0 !== xs ? xs : 0;
-                       if (Bs < ds) return null;
-                       let Gs = null;
-                       for (const Ys of ss.heatmaps)
-                         for (const xs of Ys.events) {
-                           if (!LN(xs.eventType) || null !== Ir(xs.eventType, xs.eventValue, ss.worldCode)) continue;
+                         "ladder" === (null === uF || void 0 === uF ? void 0 : uF.kind) && (null === AF || uF.values[0].players > AF.values[0].players) && (AF = uF)
+                       })), AF
+                     }(FF, bF, uF) : null,
+                     GF = null === rF ? oF : [rF],
+                     kF = UR(FF, AF, bF),
+                     QF = null !== (sF = function(FF, cF) {
+                       var IF, KF;
+                       const sF = null !== (IF = null === (KF = FF.stats) || void 0 === KF ? void 0 : KF.rankingWindow.uniquePlayers) && void 0 !== IF ? IF : 0;
+                       if (sF < cF) return null;
+                       let AF = null;
+                       for (const uF of FF.heatmaps)
+                         for (const IF of uF.events) {
+                           if (!JQ(IF.eventType) || null !== nr(IF.eventType, IF.eventValue, FF.worldCode)) continue;
```

#### 1355. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15423-L15426` → after: `L15423-L15426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15423-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15423-L15426) · [Before (L15423-L15426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15423-L15426)

```diff
-                             areas: fs,
-                             total: Bs
-                           } = OL(xs.heatmap), Xs = fs[0];
-                           void 0 === Xs || Bs < ds || Xs.count / Bs < cp || null !== Gs && Xs.count <= Gs.count || (Gs = {
+                             areas: KF,
+                             total: sF
+                           } = tB(IF.heatmap), iF = KF[0];
+                           void 0 === iF || sF < cF || iF.count / sF < LR || null !== AF && iF.count <= AF.count || (AF = {
```

#### 1356. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15428)

```diff
-                             category: Ys.gameCategoryId,
+                             category: uF.gameCategoryId,
```

#### 1357. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15430-L15432` → after: `L15430-L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15430-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15430-L15432) · [Before (L15430-L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15430-L15432)

```diff
-                               x: Xs.x,
-                               z: Xs.z,
-                               y: Xs.busiestY
+                               x: iF.x,
+                               z: iF.z,
+                               y: iF.busiestY
```

#### 1358. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15434-L15437` → after: `L15434-L15437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15434-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15434-L15437) · [Before (L15434-L15437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15434-L15437)

```diff
-                             count: Xs.count,
-                             total: Bs,
-                             death: "" === xs.eventValue ? null : `${xs.eventType}: ${xs.eventValue}`,
-                             selection: Ip(Ys, xs)
+                             count: iF.count,
+                             total: sF,
+                             death: "" === IF.eventValue ? null : `${IF.eventType}: ${IF.eventValue}`,
+                             selection: hR(uF, IF)
```

#### 1359. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15440-L15442` → after: `L15440-L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15440-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15440-L15442) · [Before (L15440-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15440-L15442)

```diff
-                       return null === Gs ? null : {
-                         ...Gs,
-                         score: (Gs.count / Gs.total - cp) * Bs
+                       return null === AF ? null : {
+                         ...AF,
+                         score: (AF.count / AF.total - LR) * sF
```

#### 1360. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15444-L15455` → after: `L15444-L15455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15444-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15444-L15455) · [Before (L15444-L15455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15444-L15455)

```diff
-                     }(ss, rs)) && void 0 !== Bs ? Bs : Qp(ss, rs),
-                     Ls = null !== Ks && (0 === Ns.length || Ks.score > Ns[0].score) ? [Ks, ...Ns] : Ns,
-                     Vs = (null === ws ? Ls : [...Ls, ws]).map((ss => Xs ? {
-                       ...ss,
-                       fewPlayers: Ys
-                     } : ss)),
-                     Fs = np(ss, Gs);
-                   return null === Fs ? Vs : [...Vs, Fs]
-                 }
- 
-                 function tp(ss) {
-                   return ` ${ss.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const hp=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Dp(ss,ds){const xs=tp(ds);switch(ss.kind){case"step":{const ds=function(ss){var ds,xs;return nu … [truncated]
+                     }(FF, bF)) && void 0 !== sF ? sF : mR(FF, bF),
+                     YF = null !== kF && (0 === GF.length || kF.score > GF[0].score) ? [kF, ...GF] : GF,
+                     zF = (null === QF ? YF : [...YF, QF]).map((FF => iF ? {
+                       ...FF,
+                       fewPlayers: uF
+                     } : FF)),
+                     BF = jR(FF, AF);
+                   return null === BF ? zF : [...zF, BF]
+                 }
+ 
+                 function wR(FF) {
+                   return ` ${FF.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const ER=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function gR(FF,cF){const IF=wR(cF);switch(FF.kind){case"step":{const cF=function(FF){var cF,IF;return nu … [truncated]
```

#### 1361. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15457) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15457)

```diff
-                     ds[1]
+                     cF[1]
```

#### 1362. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15460)

```diff
-                     ds[2]
+                     cF[2]
```

#### 1363. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15462` → after: `L15462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15462) · [Before (L15462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15462)

```diff
-                   `]}(ss).some((ss=>function(ss,ds){const xs=tp(ds).trim();return""!==xs&&ss.includes(`
+                   `]}(FF).some((FF=>function(FF,cF){const IF=wR(cF).trim();return""!==IF&&FF.includes(`
```

#### 1364. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15464` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15464) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15464)

```diff
-                     xs
+                     IF
```

#### 1365. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15466` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15466) · [Before (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15466)

```diff
-                   `)}(xs,ss)));return fs(ss.to)||fs(ss.from)&&null!==ds&&xs.includes(`
+                   `)}(IF,FF)));return KF(FF.to)||KF(FF.from)&&null!==cF&&IF.includes(`
```

#### 1366. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15468` → after: `L15468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15468) · [Before (L15468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15468)

```diff
-                     ds
+                     cF
```

#### 1367. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15470` → after: `L15470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15470) · [Before (L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15470)

```diff
-                   `)}case"deaths":case"place":{const{square:xs}=ss;return function(ss){return[...ss.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ss=>({x:Number(ss[1]),z:Number(ss[2])})))}(ds).some((ss=>function(ss,ds){return ss.x>=ds.x&&ss.x<ds.x+LL& … [truncated]
+                   `)}case"deaths":case"place":{const{square:IF}=FF;return function(FF){return[...FF.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((FF=>({x:Number(FF[1]),z:Number(FF[2])})))}(cF).some((FF=>function(FF,cF){return FF.x>=cF.x&&FF.x<cF.x+BB& … [truncated]
```

#### 1368. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15472) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15472)

```diff
-                     fs
+                     KF
```

#### 1369. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15476)

```diff
-                     fs
+                     KF
```

#### 1370. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15480` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15480) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15480)

```diff
-                     fs
+                     KF
```

#### 1371. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15484` → after: `L15484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15484) · [Before (L15484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15484)

```diff
-                     fs
+                     KF
```

#### 1372. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15488` → after: `L15488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15488) · [Before (L15488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15488)

```diff
-                     ss
+                     FF
```

#### 1373. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15490` → after: `L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15490) · [Before (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15490)

```diff
-                   `)))}}}function su(ss,ds,xs){if("young"===xs){var fs;const xs=[ss.reduce(((ss,ds)=>"unseen"!==ds.kind&&(null===ss||ds.score>ss.score)?ds:ss),null),null!==(fs=ss.find((ss=>"unseen"===ss.kind)))&&void 0!==fs?fs:null].find((ss=>null!==ss&&!Dp(ss,ds)));return void 0 … [truncated]
+                   `)))}}}function WR(FF,cF,IF){if("young"===IF){var KF;const IF=[FF.reduce(((FF,cF)=>"unseen"!==cF.kind&&(null===FF||cF.score>FF.score)?cF:FF),null),null!==(KF=FF.find((FF=>"unseen"===FF.kind)))&&void 0!==KF?KF:null].find((FF=>null!==FF&&!gR(FF,cF)));return void 0 … [truncated]
```

#### 1374. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15492` → after: `L15492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15492) · [Before (L15492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15492)

```diff
-                     ss
+                     FF
```

#### 1375. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15495` → after: `L15495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15495) · [Before (L15495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15495)

```diff
-                     fs[2]
+                     KF[2]
```

#### 1376. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15499)

```diff
-                     ss
+                     FF
```

#### 1377. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15502)

```diff
-                     ds
+                     cF
```

#### 1378. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15506` → after: `L15506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15506) · [Before (L15506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15506)

```diff
-                     ss.x
+                     FF.x
```

#### 1379. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15509` → after: `L15509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15509) · [Before (L15509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15509)

```diff
-                     ss.x + xs
+                     FF.x + IF
```

#### 1380. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15511` → after: `L15511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15511) · [Before (L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15511)

```diff
-                     ss.z
+                     FF.z
```

#### 1381. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15514` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15514) · [Before (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15514)

```diff
-                     ss.z + xs
+                     FF.z + IF
```

#### 1382. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15517)

```diff
-                     ds ? ` (height y ${ss.y})` : ""
+                     cF ? ` (height y ${FF.y})` : ""
```

#### 1383. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15521` → after: `L15521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15521) · [Before (L15521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15521)

```diff
-                     ss.x + ds
+                     FF.x + cF
```

#### 1384. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15523` → after: `L15523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15523) · [Before (L15523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15523)

```diff
-                     ss.z + ds
+                     FF.z + cF
```

#### 1385. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15527)

```diff
-                     ds("deaths")
+                     cF("deaths")
```

#### 1386. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15529` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15529) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15529)

```diff
-                   `];const xs=ss.indexOf(": "),fs=-1===xs?null:function(ss){const ds=ss.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ss=>""!==ss));return ds.length>0&&ds.length<=3&&ds.every((ss=>/^[A-Za-z]+$/.test(ss)&&!/^[a-z]{3,}ed$/i.test(ss)&&!Ju.test(ss.toLowe … [truncated]
+                   `];const IF=FF.indexOf(": "),KF=-1===IF?null:function(FF){const cF=FF.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((FF=>""!==FF));return cF.length>0&&cF.length<=3&&cF.every((FF=>/^[A-Za-z]+$/.test(FF)&&!/^[a-z]{3,}ed$/i.test(FF)&&!Kp.test(FF.toLowe … [truncated]
```

#### 1387. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15531` → after: `L15531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15531) · [Before (L15531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15531)

```diff
-                     ds("deaths logged as")
+                     cF("deaths logged as")
```

#### 1388. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15535` → after: `L15535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15535) · [Before (L15535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15535)

```diff
-                     fs
+                     KF
```

#### 1389. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15538` → after: `L15538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15538) · [Before (L15538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15538)

```diff
-                     ds("deaths")
+                     cF("deaths")
```

#### 1390. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15542` → after: `L15542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15542) · [Before (L15542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15542)

```diff
-                     ss.to
+                     FF.to
```

#### 1391. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15545) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15545)

```diff
-                     xs("or later")
+                     IF("or later")
```

#### 1392. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15549` → after: `L15549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15549) · [Before (L15549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15549)

```diff
-                     xB(ss.group)
+                     vA(FF.group)
```

#### 1393. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15551` → after: `L15551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15551) · [Before (L15551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15551)

```diff
-                     ss.from
+                     FF.from
```

#### 1394. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15554` → after: `L15554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15554) · [Before (L15554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15554)

```diff
-                     ss.to
+                     FF.to
```

#### 1395. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15558` → after: `L15558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15558) · [Before (L15558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15558)

```diff
-                     fB(ss.lost)
+                     Fu(FF.lost)
```

#### 1396. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15561)

```diff
-                     xs("of the")
+                     IF("of the")
```

#### 1397. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15564)

```diff
-                     fB(ss.fromPlayers)
+                     Fu(FF.fromPlayers)
```

#### 1398. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15567)

```diff
-                     xs("players who reached")
+                     IF("players who reached")
```

#### 1399. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15570) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15570)

```diff
-                     ss.from
+                     FF.from
```

#### 1400. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15573` → after: `L15573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15573) · [Before (L15573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15573)

```diff
-                     xs("didn't reach")
+                     IF("didn't reach")
```

#### 1401. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15576` → after: `L15576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15576) · [Before (L15576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15576)

```diff
-                     Bs
+                     sF
```

#### 1402. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15578` → after: `L15578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15578) · [Before (L15578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15578)

```diff
-                     rs
+                     bF
```

#### 1403. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15581` → after: `L15581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15581) · [Before (L15581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15581)

```diff
-                     Gs
+                     AF
```

#### 1404. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15584` → after: `L15584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15584) · [Before (L15584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15584)

```diff
-                     xs("in 100 players who get to")
+                     IF("in 100 players who get to")
```

#### 1405. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15587` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15587) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15587)

```diff
-                     ss.from
+                     FF.from
```

#### 1406. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15590` → after: `L15590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15590) · [Before (L15590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15590)

```diff
-                     xs("don't get to")
+                     IF("don't get to")
```

#### 1407. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15593` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15593) · [Before (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15593)

```diff
-                     Bs
+                     sF
```

#### 1408. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15597` → after: `L15597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15597) · [Before (L15597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15597)

```diff
-                     Gs
+                     AF
```

#### 1409. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15600` → after: `L15600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15600) · [Before (L15600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15600)

```diff
-                     xs("of every 100 players who reach")
+                     IF("of every 100 players who reach")
```

#### 1410. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15603` → after: `L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15603) · [Before (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15603)

```diff
-                     ss.from
+                     FF.from
```

#### 1411. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15605` → after: `L15605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15605) · [Before (L15605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15605)

```diff
-                     fB(ss.fromPlayers)
+                     Fu(FF.fromPlayers)
```

#### 1412. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15607` → after: `L15607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15607) · [Before (L15607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15607)

```diff
-                     xs("don't reach")
+                     IF("don't reach")
```

#### 1413. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15610` → after: `L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15610) · [Before (L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15610)

```diff
-                     Bs
+                     sF
```

#### 1414. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15612) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15612)

```diff
-                     fB(ss.fromPlayers - ss.lost)
+                     Fu(FF.fromPlayers - FF.lost)
```

#### 1415. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15614` → after: `L15614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15614) · [Before (L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15614)

```diff
-                     rs
+                     bF
```

#### 1416. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15618` → after: `L15618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15618) · [Before (L15618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15618)

```diff
-                     Gs
+                     AF
```

#### 1417. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15621` → after: `L15621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15621) · [Before (L15621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15621)

```diff
-                     xs("of every 100 players who reach")
+                     IF("of every 100 players who reach")
```

#### 1418. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15624` → after: `L15624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15624) · [Before (L15624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15624)

```diff
-                     ss.from
+                     FF.from
```

#### 1419. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15627` → after: `L15627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15627) · [Before (L15627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15627)

```diff
-                     xs("don't reach")
+                     IF("don't reach")
```

#### 1420. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15630)

```diff
-                     Bs
+                     sF
```

#### 1421. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15632` → after: `L15632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15632) · [Before (L15632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15632)

```diff
-                       fB(ss.lost)
+                       Fu(FF.lost)
```

#### 1422. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15635` → after: `L15635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15635) · [Before (L15635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15635)

```diff
-                       xs("of")
+                       IF("of")
```

#### 1423. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15638` → after: `L15638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15638) · [Before (L15638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15638)

```diff
-                       fB(ss.fromPlayers)
+                       Fu(FF.fromPlayers)
```

#### 1424. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15640` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15640) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15640)

```diff
-                       rs
+                       bF
```

#### 1425. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15643)

```diff
-                     xs("in")
+                     IF("in")
```

#### 1426. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15646` → after: `L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15646) · [Before (L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15646)

```diff
-                     ss.category
+                     FF.category
```

#### 1427. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15650` → after: `L15650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15650) · [Before (L15650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15650)

```diff
-                     fB(ss.count)
+                     Fu(FF.count)
```

#### 1428. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15653` → after: `L15653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15653) · [Before (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15653)

```diff
-                     xs("of")
+                     IF("of")
```

#### 1429. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15656` → after: `L15656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15656) · [Before (L15656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15656)

```diff
-                     fB(ss.total)
+                     Fu(FF.total)
```

#### 1430. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15658` → after: `L15658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15658) · [Before (L15658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15658)

```diff
-                   `:null,Ys=ju(ss.count,ss.total),Xs=Bu(ss.death,xs);return ds?{label:2*ss.count>ss.total?xs("Most deaths"):xs("Many deaths"),parts:[null!==Gs&&void 0!==Gs?Gs:`
+                   `:null,uF=vR(FF.count,FF.total),iF=sp(FF.death,IF);return cF?{label:2*FF.count>FF.total?IF("Most deaths"):IF("Many deaths"),parts:[null!==AF&&void 0!==AF?AF:`
```

#### 1431. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15660` → after: `L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15660) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15660)

```diff
-                     Ys
+                     uF
```

#### 1432. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15663) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15663)

```diff
-                     xs("in 100")
+                     IF("in 100")
```

#### 1433. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15667` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15667) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15667)

```diff
-                     xs("happen near")
+                     IF("happen near")
```

#### 1434. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15670` → after: `L15670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15670) · [Before (L15670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15670)

```diff
-                     fu(ss.square)
+                     Ip(FF.square)
```

#### 1435. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15673` → after: `L15673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15673) · [Before (L15673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15673)

```diff
-                     Bs
+                     sF
```

#### 1436. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15677` → after: `L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15677) · [Before (L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15677)

```diff
-                     xs("Death hotspot")
+                     IF("Death hotspot")
```

#### 1437. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15680` → after: `L15680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15680) · [Before (L15680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15680)

```diff
-                     Bs
+                     sF
```

#### 1438. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15682) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15682)

```diff
-                   `,parts:[null!==Gs&&void 0!==Gs?Gs:`
+                   `,parts:[null!==AF&&void 0!==AF?AF:`
```

#### 1439. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15684)

```diff
-                     Ys
+                     uF
```

#### 1440. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15687) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15687)

```diff
-                     xs("of every 100")
+                     IF("of every 100")
```

#### 1441. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15691)

```diff
-                     Bs
+                     sF
```

#### 1442. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15694` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15694) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15694)

```diff
-                     xs("in the past week happened at")
+                     IF("in the past week happened at")
```

#### 1443. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15697)

```diff
-                     xu(ss.square)
+                     cp(FF.square)
```

#### 1444. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15701` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15701) · [Before (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15701)

```diff
-                     xs("in")
+                     IF("in")
```

#### 1445. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15704) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15704)

```diff
-                     ss.category
+                     FF.category
```

#### 1446. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15708` → after: `L15708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15708) · [Before (L15708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15708)

```diff
-                     xs("near")
+                     IF("near")
```

#### 1447. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15711` → after: `L15711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15711) · [Before (L15711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15711)

```diff
-                     fu(ss.square)
+                     Ip(FF.square)
```

#### 1448. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15714` → after: `L15714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15714) · [Before (L15714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15714)

```diff
-                     fs
+                     KF
```

#### 1449. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15716` → after: `L15716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15716) · [Before (L15716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15716)

```diff
-                     Bs
+                     sF
```

#### 1450. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15719` → after: `L15719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15719) · [Before (L15719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15719)

```diff
-                     xs("in 100 minutes of play")
+                     IF("in 100 minutes of play")
```

#### 1451. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15723` → after: `L15723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15723) · [Before (L15723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15723)

```diff
-                     xu(ds, !1)
+                     cp(cF, !1)
```

#### 1452. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15725) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15725)

```diff
-                       ju(fs, 1)
+                       vR(KF, 1)
```

#### 1453. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15728` → after: `L15728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15728) · [Before (L15728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15728)

```diff
-                       xs("of 100")
+                       IF("of 100")
```

#### 1454. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15731` → after: `L15731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15731) · [Before (L15731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15731)

```diff
-                     xs("Busiest place")
+                     IF("Busiest place")
```

#### 1455. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15734` → after: `L15734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15734) · [Before (L15734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15734)

```diff
-                     fs
+                     KF
```

#### 1456. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15738` → after: `L15738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15738) · [Before (L15738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15738)

```diff
-                     xu(ss.square)
+                     cp(FF.square)
```

#### 1457. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15740)

```diff
-                     xs("with")
+                     IF("with")
```

#### 1458. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15743)

```diff
-                     Bs
+                     sF
```

#### 1459. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15746` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15746) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15746)

```diff
-                     xs("of every 100 minutes played")
+                     IF("of every 100 minutes played")
```

#### 1460. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15749` → after: `L15749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15749) · [Before (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15749)

```diff
-                     0 === Gs.length ? "" : `; ${xs("next busiest")}: ${Gs.join(", ")}`
+                     0 === AF.length ? "" : `; ${IF("next busiest")}: ${AF.join(", ")}`
```

#### 1461. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15753` → after: `L15753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15753) · [Before (L15753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15753)

```diff
-                     fs
+                     KF
```

#### 1462. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15755)

```diff
-                     fB(Bs)
+                     Fu(sF)
```

#### 1463. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15758` → after: `L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15758) · [Before (L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15758)

```diff
-                     0 === ds ? ` ${xs("players")}` : ""
+                     0 === cF ? ` ${IF("players")}` : ""
```

#### 1464. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15762)

```diff
-                     xs("Players per")
+                     IF("Players per")
```

#### 1465. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15765` → after: `L15765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15765) · [Before (L15765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15765)

```diff
-                     ss.eventType
+                     FF.eventType
```

#### 1466. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15768` → after: `L15768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15768) · [Before (L15768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15768)

```diff
-                     xs("event")
+                     IF("event")
```

#### 1467. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15772)

```diff
-                     xs("Players at each")
+                     IF("Players at each")
```

#### 1468. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15775` → after: `L15775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15775) · [Before (L15775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15775)

```diff
-                     ss.eventType
+                     FF.eventType
```

#### 1469. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15778` → after: `L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15778) · [Before (L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15778)

```diff
-                     du(Gs.from, Gs.to)
+                     Fp(AF.from, AF.to)
```

#### 1470. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15781` → after: `L15781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15781) · [Before (L15781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15781)

```diff
-                     Gs.isOrLater ? ` ${xs("or later")}` : ""
+                     AF.isOrLater ? ` ${IF("or later")}` : ""
```

#### 1471. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15784` → after: `L15784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15784) · [Before (L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15784)

```diff
-                     xs("loses the most")
+                     IF("loses the most")
```

#### 1472. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15786` → after: `L15786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15786) · [Before (L15786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15786)

```diff
-                     fB(Gs.fromPlayers)
+                     Fu(AF.fromPlayers)
```

#### 1473. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15789` → after: `L15789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15789) · [Before (L15789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15789)

```diff
-                     fB(Gs.reached)
+                     Fu(AF.reached)
```

#### 1474. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15792` → after: `L15792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15792) · [Before (L15792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15792)

```diff
-                     xs("players")
+                     IF("players")
```

#### 1475. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15796` → after: `L15796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15796) · [Before (L15796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15796)

```diff
-                     Bs
+                     sF
```

#### 1476. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15798` → after: `L15798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15798) · [Before (L15798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15798)

```diff
-                     ds.join(", ")
+                     cF.join(", ")
```

#### 1477. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15801` → after: `L15801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15801) · [Before (L15801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15801)

```diff
-                     ss.hasMore ? ", \u2026" : ""
+                     FF.hasMore ? ", \u2026" : ""
```

#### 1478. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15804` → after: `L15804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15804) · [Before (L15804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15804)

```diff
-                     Ys
+                     uF
```

#### 1479. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15808` → after: `L15808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15808) · [Before (L15808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15808)

```diff
-                     Bs
+                     sF
```

#### 1480. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15811` → after: `L15811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15811) · [Before (L15811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15811)

```diff
-                     xs("This line, first inside")
+                     IF("This line, first inside")
```

#### 1481. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15814` → after: `L15814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15814) · [Before (L15814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15814)

```diff
-                     xs("would log it")
+                     IF("would log it")
```

#### 1482. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15817)

```diff
-                     xs("between minute")
+                     IF("between minute")
```

#### 1483. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15820)

```diff
-                     ss.minute - 1
+                     FF.minute - 1
```

#### 1484. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15823` → after: `L15823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15823) · [Before (L15823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15823)

```diff
-                     xs("and")
+                     IF("and")
```

#### 1485. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15826) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15826)

```diff
-                     ss.minute
+                     FF.minute
```

#### 1486. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15830` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15830) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15830)

```diff
-                     xs("Minute")
+                     IF("Minute")
```

#### 1487. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15833` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15833) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15833)

```diff
-                     ss.minute
+                     FF.minute
```

#### 1488. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15837` → after: `L15837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15837) · [Before (L15837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15837)

```diff
-                     ss.ended
+                     FF.ended
```

#### 1489. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15840` → after: `L15840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15840) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15840)

```diff
-                     xs("in 100 plays end")
+                     IF("in 100 plays end")
```

#### 1490. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15843` → after: `L15843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15843) · [Before (L15843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15843)

```diff
-                     fs
+                     KF
```

#### 1491. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15845` → after: `L15845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15845) · [Before (L15845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15845)

```diff
-                     xs("most games")
+                     IF("most games")
```

#### 1492. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15847` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15847) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15847)

```diff
-                     ss.typicalEnded
+                     FF.typicalEnded
```

#### 1493. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15850` → after: `L15850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15850) · [Before (L15850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15850)

```diff
-                     ss.ended
+                     FF.ended
```

#### 1494. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15853` → after: `L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15853) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15853)

```diff
-                     xs("of every 100 sessions end")
+                     IF("of every 100 sessions end")
```

#### 1495. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15856` → after: `L15856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15856) · [Before (L15856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15856)

```diff
-                     fs
+                     KF
```

#### 1496. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15859` → after: `L15859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15859) · [Before (L15859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15859)

```diff
-                     xs("in a typical Bloxd game")
+                     IF("in a typical Bloxd game")
```

#### 1497. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15861` → after: `L15861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15861) · [Before (L15861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15861)

```diff
-                     ss.typicalEnded
+                     FF.typicalEnded
```

#### 1498. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15864` → after: `L15864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15864) · [Before (L15864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15864)

```diff
-                     xs("do")
+                     IF("do")
```

#### 1499. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15868` → after: `L15868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15868) · [Before (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15868)

```diff
-                     xs("Only")
+                     IF("Only")
```

#### 1500. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15871` → after: `L15871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15871) · [Before (L15871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15871)

```diff
-                     fB(ss.fewPlayers)
+                     Fu(FF.fewPlayers)
```

#### 1501. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15874) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15874)

```diff
-                     xs("players this week, so this is a hint.")
+                     IF("players this week, so this is a hint.")
```

#### 1502. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15878` → after: `L15878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15878) · [Before (L15878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15878)

```diff
-                     xs("Only")
+                     IF("Only")
```

#### 1503. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15881` → after: `L15881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15881) · [Before (L15881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15881)

```diff
-                     fB(ss.fewPlayers)
+                     Fu(FF.fewPlayers)
```

#### 1504. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15884` → after: `L15884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15884) · [Before (L15884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15884)

```diff
-                     xs("players this week, so this is a hint:")
+                     IF("players this week, so this is a hint:")
```

#### 1505. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15888` → after: `L15888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15888) · [Before (L15888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15888)

```diff
-                     Ys
+                     uF
```

#### 1506. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15891` → after: `L15891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15891) · [Before (L15891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15891)

```diff
-                     Bs
+                     sF
```

#### 1507. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15893` → after: `L15893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15893) · [Before (L15893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15893)

```diff
-                   `,...Gs]:[Ys,...fs.parts]}}function Xu(ss,ds){var xs,fs;const Bs=null!==(xs=null===(fs=ss.stats)||void 0===fs?void 0:fs.rankingWindow.uniquePlayers)&&void 0!==xs?xs:0;return ss.heatmaps.flatMap((xs=>xs.events.flatMap((fs=>{if(!LN(fs.eventType)||null!==Ir(fs.even … [truncated]
+                   `,...AF]:[uF,...KF.parts]}}function bp(FF,cF){var IF,KF;const sF=null!==(IF=null===(KF=FF.stats)||void 0===KF?void 0:KF.rankingWindow.uniquePlayers)&&void 0!==IF?IF:0;return FF.heatmaps.flatMap((IF=>IF.events.flatMap((KF=>{if(!JQ(KF.eventType)||null!==nr(KF.even … [truncated]
```

#### 1508. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15895` → after: `L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15895) · [Before (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15895)

```diff
-                     fs.eventType
+                     KF.eventType
```

#### 1509. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15897` → after: `L15897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15897) · [Before (L15897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15897)

```diff
-                     fs.eventValue
+                     KF.eventValue
```

#### 1510. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15899` → after: `L15899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15899) · [Before (L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15899)

```diff
-                   `,selection:Ip(xs,fs),score:(Xs.count/Ys-cp)*Bs}]}))))}function ru(ss){var ds,xs;if((null!==(ds=null===(xs=ss.stats)||void 0===xs?void 0:xs.rankingWindow.uniquePlayers)&&void 0!==ds?ds:0)<ip)return[];const fs=mp(ss,XL(ss),ip),Bs=Qp(ss,ip);return[...null===fs?[]: … [truncated]
+                   `,selection:hR(IF,KF),score:(iF.count/uF-LR)*sF}]}))))}function op(FF){var cF,IF;if((null!==(cF=null===(IF=FF.stats)||void 0===IF?void 0:IF.rankingWindow.uniquePlayers)&&void 0!==cF?cF:0)<SR)return[];const KF=UR(FF,oB(FF),SR),sF=mR(FF,SR);return[...null===KF?[]: … [truncated]
```

#### 1511. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15901` → after: `L15901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15901) · [Before (L15901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15901)

```diff
-                     ds[xs - 1]
+                     cF[IF - 1]
```

#### 1512. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15904` → after: `L15904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15904) · [Before (L15904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15904)

```diff
-                     ss
+                     FF
```

#### 1513. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15906` → after: `L15906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15906) · [Before (L15906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15906)

```diff
-                   `])).some((ss=>Nu.test(ss)))&&!ds.some((ss=>Ku.test(ss)))}(jE(ss.to))&&ss.players>=qu&&ss.players>=ss.fromPlayers*Eu));if(1!==Bs.length)return null;const[Gs]=Bs;return{step:ds.from,fromPlayers:Gs.fromPlayers,event:jE(Gs.to),players:Gs.players}}function Vu(ss){re … [truncated]
+                   `])).some((FF=>kp.test(FF)))&&!cF.some((FF=>Qp.test(FF)))}(cG(FF.to))&&FF.players>=Gp&&FF.players>=FF.fromPlayers*rp));if(1!==sF.length)return null;const[AF]=sF;return{step:cF.from,fromPlayers:AF.fromPlayers,event:cG(AF.to),players:AF.players}}function Bp(FF){re … [truncated]
```

#### 1514. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15908-L15909` → after: `L15908-L15909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15908-L15909) · [Before (L15908-L15909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15908-L15909)

```diff
-                     Ys.params[Bs]
-                   })`;return cK(Gs,Ys.callback,Ys.params[ds],xs,Xs,fs)}}function Hu(ss){return ds=>{const xs=TK(ds,[]);return null!==xs&&ss.test(xs.code)?xs:null}}const vu=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Uu=new … [truncated]
+                     uF.params[sF]
+                   })`;return aY(AF,uF.callback,uF.params[cF],IF,iF,KF)}}function xp(FF){return cF=>{const IF=dY(cF,[]);return null!==IF&&FF.test(IF.code)?IF:null}}const ap=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),qp=new … [truncated]
```

#### 1515. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15911` → after: `L15911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15911) · [Before (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15911)

```diff
-                     ds("and")
+                     cF("and")
```

#### 1516. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15915` → after: `L15915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15915) · [Before (L15915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15915)

```diff
-                     ss
+                     FF
```

#### 1517. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15918` → after: `L15918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15918) · [Before (L15918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15918)

```diff
-                     ds
+                     cF
```

#### 1518. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15920` → after: `L15920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15920) · [Before (L15920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15920)

```diff
-                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function xg(ss,ds){return ss.filter((ss=>ss.fromPlayers>=Math.max(nu,ds*Mu)&&1-ss.reached/ss.fromPlayers>Pu)).sort(((ss,ds)=>ss.reached/ss.fromPlayers-ds.reached/ds.fromPlayers||ds.fromPlayers-ds.reached … [truncated]
+                   `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function Kf(FF,cF){return FF.filter((FF=>FF.fromPlayers>=Math.max(Np,cF*wp)&&1-FF.reached/FF.fromPlayers>jp)).sort(((FF,cF)=>FF.reached/FF.fromPlayers-cF.reached/cF.fromPlayers||cF.fromPlayers-cF.reached … [truncated]
```

#### 1519. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15922` → after: `L15922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15922) · [Before (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15922)

```diff
-                     rs.from.split(" / ").slice(0, -1).join(" / ")
+                     bF.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1520. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15924) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15924)

```diff
-                     ss.type
+                     FF.type
```

#### 1521. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15926` → after: `L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15926) · [Before (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15926)

```diff
-                   `,fs=null!==(Ys=Gs.get(xs))&&void 0!==Ys?Ys:{steps:[],firstPlayers:0,lastFrom:rs.from,lastNumber:-1/0};fs.steps.push({from:jg(rs.from),to:jg(rs.to),fromPlayers:rs.fromPlayers,reached:rs.players,isEnd:!1}),fs.firstPlayers=Math.max(fs.firstPlayers,rs.fromPlayers), … [truncated]
+                   `,KF=null!==(uF=AF.get(IF))&&void 0!==uF?uF:{steps:[],firstPlayers:0,lastFrom:bF.from,lastNumber:-1/0};KF.steps.push({from:Ff(bF.from),to:Ff(bF.to),fromPlayers:bF.fromPlayers,reached:bF.players,isEnd:!1}),KF.firstPlayers=Math.max(KF.firstPlayers,bF.fromPlayers), … [truncated]
```

#### 1522. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15928` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15928) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15928)

```diff
-                     ds.type
+                     cF.type
```

#### 1523. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15931` → after: `L15931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15931) · [Before (L15931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15931)

```diff
-                     ds.value
+                     cF.value
```

#### 1524. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15933-L15934` → after: `L15933-L15934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15933-L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15933-L15934) · [Before (L15933-L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15933-L15934)

```diff
-                   `)})),xs=void 0===ss?rs.steps:[...rs.steps,{from:jg(ss.from),to:jg(ss.to),fromPlayers:ss.fromPlayers,reached:ss.players,isEnd:!0}];xs.length>=ku&&rs.firstPlayers>=ds&&(null===Xs||rs.firstPlayers>Xs.firstPlayers)&&(Xs={steps:xs,firstPlayers:rs.firstPlayers})}retu … [truncated]
-                     ds.toLocaleString("en-US")
+                   `)})),IF=void 0===FF?bF.steps:[...bF.steps,{from:Ff(FF.from),to:Ff(FF.to),fromPlayers:FF.fromPlayers,reached:FF.players,isEnd:!0}];IF.length>=Zp&&bF.firstPlayers>=cF&&(null===iF||bF.firstPlayers>iF.firstPlayers)&&(iF={steps:IF,firstPlayers:bF.firstPlayers})}retu … [truncated]
+                     cF.toLocaleString("en-US")
```

#### 1525. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15936` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15936) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15936)

```diff
-                     ds
+                     cF
```

#### 1526. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15939` → after: `L15939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15939) · [Before (L15939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15939)

```diff
-                     xs(ss.fromPlayers)
+                     IF(FF.fromPlayers)
```

#### 1527. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15942-L15943` → after: `L15942-L15943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15942-L15943) · [Before (L15942-L15943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15942-L15943)

```diff
-                     xs(ss.reached)
-                   }( ? ![\\d] | [, .]\\ d)`);return(0,QJ.g)(ds,fs,(0,QJ.j)("\\d,.")).length>0}(ss,xs))).slice(0,"young"===fs?0:aL(fs)?Du:hu)}function Eg(ss,ds,xs,fs){const Bs=aL(xs),Gs=ds[0]===ss.steps[0],Ys=fs(Gs?"Hardest steps":"Next hardest steps"),Xs="week"===ss.since?fs("pas … [truncated]
+                     IF(FF.reached)
+                   }( ? ![\\d] | [, .]\\ d)`);return(0,UA.g)(cF,KF,(0,UA.k)("\\d,.")).length>0}(FF,IF))).slice(0,"young"===KF?0:OB(KF)?Wp:gp)}function kf(FF,cF,IF,KF){const sF=OB(IF),AF=cF[0]===FF.steps[0],uF=KF(AF?"Hardest steps":"Next hardest steps"),iF="week"===FF.since?KF("pas … [truncated]
```

#### 1528. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15945` → after: `L15945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15945) · [Before (L15945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15945)

```diff
-                     Ys
+                     uF
```

#### 1529. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15947` → after: `L15947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15947) · [Before (L15947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15947)

```diff
-                     Xs
+                     iF
```

#### 1530. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15950` → after: `L15950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15950) · [Before (L15950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15950)

```diff
-                     fs("get to")
+                     KF("get to")
```

#### 1531. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15953` → after: `L15953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15953) · [Before (L15953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15953)

```diff
-                     ds.to
+                     cF.to
```

#### 1532. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15957` → after: `L15957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15957) · [Before (L15957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15957)

```diff
-                     ss.isFew ? `${fB(Gs)} ${fs("of the")} ${fB(ds.fromPlayers)}` : `${Ys=Gs,Xs=ds.fromPlayers,String(Ys>0?Math.max(1,Math.round(Ys/Xs*100)):0)} ${fs("in 100")}`
+                     FF.isFew ? `${Fu(AF)} ${KF("of the")} ${Fu(cF.fromPlayers)}` : `${uF=AF,iF=cF.fromPlayers,String(uF>0?Math.max(1,Math.round(uF/iF*100)):0)} ${KF("in 100")}`
```

#### 1533. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15960` → after: `L15960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15960) · [Before (L15960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15960)

```diff
-                     fs("players who get to")
+                     KF("players who get to")
```

#### 1534. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15963` → after: `L15963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15963) · [Before (L15963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15963)

```diff
-                     ds.from
+                     cF.from
```

#### 1535. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15966` → after: `L15966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15966) · [Before (L15966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15966)

```diff
-                     fs("don't")
+                     KF("don't")
```

#### 1536. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15969) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15969)

```diff
-                     Bs
+                     sF
```

#### 1537. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15973` → after: `L15973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15973) · [Before (L15973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15973)

```diff
-                     Math.round(Gs / ds.fromPlayers * 100)
+                     Math.round(AF / cF.fromPlayers * 100)
```

#### 1538. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15976` → after: `L15976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15976) · [Before (L15976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15976)

```diff
-                     fB(ds.fromPlayers)
+                     Fu(cF.fromPlayers)
```

#### 1539. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15979` → after: `L15979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15979) · [Before (L15979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15979)

```diff
-                     fB(ds.reached)
+                     Fu(cF.reached)
```

#### 1540. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15982` → after: `L15982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15982) · [Before (L15982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15982)

```diff
-                     fs("players")
+                     KF("players")
```

#### 1541. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15984` → after: `L15984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15984) · [Before (L15984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15984)

```diff
-                       Es
+                       oF
```

#### 1542. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15987-L15988` → after: `L15987-L15988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15987-L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15987-L15988) · [Before (L15987-L15988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15987-L15988)

```diff
-                       fs("get no further")
-                     }) `,rs]}}))}}const qg=10,Ng=.25,Kg=.9,wg=20,Lg=.15,Vg=5,Fg=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,ig=3,Og=3,pg=2,ug=5,gg=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
+                       KF("get no further")
+                     }) `,bF]}}))}}const Qf=10,Yf=.25,zf=.9,Bf=20,Jf=.15,Sf=5,Vf=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,tf=3,Rf=3,pf=2,ff=5,Mf=new Set(["player","players","other","start","started","middle","minutes","seconds", … [truncated]
```

#### 1543. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15990` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15990) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15990)

```diff
-                     ss.eventType
+                     FF.eventType
```

#### 1544. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15993` → after: `L15993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15993) · [Before (L15993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15993)

```diff
-                     xs
+                     IF
```

#### 1545. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15995` → after: `L15995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15995) · [Before (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15995)

```diff
-                   `))})))return null;const ds=Object.fromEntries(ss.values.map((ss=>{let{value:ds,players:xs}=ss;return[ds,xs]}))),xs=DK({[ss.gameCategory]:{[ss.eventType]:ds}},Vg)[0];if(void 0===xs)return null;const fs=xs.steps.filter((ss=>ss.from.players>=Vg&&1-ss.share>Lg)).so … [truncated]
+                   `))})))return null;const cF=Object.fromEntries(FF.values.map((FF=>{let{value:cF,players:IF}=FF;return[cF,IF]}))),IF=Fz({[FF.gameCategory]:{[FF.eventType]:cF}},Sf)[0];if(void 0===IF)return null;const KF=IF.steps.filter((FF=>FF.from.players>=Sf&&1-FF.share>Jf)).so … [truncated]
```

#### 1546. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15997` → after: `L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15997) · [Before (L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15997)

```diff
-                     Ls
+                     YF
```

#### 1547. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L15999` → after: `L15999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR15999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L15999) · [Before (L15999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L15999)

```diff
-                     Vs
+                     zF
```

#### 1548. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L16003` → after: `L16003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR16003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L16003) · [Before (L16003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L16003)

```diff
-                     XB(ds)
+                     Au(cF)
```

#### 1549. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L16007` → after: `L16007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR16007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L16007) · [Before (L16007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L16007)

```diff
-                     ds
+                     cF
```

#### 1550. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L16011` → after: `L16011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L16011) · [Before (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L16011)

```diff
-                     ds
+                     cF
```

#### 1551. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L16015` → after: `L16015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR16015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L16015) · [Before (L16015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L16015)

```diff
-                     ds
+                     cF
```

#### 1552. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L16017` → after: `L16017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR16017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L16017) · [Before (L16017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L16017)

```diff
-                   es `))}))}function Hg(ss,ds){const xs=ss.valueKeys.length<=ds.valueKeys.length?ss:ds,fs=new Set(xs===ss?ds.valueKeys:ss.valueKeys),Bs=xs.valueKeys.filter((ss=>fs.has(ss))).length;return Bs>0&&2*Bs>=xs.valueKeys.length}function vg(ss,ds,xs){const fs="young"===ds, … [truncated]
+                   es `))}))}function qf(FF,cF){const IF=FF.valueKeys.length<=cF.valueKeys.length?FF:cF,KF=new Set(IF===FF?cF.valueKeys:FF.valueKeys),sF=IF.valueKeys.filter((FF=>KF.has(FF))).length;return sF>0&&2*sF>=IF.valueKeys.length}function Pf(FF,cF,IF){const KF="young"===cF, … [truncated]
```

#### 1553. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L16019` → after: `L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L16019) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L16019)

```diff
-                     Ug(ss, fs, Gs, xs)
+                     Tf(FF, KF, AF, IF)
```

#### 1554. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L16023` → after: `L16023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR16023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a...build/preprod.bloxd.io/tjvbl.ddc90569#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/tjvbl.ddc90569/bundles/preprod.bloxd.io/chunks/js/110.js#L16023) · [Before (L16023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/c0f5de2a2e35d212f78ee19b761aa2d4a04fba6a/bundles/preprod.bloxd.io/chunks/js/110.js#L16023)

```diff
-                     fB(Bs.players)
+                     Fu(sF.players)
```
