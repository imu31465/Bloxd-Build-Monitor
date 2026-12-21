# Changed — Bundle Modifications Report (Part 009 / 145)

- **Updated at**: `2026-12-21T13:26 JST`
- **Part**: `9 / 145` (**404** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/122.js` (wnn0nb.b9159c50 → dgk76.0ac415f8 · continued)

- **File**: `bundles/bloxd.io/chunks/js/122.js` (2853 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260)

#### 1117. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14261-L14272` → after: `L14261-L14272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14261-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14261-L14272) · [Before (L14261-L14272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14261-L14272)

```diff
-           let Ye = null;
-           for (const te of ee.split(/\r?\n/)) {
-             for (const Pe of (0, Iy.h)(te, AH, Iy.o)) Me.add(Number(Pe[1]));
-             if (te.startsWith("|")) {
-               const ee = te.split("|"),
-                 Pe = ee.findIndex((ee => vH.test(ee))),
-                 Ne = ee.findIndex((ee => /^\s*event\s*$/i.test(ee)));
-               if (-1 !== Pe && -1 !== Ne) {
-                 Ye = {
-                   event: Ne,
-                   value: ee.findIndex((ee => /^\s*value\s*$/i.test(ee))),
-                   players: Pe
+           let wk = null;
+           for (const Tk of kk.split(/\r?\n/)) {
+             for (const Rk of (0, gQ.e)(Tk, Zb, gQ.n)) rk.add(Number(Rk[1]));
+             if (Tk.startsWith("|")) {
+               const kk = Tk.split("|"),
+                 Rk = kk.findIndex((kk => Fb.test(kk))),
+                 jk = kk.findIndex((kk => /^\s*event\s*$/i.test(kk)));
+               if (-1 !== Rk && -1 !== jk) {
+                 wk = {
+                   event: jk,
+                   value: kk.findIndex((kk => /^\s*value\s*$/i.test(kk))),
+                   players: Rk
```

#### 1118. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14276-L14277` → after: `L14276-L14277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14276-L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14276-L14277) · [Before (L14276-L14277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14276-L14277)

```diff
-               const Me = null === Ye ? null : wH(ee, Ye);
-               null !== Me && qe(...Me);
+               const rk = null === wk ? null : Xb(kk, wk);
+               null !== rk && Yk(...rk);
```

#### 1119. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14280-L14286` → after: `L14280-L14286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14280-L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14280-L14286) · [Before (L14280-L14286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14280-L14286)

```diff
-             Ye = null;
-             const ee = JH.exec(te);
-             null !== ee && ye({
-               from: ee[1],
-               to: ee[2],
-               fromPlayers: nH(ee[4]),
-               toPlayers: nH(ee[3])
+             wk = null;
+             const kk = zb.exec(Tk);
+             null !== kk && Qk({
+               from: kk[1],
+               to: kk[2],
+               fromPlayers: ob(kk[4]),
+               toPlayers: ob(kk[3])
```

#### 1120. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14288-L14292` → after: `L14288-L14292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14288-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14288-L14292) · [Before (L14288-L14292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14288-L14292)

```diff
-             for (const Pe of te.matchAll(DH)) ye({
-               from: Pe[2],
-               to: Pe[4],
-               fromPlayers: nH(Pe[1]),
-               toPlayers: nH(Pe[3])
+             for (const Rk of Tk.matchAll(pb)) Qk({
+               from: Rk[2],
+               to: Rk[4],
+               fromPlayers: ob(Rk[1]),
+               toPlayers: ob(Rk[3])
```

#### 1121. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14294-L14296` → after: `L14294-L14296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14294-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14294-L14296) · [Before (L14294-L14296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14294-L14296)

```diff
-             for (const Pe of (0, Iy.u)(te, /\s+(?=[A-Z])/g, (0, Iy.p)(".;")))
-               if (vH.test(Pe))
-                 for (const ee of Pe.matchAll(pH)) qe(nH(ee[2]), ee[1].trim())
+             for (const Rk of (0, gQ.v)(Tk, /\s+(?=[A-Z])/g, (0, gQ.q)(".;")))
+               if (Fb.test(Rk))
+                 for (const kk of Rk.matchAll(Hb)) Yk(ob(kk[2]), kk[1].trim())
```

#### 1122. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14299-L14330` → after: `L14299-L14330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14299-L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14299-L14330) · [Before (L14299-L14330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14299-L14330)

```diff
-             steps: [...Pe.values()],
-             allTimeEvents: Ne,
-             ratios: Me
-           }
-         }
- 
-         function TH(ee) {
-           const Pe = Sl(ee).trim(),
-             Ne = Pe.lastIndexOf(": ");
-           if (Ne <= 0) return [Pe];
-           const Me = Pe.slice(0, Ne),
-             qe = Pe.slice(Ne + 2);
-           return /^-?\d+$/.test(qe) ? [Pe, ...(0, fy.H)(Me, qe)] : /[a-z]{3}/i.test(qe) ? [Pe, qe] : [Pe]
-         }
- 
-         function oH(ee, Pe) {
- ... (16 more removed lines; see GitHub link above)
+             steps: [...Rk.values()],
+             allTimeEvents: jk,
+             ratios: rk
+           }
+         }
+ 
+         function Jb(kk) {
+           const Rk = qc(kk).trim(),
+             jk = Rk.lastIndexOf(": ");
+           if (jk <= 0) return [Rk];
+           const rk = Rk.slice(0, jk),
+             Yk = Rk.slice(jk + 2);
+           return /^-?\d+$/.test(Yk) ? [Rk, ...(0, hQ.G)(rk, Yk)] : /[a-z]{3}/i.test(Yk) ? [Rk, Yk] : [Rk]
+         }
+ 
+         function Nb(kk, Rk) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1123. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14332-L14338` → after: `L14332-L14338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14332-L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14332-L14338) · [Before (L14332-L14338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14332-L14338)

```diff
-               se = Ne.allTimeEvents.get(te);
-             if (!le || !Pe.has(te) || void 0 === se) return [];
-             const Qe = ee.slice(...(0, fy.J)(ee, ye)),
-               xe = new Set((0, Iy.h)(Qe, gH, GH).flatMap((ee => {
-                 var Me;
-                 const qe = nH(ee[1]);
-                 return Pe.has(qe) ? (null !== (Me = Ne.allTimeEvents.get(qe)) && void 0 !== Me ? Me : []).map(UH) : []
+               yk = jk.allTimeEvents.get(Tk);
+             if (!ck || !Rk.has(Tk) || void 0 === yk) return [];
+             const Uk = kk.slice(...(0, hQ.K)(kk, Qk)),
+               Ak = new Set((0, gQ.e)(Uk, vb, fb).flatMap((kk => {
+                 var rk;
+                 const Yk = ob(kk[1]);
+                 return Rk.has(Yk) ? (null !== (rk = jk.allTimeEvents.get(Yk)) && void 0 !== rk ? rk : []).map(tb) : []
```

#### 1124. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14340-L14343` → after: `L14340-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14340-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14340-L14343) · [Before (L14340-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14340-L14343)

```diff
-               Re = new Set(se.map(UH)),
-               Le = Ne.steps.find((ee => {
-                 const Pe = oH(Qe, ee.to) && !xe.has(UH(ee.to));
-                 return Re.has(UH(ee.from)) && (Pe || (0, Iy.h)(Qe, new RegExp(`${ee.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, Iy.m)("\\d,")).length > 0)
+               Ck = new Set(yk.map(tb)),
+               Ek = jk.steps.find((kk => {
+                 const Rk = Nb(Uk, kk.to) && !Ak.has(tb(kk.to));
+                 return Ck.has(tb(kk.from)) && (Rk || (0, gQ.e)(Uk, new RegExp(`${kk.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, gQ.i)("\\d,")).length > 0)
```

#### 1125. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14345-L14348` → after: `L14345-L14348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14345-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14345-L14348) · [Before (L14345-L14348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14345-L14348)

```diff
-             if (void 0 !== Le) return Le.fromPlayers === te ? [] : [{
-               start: ye,
-               end: Ye,
-               text: Le.fromPlayers.toLocaleString("en-US")
+             if (void 0 !== Ek) return Ek.fromPlayers === Tk ? [] : [{
+               start: Qk,
+               end: wk,
+               text: Ek.fromPlayers.toLocaleString("en-US")
```

#### 1126. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14350-L14362` → after: `L14350-L14362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14350-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14350-L14362) · [Before (L14350-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14350-L14362)

```diff
-             const me = Ne.steps.some((ee => [ee.from, ee.to].some((ee => function(ee, Pe) {
-                 return TH(Pe).some((Pe => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,fy.E)(Pe)}(?![\\w]|\\.\\d)`, "i").test(ee)))
-               }(Qe, ee))))),
-               he = Ne.steps.some((ee => [ee.from, ee.to].some((ee => xe.has(UH(ee)) && oH(Qe, ee)))));
-             if (!me || he || /\bthan\b/i.test(Qe)) return [];
-             const ue = function(ee, Pe, Ne) {
-               const Me = ee.lastIndexOf("(", Pe),
-                 qe = ee.indexOf(")", Ne);
-               if (-1 !== Me && -1 !== qe && !ee.slice(Me, qe).includes(")")) {
-                 const Pe = rH.exec(ee.slice(0, qe + 1));
-                 if (null !== Pe && Pe.index <= Me && Pe.index + Pe[0].length === qe + 1) return {
-                   start: Pe.index,
-                   end: qe + 1,
+             const Gk = jk.steps.some((kk => [kk.from, kk.to].some((kk => function(kk, Rk) {
+                 return Jb(Rk).some((Rk => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,hQ.B)(Rk)}(?![\\w]|\\.\\d)`, "i").test(kk)))
+               }(Uk, kk))))),
+               Lk = jk.steps.some((kk => [kk.from, kk.to].some((kk => Ak.has(tb(kk)) && Nb(Uk, kk)))));
+             if (!Gk || Lk || /\bthan\b/i.test(Uk)) return [];
+             const Dk = function(kk, Rk, jk) {
+               const rk = kk.lastIndexOf("(", Rk),
+                 Yk = kk.indexOf(")", jk);
+               if (-1 !== rk && -1 !== Yk && !kk.slice(rk, Yk).includes(")")) {
+                 const Rk = ib.exec(kk.slice(0, Yk + 1));
+                 if (null !== Rk && Rk.index <= rk && Rk.index + Rk[0].length === Yk + 1) return {
+                   start: Rk.index,
+                   end: Yk + 1,
```

#### 1127. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14366-L14375` → after: `L14366-L14375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14366-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14366-L14375) · [Before (L14366-L14375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14366-L14375)

```diff
-               if (!BH.test(ee.slice(Ne))) return null;
-               const ye = CH.exec(ee.slice(0, Pe)),
-                 Ye = null === ye ? Pe : ye.index,
-                 te = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(ee.slice(0, Ye)),
-                 le = ee.slice(Ne).replace(/^\s+(?:of\s+)?/i, ""),
-                 se = ee.length - le.length;
-               return te ? {
-                 start: Ye,
-                 end: se + 1,
-                 text: le.charAt(0).toUpperCase()
+               if (!Vb.test(kk.slice(jk))) return null;
+               const Qk = sb.exec(kk.slice(0, Rk)),
+                 wk = null === Qk ? Rk : Qk.index,
+                 Tk = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(kk.slice(0, wk)),
+                 ck = kk.slice(jk).replace(/^\s+(?:of\s+)?/i, ""),
+                 yk = kk.length - ck.length;
+               return Tk ? {
+                 start: wk,
+                 end: yk + 1,
+                 text: ck.charAt(0).toUpperCase()
```

#### 1128. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14377-L14378` → after: `L14377-L14378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14377-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14377-L14378) · [Before (L14377-L14378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14377-L14378)

```diff
-                 start: Ye,
-                 end: se,
+                 start: wk,
+                 end: yk,
```

#### 1129. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14381-L14382` → after: `L14381-L14382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14381-L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14381-L14382) · [Before (L14381-L14382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14381-L14382)

```diff
-             }(ee, ye, Ye);
-             return null === ue ? [] : [ue]
+             }(kk, Qk, wk);
+             return null === Dk ? [] : [Dk]
```

#### 1130. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14385-L14395` → after: `L14385-L14395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14385-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14385-L14395) · [Before (L14385-L14395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14385-L14395)

```diff
-         const IH = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
-           iH = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
- 
-         function OH(ee, Pe, Ne) {
-           return 0 === Pe.ratios.size ? [] : (0, Iy.h)(ee, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, Iy.o).flatMap((Me => {
-             var qe;
-             const ye = Me.index + Me[0].length,
-               Ye = IH.exec(ee.slice(ye)),
-               te = Ne.every((ee => {
-                 let [Pe, Ne] = ee;
-                 return Ne <= Me.index || Pe >= ye
+         const Pb = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+           mb = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+ 
+         function hb(kk, Rk, jk) {
+           return 0 === Rk.ratios.size ? [] : (0, gQ.e)(kk, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, gQ.n).flatMap((rk => {
+             var Yk;
+             const Qk = rk.index + rk[0].length,
+               wk = Pb.exec(kk.slice(Qk)),
+               Tk = jk.every((kk => {
+                 let [Rk, jk] = kk;
+                 return jk <= rk.index || Rk >= Qk
```

#### 1131. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14397-L14402` → after: `L14397-L14402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14397-L14402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14397-L14402) · [Before (L14397-L14402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14397-L14402)

```diff
-             if (null === Ye || !te || !Pe.ratios.has(Number(Me[1]))) return [];
-             const le = null !== (qe = Ye[2]) && void 0 !== qe ? qe : "";
-             return ("" === le || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(le)) && ("" !== le || iH.test(ee.slice(Math.max(0, Me.index - 80), Me.index))) ? [{
-               start: ye,
-               end: ye + Ye[0].length,
-               text: `${Ye[1]}as many${le} as`
+             if (null === wk || !Tk || !Rk.ratios.has(Number(rk[1]))) return [];
+             const ck = null !== (Yk = wk[2]) && void 0 !== Yk ? Yk : "";
+             return ("" === ck || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(ck)) && ("" !== ck || mb.test(kk.slice(Math.max(0, rk.index - 80), rk.index))) ? [{
+               start: Qk,
+               end: Qk + wk[0].length,
+               text: `${wk[1]}as many${ck} as`
```

#### 1132. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14406-L14432` → after: `L14406-L14432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14406-L14432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14406-L14432) · [Before (L14406-L14432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14406-L14432)

```diff
-         const cH = 50,
-           aH = zl,
-           bH = 3,
-           eX = .1,
-           PX = .05,
-           NX = 2,
-           MX = 7,
-           qX = 7,
-           yX = 14,
-           YX = 7,
-           tX = 2;
- 
-         function lX(ee) {
-           var Pe, Ne, Me, qe, ye, Ye, te, le, se, Qe, xe, Re;
-           const Le = nL(ee),
-             me = ee.stats,
- ... (11 more removed lines; see GitHub link above)
+         const gb = 50,
+           eb = pc,
+           Wb = 3,
+           Ob = .1,
+           Mb = .05,
+           kB = 2,
+           RB = 7,
+           jB = 7,
+           rB = 14,
+           YB = 7,
+           QB = 2;
+ 
+         function wB(kk) {
+           var Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck;
+           const Ek = tE(kk),
+             Gk = kk.stats,
+ ... (11 more added lines; see GitHub link above)
```

#### 1133. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14434-L14435` → after: `L14434-L14435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14434-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14434-L14435) · [Before (L14434-L14435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14434-L14435)

```diff
-               isBranch: !ee.isChain,
-               isOrLater: ee.isOrLater,
+               isBranch: !kk.isChain,
+               isOrLater: kk.isOrLater,
```

#### 1134. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14438-L14446` → after: `L14438-L14446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14438-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14438-L14446) · [Before (L14438-L14446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14438-L14446)

```diff
-             Fe = Le.progressions.flatMap((ee => {
-               const Pe = Pe => Zl(ee.eventType, Pe);
-               return ee.steps.flatMap((Ne => Ne.reached !== Ne.to.players ? [] : [{
-                 from: Pe(Ne.from.value),
-                 to: Pe(Ne.to.value),
-                 fromPlayers: Ne.from.players,
-                 toPlayers: Ne.to.players,
-                 share: 100 * Ne.share,
-                 group: `${ee.gameCategory}/${ee.eventType}`,
+             lk = Ek.progressions.flatMap((kk => {
+               const Rk = Rk => nc(kk.eventType, Rk);
+               return kk.steps.flatMap((jk => jk.reached !== jk.to.players ? [] : [{
+                 from: Rk(jk.from.value),
+                 to: Rk(jk.to.value),
+                 fromPlayers: jk.from.players,
+                 toPlayers: jk.to.players,
+                 share: 100 * jk.share,
+                 group: `${kk.gameCategory}/${kk.eventType}`,
```

#### 1135. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14450-L14451` → after: `L14450-L14451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14450-L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14450-L14451) · [Before (L14450-L14451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14450-L14451)

```diff
-                   gameCategory: ee.gameCategory,
-                   eventType: ee.eventType,
+                   gameCategory: kk.gameCategory,
+                   eventType: kk.eventType,
```

#### 1136. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14456-L14457` → after: `L14456-L14457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14456-L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14456-L14457) · [Before (L14456-L14457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14456-L14457)

```diff
-           let Se = null;
-           if ("dropoff" === (null === de || void 0 === de ? void 0 : de.kind)) Se = {
+           let Sk = null;
+           if ("dropoff" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind)) Sk = {
```

#### 1137. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14459` → after: `L14459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14459) · [Before (L14459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14459)

```diff
-             minute: de.minute.minute
+             minute: Ik.minute.minute
```

#### 1138. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14461` → after: `L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14461) · [Before (L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14461)

```diff
-           else if ("flowStep" === (null === de || void 0 === de ? void 0 : de.kind)) Se = {
+           else if ("flowStep" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind)) Sk = {
```

#### 1139. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14463-L14464` → after: `L14463-L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14463-L14464) · [Before (L14463-L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14463-L14464)

```diff
-             from: Sl(de.step.from),
-             to: Sl(de.step.to)
+             from: qc(Ik.step.from),
+             to: qc(Ik.step.to)
```

#### 1140. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14466` → after: `L14466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14466) · [Before (L14466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14466)

```diff
-           else if ("progressStep" === (null === de || void 0 === de ? void 0 : de.kind)) {
+           else if ("progressStep" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind)) {
```

#### 1141. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14468-L14470` → after: `L14468-L14470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14468-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14468-L14470) · [Before (L14468-L14470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14468-L14470)

```diff
-               eventType: ee
-             } = de.progression;
-             Se = {
+               eventType: kk
+             } = Ik.progression;
+             Sk = {
```

#### 1142. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14472-L14473` → after: `L14472-L14473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14472-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14472-L14473) · [Before (L14472-L14473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14472-L14473)

```diff
-               from: Zl(ee, de.step.from.value),
-               to: Zl(ee, de.step.to.value)
+               from: nc(kk, Ik.step.from.value),
+               to: nc(kk, Ik.step.to.value)
```

#### 1143. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14475` → after: `L14475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14475) · [Before (L14475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14475)

```diff
-           } else "playsFalling" === (null === de || void 0 === de ? void 0 : de.kind) && (Se = {
+           } else "playsFalling" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) && (Sk = {
```

#### 1144. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14478-L14481` → after: `L14478-L14481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14478-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14478-L14481) · [Before (L14478-L14481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14478-L14481)

```diff
-           const Ze = null === me ? [] : (0, qP._)(me).slice(-yX),
-             je = null !== (Ye = null === he || void 0 === he ? void 0 : he.avgSessionMs) && void 0 !== Ye ? Ye : null,
-             Ke = null !== (te = null === he || void 0 === he ? void 0 : he.sessionsPerPlayer) && void 0 !== te ? te : null,
-             ze = null !== (le = null === he || void 0 === he ? void 0 : he.avgDailyPlays) && void 0 !== le ? le : null;
+           const qk = null === Gk ? [] : (0, QR.T)(Gk).slice(-rB),
+             nk = null !== (wk = null === Lk || void 0 === Lk ? void 0 : Lk.avgSessionMs) && void 0 !== wk ? wk : null,
+             Kk = null !== (Tk = null === Lk || void 0 === Lk ? void 0 : Lk.sessionsPerPlayer) && void 0 !== Tk ? Tk : null,
+             ak = null !== (ck = null === Lk || void 0 === Lk ? void 0 : Lk.avgDailyPlays) && void 0 !== ck ? ck : null;
```

#### 1145. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14483-L14488` → after: `L14483-L14488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14483-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14483-L14488) · [Before (L14483-L14488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14483-L14488)

```diff
-             dailyPlays: ze,
-             weeklyPlayers: null === me || me.rankingWindow.days !== qX ? null : me.rankingWindow.uniquePlayers,
-             sessions: null === He || null === Xe ? null : {
-               days: He.days,
-               percents: Xe.points.map((ee => ee.percent)),
-               typicalPercents: null !== (se = null === (Qe = ee.baseline) || void 0 === Qe ? void 0 : Qe.dropoffCurve.survivalPercents.map((ee => ee.p50))) && void 0 !== se ? se : []
+             dailyPlays: ak,
+             weeklyPlayers: null === Gk || Gk.rankingWindow.days !== jB ? null : Gk.rankingWindow.uniquePlayers,
+             sessions: null === bk || null === Bk ? null : {
+               days: bk.days,
+               percents: Bk.points.map((kk => kk.percent)),
+               typicalPercents: null !== (yk = null === (Uk = kk.baseline) || void 0 === Uk ? void 0 : Uk.dropoffCurve.survivalPercents.map((kk => kk.p50))) && void 0 !== yk ? yk : []
```

#### 1146. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14490-L14492` → after: `L14490-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14490-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14490-L14492) · [Before (L14490-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14490-L14492)

```diff
-             averageSessionMinutes: null === je ? null : {
-               now: je / 6e4,
-               typical: null === ue ? null : ue.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === nk ? null : {
+               now: nk / 6e4,
+               typical: null === Dk ? null : Dk.sessionMs.p50 / 6e4
```

#### 1147. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14494-L14497` → after: `L14494-L14497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14494-L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14494-L14497) · [Before (L14494-L14497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14494-L14497)

```diff
-             sessionsPerPlayer: null === Ke || null === me ? null : {
-               now: Ke,
-               typical: null !== (xe = null === ue || void 0 === ue ? void 0 : ue.sessionsPerPlayer.p50) && void 0 !== xe ? xe : null,
-               days: me.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === Kk || null === Gk ? null : {
+               now: Kk,
+               typical: null !== (Ak = null === Dk || void 0 === Dk ? void 0 : Dk.sessionsPerPlayer.p50) && void 0 !== Ak ? Ak : null,
+               days: Gk.sessionsPerPlayerWindowDays
```

#### 1148. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14499-L14501` → after: `L14499-L14501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14499-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14499-L14501) · [Before (L14499-L14501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14499-L14501)

```diff
-             playsPerDay: null === ze ? null : {
-               now: ze,
-               typical: "playsFalling" === (null === de || void 0 === de ? void 0 : de.kind) ? de.previous : null !== (Re = null === ue || void 0 === ue ? void 0 : ue.dailyPlays.p50) && void 0 !== Re ? Re : null
+             playsPerDay: null === ak ? null : {
+               now: ak,
+               typical: "playsFalling" === (null === Ik || void 0 === Ik ? void 0 : Ik.kind) ? Ik.previous : null !== (Ck = null === Dk || void 0 === Dk ? void 0 : Dk.dailyPlays.p50) && void 0 !== Ck ? Ck : null
```

#### 1149. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14504-L14505` → after: `L14504-L14505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14504-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14504-L14505) · [Before (L14504-L14505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14504-L14505)

```diff
-               plays: Ze.flatMap((ee => null === ee.plays ? [] : [ee.plays])),
-               sessionMinutes: Ze.flatMap((ee => null === ee.avgSessionMs ? [] : [ee.avgSessionMs / 6e4]))
+               plays: qk.flatMap((kk => null === kk.plays ? [] : [kk.plays])),
+               sessionMinutes: qk.flatMap((kk => null === kk.avgSessionMs ? [] : [kk.avgSessionMs / 6e4]))
```

#### 1150. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14507-L14513` → after: `L14507-L14513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14507-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14507-L14513) · [Before (L14507-L14513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14507-L14513)

```diff
-             flowSteps: Ve,
-             progressSteps: Fe,
-             problem: Se,
-             deaths: rR(ee),
-             heatmapEvents: ee.heatmaps.map((ee => ({
-               gameCategory: ee.gameCategoryId,
-               eventTypes: [...new Set(ee.events.map((ee => ee.eventType)))]
+             flowSteps: dk,
+             progressSteps: lk,
+             problem: Sk,
+             deaths: VC(kk),
+             heatmapEvents: kk.heatmaps.map((kk => ({
+               gameCategory: kk.gameCategoryId,
+               eventTypes: [...new Set(kk.events.map((kk => kk.eventType)))]
```

#### 1151. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14515-L14516` → after: `L14515-L14516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14515-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14515-L14516) · [Before (L14515-L14516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14515-L14516)

```diff
-             places: qH(ee),
-             loggedValues: Oy(ee)
+             places: jb(kk),
+             loggedValues: WQ(kk)
```

#### 1152. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14520-L14523` → after: `L14520-L14523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14520-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14520-L14523) · [Before (L14520-L14523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14520-L14523)

```diff
-         function sX(ee) {
-           return [...ee.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((ee => {
-             const Pe = WN(ee[1]);
-             return null === Pe ? [] : [Pe.key]
+         function TB(kk) {
+           return [...kk.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((kk => {
+             const Rk = zj(kk[1]);
+             return null === Rk ? [] : [Rk.key]
```

#### 1153. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14527-L14529` → after: `L14527-L14529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14527-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14527-L14529) · [Before (L14527-L14529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14527-L14529)

```diff
-         function QX(ee) {
-           const Pe = ee => ee.flatMap((ee => [ee.text, ...Pe(ee.children)]));
-           return ee.blocks.flatMap((ee => "paragraph" === ee.kind ? [ee.text] : "list" === ee.kind ? Pe(ee.items) : []))
+         function cB(kk) {
+           const Rk = kk => kk.flatMap((kk => [kk.text, ...Rk(kk.children)]));
+           return kk.blocks.flatMap((kk => "paragraph" === kk.kind ? [kk.text] : "list" === kk.kind ? Rk(kk.items) : []))
```

#### 1154. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14532-L14534` → after: `L14532-L14534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14532-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14532-L14534) · [Before (L14532-L14534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14532-L14534)

```diff
-         function xX(ee, Pe) {
-           const Ne = (0, fy.f)(Pe.toLowerCase());
-           return (0, Iy.h)(ee.toLowerCase(), new RegExp(`${Ne}(?![\\w])`), (0, Iy.m)("\\w")).length > 0
+         function yB(kk, Rk) {
+           const jk = (0, hQ.e)(Rk.toLowerCase());
+           return (0, gQ.e)(kk.toLowerCase(), new RegExp(`${jk}(?![\\w])`), (0, gQ.i)("\\w")).length > 0
```

#### 1155. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14537-L14541` → after: `L14537-L14541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14537-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14537-L14541) · [Before (L14537-L14541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14537-L14541)

```diff
-         function RX(ee, Pe, Ne) {
-           var Me;
-           const qe = ee.filter((ee => xX(Pe, ee.from) && xX(Pe, ee.to))).sort(((ee, Pe) => Pe.fromPlayers - ee.fromPlayers)),
-             ye = null === Ne || "flowStep" !== Ne.kind && "progressStep" !== Ne.kind ? void 0 : ee.find((ee => ee.from === Ne.from && ee.to === Ne.to));
-           return void 0 === ye || 0 !== qe.length && !qe.includes(ye) ? null !== (Me = qe[0]) && void 0 !== Me ? Me : null : ye
+         function UB(kk, Rk, jk) {
+           var rk;
+           const Yk = kk.filter((kk => yB(Rk, kk.from) && yB(Rk, kk.to))).sort(((kk, Rk) => Rk.fromPlayers - kk.fromPlayers)),
+             Qk = null === jk || "flowStep" !== jk.kind && "progressStep" !== jk.kind ? void 0 : kk.find((kk => kk.from === jk.from && kk.to === jk.to));
+           return void 0 === Qk || 0 !== Yk.length && !Yk.includes(Qk) ? null !== (rk = Yk[0]) && void 0 !== rk ? rk : null : Qk
```

#### 1156. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14544-L14545` → after: `L14544-L14545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14544-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14544-L14545) · [Before (L14544-L14545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14544-L14545)

```diff
-         function LX(ee) {
-           return ee < 100 ? Math.max(10, 10 * Math.round(ee / 10)) : Number(ee.toPrecision(2))
+         function AB(kk) {
+           return kk < 100 ? Math.max(10, 10 * Math.round(kk / 10)) : Number(kk.toPrecision(2))
```

#### 1157. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14548-L14549` → after: `L14548-L14549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14548-L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14548-L14549) · [Before (L14548-L14549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14548-L14549)

```diff
-         function mX(ee) {
-           return ee < 1e3 ? Math.round(ee) : Number(ee.toPrecision(2))
+         function CB(kk) {
+           return kk < 1e3 ? Math.round(kk) : Number(kk.toPrecision(2))
```

#### 1158. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14552-L14554` → after: `L14552-L14554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14552-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14552-L14554) · [Before (L14552-L14554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14552-L14554)

```diff
-         function hX(ee, Pe) {
-           const Ne = Math.max(bH, null === Pe ? 0 : (Pe - ee) * eX);
-           return Math.min(99, Math.round(ee + Ne))
+         function EB(kk, Rk) {
+           const jk = Math.max(Wb, null === Rk ? 0 : (Rk - kk) * Ob);
+           return Math.min(99, Math.round(kk + jk))
```

#### 1159. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14557-L14558` → after: `L14557-L14558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14557-L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14557-L14558) · [Before (L14557-L14558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14557-L14558)

```diff
-         function uX(ee, Pe, Ne) {
-           return ee + Math.max(ee * PX, null === Pe ? 0 : (Pe - ee) * eX, Ne)
+         function GB(kk, Rk, jk) {
+           return kk + Math.max(kk * Mb, null === Rk ? 0 : (Rk - kk) * Ob, jk)
```

#### 1160. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14560` → after: `L14560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14560) · [Before (L14560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14560)

```diff
-         const HX = {
+         const LB = {
```

#### 1161. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14571-L14575` → after: `L14571-L14575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14571-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14571-L14575) · [Before (L14571-L14575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14571-L14575)

```diff
-           XX = `(\\d{1,2}|${Object.keys(HX).join("|")})`,
-           dX = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${XX}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${XX}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           VX = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${XX}[\\s-]*min(?:ute)?s?\\b|\\b${XX}[\\s-]*minute mark\\b`, "i"),
-           FX = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${XX}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           SX = [2, 5, 10, 20, 30];
+           DB = `(\\d{1,2}|${Object.keys(LB).join("|")})`,
+           bB = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${DB}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${DB}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           BB = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${DB}[\\s-]*min(?:ute)?s?\\b|\\b${DB}[\\s-]*minute mark\\b`, "i"),
+           IB = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${DB}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           dB = [2, 5, 10, 20, 30];
```

#### 1162. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14577-L14579` → after: `L14577-L14579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14577-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14577-L14579) · [Before (L14577-L14579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14577-L14579)

```diff
-         function ZX(ee) {
-           var Pe;
-           return null !== (Pe = HX[ee.toLowerCase()]) && void 0 !== Pe ? Pe : Number(ee)
+         function lB(kk) {
+           var Rk;
+           return null !== (Rk = LB[kk.toLowerCase()]) && void 0 !== Rk ? Rk : Number(kk)
```

#### 1163. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14582-L14583` → after: `L14582-L14583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14582-L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14582-L14583) · [Before (L14582-L14583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14582-L14583)

```diff
-         function jX(ee, Pe) {
-           return null === Pe || Pe * ee < cH ? null : {
+         function SB(kk, Rk) {
+           return null === Rk || Rk * kk < gb ? null : {
```

#### 1164. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14585-L14586` → after: `L14585-L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14585-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14585-L14586) · [Before (L14585-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14585-L14586)

```diff
-             days: ee,
-             count: LX(Pe * ee),
+             days: kk,
+             count: AB(Rk * kk),
```

#### 1165. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14591-L14594` → after: `L14591-L14594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14591-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14591-L14594) · [Before (L14591-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14591-L14594)

```diff
-         function KX(ee) {
-           if (ee.length < YX) return null;
-           const Pe = ee.slice(1).reduce(((Pe, Ne, Me) => Pe + (Ne - ee[Me]) ** 2), 0) / (2 * (ee.length - 1)),
-             Ne = ee.slice(-MX);
+         function qB(kk) {
+           if (kk.length < YB) return null;
+           const Rk = kk.slice(1).reduce(((Rk, jk, rk) => Rk + (jk - kk[rk]) ** 2), 0) / (2 * (kk.length - 1)),
+             jk = kk.slice(-RB);
```

#### 1166. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14596-L14598` → after: `L14596-L14598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14596-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14596-L14598) · [Before (L14596-L14598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14596-L14598)

```diff
-             low: Math.min(...Ne),
-             high: Math.max(...Ne),
-             averageMargin: tX * Math.sqrt(Pe / MX)
+             low: Math.min(...jk),
+             high: Math.max(...jk),
+             averageMargin: QB * Math.sqrt(Rk / RB)
```

#### 1167. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14602-L14603` → after: `L14602-L14603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14602-L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14602-L14603) · [Before (L14602-L14603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14602-L14603)

```diff
-         function zX(ee, Pe) {
-           return null === ee || ee <= 0 || ee * MX < cH ? null : null !== Pe ? {
+         function nB(kk, Rk) {
+           return null === kk || kk <= 0 || kk * RB < gb ? null : null !== Rk ? {
```

#### 1168. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14605` → after: `L14605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14605) · [Before (L14605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14605)

```diff
-             days: MX,
+             days: RB,
```

#### 1169. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14607-L14608` → after: `L14607-L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14607-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14607-L14608) · [Before (L14607-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14607-L14608)

```diff
-               low: Pe.low,
-               high: Pe.high
+               low: Rk.low,
+               high: Rk.high
```

#### 1170. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14612` → after: `L14612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14612) · [Before (L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14612)

```diff
-             days: Math.min(MX, Math.max(NX, Math.ceil(cH / ee))),
+             days: Math.min(RB, Math.max(kB, Math.ceil(gb / kk))),
```

#### 1171. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14617-L14627` → after: `L14617-L14627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14617-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14617-L14627) · [Before (L14617-L14627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14617-L14627)

```diff
-         function WX(ee, Pe) {
-           var Ne, Me;
-           const qe = (null !== ee && void 0 !== ee ? ee : "").split("\n").filter((ee => "" !== ee.trim())),
-             ye = 1 === qe.length ? (0, Ds.j)(qe[0]) : null;
-           if (null === ye || null === Pe) return null;
-           let Ye = ye.path,
-             te = null !== (Ne = Pe.get(Ye)) && void 0 !== Ne ? Ne : null;
-           if (null === te && !Ye.includes(".")) {
-             const ee = [...Pe].filter((ee => {
-               let [Pe] = ee;
-               return Pe.endsWith(`.${ye.path}`)
+         function KB(kk, Rk) {
+           var jk, rk;
+           const Yk = (null !== kk && void 0 !== kk ? kk : "").split("\n").filter((kk => "" !== kk.trim())),
+             Qk = 1 === Yk.length ? (0, Fy.i)(Yk[0]) : null;
+           if (null === Qk || null === Rk) return null;
+           let wk = Qk.path,
+             Tk = null !== (jk = Rk.get(wk)) && void 0 !== jk ? jk : null;
+           if (null === Tk && !wk.includes(".")) {
+             const kk = [...Rk].filter((kk => {
+               let [Rk] = kk;
+               return Rk.endsWith(`.${Qk.path}`)
```

#### 1172. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14629` → after: `L14629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14629) · [Before (L14629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14629)

```diff
-             Ye = 1 === ee.length ? ee[0][0] : Ye, te = 1 === ee.length ? ee[0][1] : null
+             wk = 1 === kk.length ? kk[0][0] : wk, Tk = 1 === kk.length ? kk[0][1] : null
```

#### 1173. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14631-L14634` → after: `L14631-L14634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14631-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14631-L14634) · [Before (L14631-L14634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14631-L14634)

```diff
-           const le = null === te ? null : null === (Me = (0, Ds.j)(te)) || void 0 === Me ? void 0 : Me.value,
-             se = ee => ee.replace(/\s+/g, "");
-           if (null === te || void 0 === le || null === le || se(le) === se(ye.value)) return null;
-           const Qe = Ye.lastIndexOf(".");
+           const ck = null === Tk ? null : null === (rk = (0, Fy.i)(Tk)) || void 0 === rk ? void 0 : rk.value,
+             yk = kk => kk.replace(/\s+/g, "");
+           if (null === Tk || void 0 === ck || null === ck || yk(ck) === yk(Qk.value)) return null;
+           const Uk = wk.lastIndexOf(".");
```

#### 1174. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14636-L14637` → after: `L14636-L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14636-L14637) · [Before (L14636-L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14636-L14637)

```diff
-             line: te,
-             inside: -1 === Qe ? null : Ye.slice(0, Qe)
+             line: Tk,
+             inside: -1 === Uk ? null : wk.slice(0, Uk)
```

#### 1175. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14641-L14646` → after: `L14641-L14646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14641-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14641-L14646) · [Before (L14641-L14646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14641-L14646)

```diff
-         function kX(ee) {
-           var Pe, Ne;
-           const Me = null === ee ? null : null !== (Pe = null !== (Ne = (0, Iy.h)(ee, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Iy.m)("\\w.,"))[0]) && void 0 !== Ne ? Ne : (0, Iy.h)(ee, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === Me ? null : {
-             now: Number(Me[1].replace(/,/g, "")),
-             target: Number(Me[2].replace(/,/g, ""))
+         function aB(kk) {
+           var Rk, jk;
+           const rk = null === kk ? null : null !== (Rk = null !== (jk = (0, gQ.e)(kk, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, gQ.i)("\\w.,"))[0]) && void 0 !== jk ? jk : (0, gQ.e)(kk, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === rk ? null : {
+             now: Number(rk[1].replace(/,/g, "")),
+             target: Number(rk[2].replace(/,/g, ""))
```

#### 1176. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14650-L14651` → after: `L14650-L14651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14650-L14651) · [Before (L14650-L14651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14650-L14651)

```diff
-         function DX(ee) {
-           return "playersStillPlaying" === ee ? "sessionDropoff" : ee
+         function pB(kk) {
+           return "playersStillPlaying" === kk ? "sessionDropoff" : kk
```

#### 1177. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14654-L14656` → after: `L14654-L14656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14654-L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14654-L14656) · [Before (L14654-L14656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14654-L14656)

```diff
-         function JX(ee, Pe, Ne, Me) {
-           let qe = null;
-           if (null !== Pe) qe = DX(Pe.statKey) === DX(Ne) ? kX(Pe.change) : null;
+         function zB(kk, Rk, jk, rk) {
+           let Yk = null;
+           if (null !== Rk) Yk = pB(Rk.statKey) === pB(jk) ? aB(Rk.change) : null;
```

#### 1178. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14658-L14678` → after: `L14658-L14678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14658-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14658-L14678) · [Before (L14658-L14678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14658-L14678)

```diff
-             var ye;
-             const Pe = QX(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && null !== kX(ee)));
-             qe = null !== (ye = kX(ee.target)) && void 0 !== ye ? ye : kX(null !== Pe && void 0 !== Pe ? Pe : null)
-           }
-           return null === qe || ! function(ee, Pe) {
-             return Math.abs(ee - Pe) <= (Pe >= 10 ? Math.max(.5, .01 * Pe) : .05) + 1e-9
-           }(qe.now, Me) || qe.target <= Me ? null : qe.target
-         }
- 
-         function vX(ee, Pe, Ne, Me) {
-           var qe, ye, Ye;
-           const te = function(ee, Pe) {
-             const Ne = null === ee.target ? void 0 : sX(ee.target)[0];
-             if (void 0 !== Ne) return Ne;
-             if (null !== Pe) return Pe.statKey;
-             const Me = QX(ee).find((ee => /\b(check|target|aim)\b/i.test(ee) && sX(ee).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var Qk;
+             const Rk = cB(kk).find((kk => /\b(check|target|aim)\b/i.test(kk) && null !== aB(kk)));
+             Yk = null !== (Qk = aB(kk.target)) && void 0 !== Qk ? Qk : aB(null !== Rk && void 0 !== Rk ? Rk : null)
+           }
+           return null === Yk || ! function(kk, Rk) {
+             return Math.abs(kk - Rk) <= (Rk >= 10 ? Math.max(.5, .01 * Rk) : .05) + 1e-9
+           }(Yk.now, rk) || Yk.target <= rk ? null : Yk.target
+         }
+ 
+         function FB(kk, Rk, jk, rk) {
+           var Yk, Qk, wk;
+           const Tk = function(kk, Rk) {
+             const jk = null === kk.target ? void 0 : TB(kk.target)[0];
+             if (void 0 !== jk) return jk;
+             if (null !== Rk) return Rk.statKey;
+             const rk = cB(kk).find((kk => /\b(check|target|aim)\b/i.test(kk) && TB(kk).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1179. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14681-L14700` → after: `L14681-L14700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14681-L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14681-L14700) · [Before (L14681-L14700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14681-L14700)

```diff
-                 var qe, ye, Ye;
-                 const ee = Me.sessions;
-                 if (null === ee) return null;
-                 const Ne = function(ee) {
-                     var Pe;
-                     if (null === ee) return null;
-                     if (/\bfirst minute\b/i.test(ee)) return 1;
-                     const Ne = ee.replace(/\[\[[^\]]*\]\]/g, ""),
-                       Me = null !== (Pe = (0, Iy.h)(Ne, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Iy.m)("\\w."))[0]) && void 0 !== Pe ? Pe : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(Ne);
-                     return null === Me ? null : Number(Me[1])
-                   }(Pe.target),
-                   te = null === Ne ? function(ee, Pe) {
-                     var Ne;
-                     if (null === ee) return null;
-                     const Me = ee => ee >= 1 && void 0 !== Pe[ee],
-                       qe = FX.exec(ee);
- ... (4 more removed lines; see GitHub link above)
+                 var Yk, Qk, wk;
+                 const kk = rk.sessions;
+                 if (null === kk) return null;
+                 const jk = function(kk) {
+                     var Rk;
+                     if (null === kk) return null;
+                     if (/\bfirst minute\b/i.test(kk)) return 1;
+                     const jk = kk.replace(/\[\[[^\]]*\]\]/g, ""),
+                       rk = null !== (Rk = (0, gQ.e)(jk, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, gQ.i)("\\w."))[0]) && void 0 !== Rk ? Rk : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(jk);
+                     return null === rk ? null : Number(rk[1])
+                   }(Rk.target),
+                   Tk = null === jk ? function(kk, Rk) {
+                     var jk;
+                     if (null === kk) return null;
+                     const rk = kk => kk >= 1 && void 0 !== Rk[kk],
+                       Yk = IB.exec(kk);
+ ... (4 more added lines; see GitHub link above)
```

#### 1180. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14704-L14711` → after: `L14704-L14711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14704-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14704-L14711) · [Before (L14704-L14711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14704-L14711)

```diff
-                     for (const te of dX) {
-                       const Pe = te.exec(ee);
-                       if (null !== Pe) {
-                         const ee = ZX(Pe[1]),
-                           Ne = SX.find((Pe => Pe > ee && Me(Pe)));
-                         return void 0 === Ne ? null : {
-                           minutes: Ne,
-                           after: ee
+                     for (const Tk of bB) {
+                       const Rk = Tk.exec(kk);
+                       if (null !== Rk) {
+                         const kk = lB(Rk[1]),
+                           jk = dB.find((Rk => Rk > kk && rk(Rk)));
+                         return void 0 === jk ? null : {
+                           minutes: jk,
+                           after: kk
```

#### 1181. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14715-L14718` → after: `L14715-L14718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14715-L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14715-L14718) · [Before (L14715-L14718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14715-L14718)

```diff
-                     const ye = VX.exec(ee),
-                       Ye = null === ye ? null : ZX(null !== (Ne = ye[1]) && void 0 !== Ne ? Ne : ye[2]);
-                     return null !== Ye && Me(Ye) ? {
-                       minutes: Ye,
+                     const Qk = BB.exec(kk),
+                       wk = null === Qk ? null : lB(null !== (jk = Qk[1]) && void 0 !== jk ? jk : Qk[2]);
+                     return null !== wk && rk(wk) ? {
+                       minutes: wk,
```

#### 1182. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14721-L14726` → after: `L14721-L14726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14721-L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14721-L14726) · [Before (L14721-L14726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14721-L14726)

```diff
-                   }(Pe.title, ee.percents) : null,
-                   le = null !== (qe = null !== Ne && void 0 !== Ne ? Ne : null === te || void 0 === te ? void 0 : te.minutes) && void 0 !== qe ? qe : "dropoff" === (null === (ye = Me.problem) || void 0 === ye ? void 0 : ye.kind) ? Me.problem.minute : qP.m,
-                   se = ee.percents[le],
-                   Qe = jX(ee.days, Me.dailyPlays);
-                 return void 0 === se || le < 1 || null === Qe ? null : {
-                   measure: null === te || null === te.after ? {
+                   }(Rk.title, kk.percents) : null,
+                   ck = null !== (Yk = null !== jk && void 0 !== jk ? jk : null === Tk || void 0 === Tk ? void 0 : Tk.minutes) && void 0 !== Yk ? Yk : "dropoff" === (null === (Qk = rk.problem) || void 0 === Qk ? void 0 : Qk.kind) ? rk.problem.minute : QR.l,
+                   yk = kk.percents[ck],
+                   Uk = SB(kk.days, rk.dailyPlays);
+                 return void 0 === yk || ck < 1 || null === Uk ? null : {
+                   measure: null === Tk || null === Tk.after ? {
```

#### 1183. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14728` → after: `L14728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14728) · [Before (L14728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14728)

```diff
-                     minutes: le
+                     minutes: ck
```

#### 1184. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14731-L14732` → after: `L14731-L14732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14731-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14731-L14732) · [Before (L14731-L14732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14731-L14732)

```diff
-                     minutes: le,
-                     after: te.after
+                     minutes: ck,
+                     after: Tk.after
```

#### 1185. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14734-L14736` → after: `L14734-L14736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14734-L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14734-L14736) · [Before (L14734-L14736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14734-L14736)

```diff
-                   now: Math.round(se),
-                   helped: hX(se, null !== (Ye = ee.typicalPercents[le]) && void 0 !== Ye ? Ye : null),
-                   wait: Qe
+                   now: Math.round(yk),
+                   helped: EB(yk, null !== (wk = kk.typicalPercents[ck]) && void 0 !== wk ? wk : null),
+                   wait: Uk
```

#### 1186. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14740-L14745` → after: `L14740-L14745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14740-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14740-L14745) · [Before (L14740-L14745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14740-L14745)

```diff
-                 const ee = RX(Me.flowSteps, Ne, Me.problem);
-                 if (null === ee || ee.fromPlayers < aH) return null;
-                 const Pe = function(ee, Pe, Ne) {
-                     const Me = Math.max(Pe.fromPlayers, ...ee.filter((ee => ee.group === Pe.group)).map((ee => ee.fromPlayers)));
-                     return null === Ne || Ne <= 0 || Me <= Ne ? {
-                       players: Pe.fromPlayers,
+                 const kk = UB(rk.flowSteps, jk, rk.problem);
+                 if (null === kk || kk.fromPlayers < eb) return null;
+                 const Rk = function(kk, Rk, jk) {
+                     const rk = Math.max(Rk.fromPlayers, ...kk.filter((kk => kk.group === Rk.group)).map((kk => kk.fromPlayers)));
+                     return null === jk || jk <= 0 || rk <= jk ? {
+                       players: Rk.fromPlayers,
```

#### 1187. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14748` → after: `L14748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14748) · [Before (L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14748)

```diff
-                       players: Pe.fromPlayers * Ne / Me,
+                       players: Rk.fromPlayers * jk / rk,
```

#### 1188. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14751-L14753` → after: `L14751-L14753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14751-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14751-L14753) · [Before (L14751-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14751-L14753)

```diff
-                   }(Me.flowSteps, ee, Me.weeklyPlayers),
-                   qe = Pe.isScaled && Pe.players < 100 ? Math.round(Pe.players) : LX(Pe.players),
-                   ye = {
+                   }(rk.flowSteps, kk, rk.weeklyPlayers),
+                   Yk = Rk.isScaled && Rk.players < 100 ? Math.round(Rk.players) : AB(Rk.players),
+                   Qk = {
```

#### 1189. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14755-L14756` → after: `L14755-L14756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14755-L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14755-L14756) · [Before (L14755-L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14755-L14756)

```diff
-                     days: qX,
-                     count: qe,
+                     days: jB,
+                     count: Yk,
```

#### 1190. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14762-L14764` → after: `L14762-L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14762-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14762-L14764) · [Before (L14762-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14762-L14764)

```diff
-                     from: ee.from,
-                     to: ee.to,
-                     isOrLater: ee.isOrLater
+                     from: kk.from,
+                     to: kk.to,
+                     isOrLater: kk.isOrLater
```

#### 1191. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14766-L14768` → after: `L14766-L14768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14766-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14766-L14768) · [Before (L14766-L14768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14766-L14768)

```diff
-                   now: Math.round(ee.share),
-                   helped: hX(ee.share, AX(Me.flowSteps, ee)),
-                   wait: ye
+                   now: Math.round(kk.share),
+                   helped: EB(kk.share, ZB(rk.flowSteps, kk)),
+                   wait: Qk
```

#### 1192. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14772-L14776` → after: `L14772-L14776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14772-L14776) · [Before (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14772-L14776)

```diff
-                 const ee = RX(Me.progressSteps, Ne, Me.problem);
-                 if (null === ee || ee.fromPlayers < aH) return null;
-                 const Pe = hX(ee.share, AX(Me.progressSteps, ee)),
-                   qe = null !== Me.weeklyPlayers ? 2 * Me.weeklyPlayers / qX : null === Me.dailyPlays ? 1 / 0 : 2 * Me.dailyPlays,
-                   ye = LX(Math.max(cH, Math.min(.1 * ee.fromPlayers, qe)));
+                 const kk = UB(rk.progressSteps, jk, rk.problem);
+                 if (null === kk || kk.fromPlayers < eb) return null;
+                 const Rk = EB(kk.share, ZB(rk.progressSteps, kk)),
+                   Yk = null !== rk.weeklyPlayers ? 2 * rk.weeklyPlayers / jB : null === rk.dailyPlays ? 1 / 0 : 2 * rk.dailyPlays,
+                   Qk = AB(Math.max(gb, Math.min(.1 * kk.fromPlayers, Yk)));
```

#### 1193. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14780-L14783` → after: `L14780-L14783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14780-L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14780-L14783) · [Before (L14780-L14783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14780-L14783)

```diff
-                     from: ee.from,
-                     to: ee.to,
-                     fromPlayers: ee.fromPlayers,
-                     toPlayers: ee.toPlayers
+                     from: kk.from,
+                     to: kk.to,
+                     fromPlayers: kk.fromPlayers,
+                     toPlayers: kk.toPlayers
```

#### 1194. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14785-L14787` → after: `L14785-L14787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14785-L14787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14785-L14787) · [Before (L14785-L14787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14785-L14787)

```diff
-                   selection: ee.selection,
-                   now: Math.round(ee.share),
-                   helped: Pe,
+                   selection: kk.selection,
+                   now: Math.round(kk.share),
+                   helped: Rk,
```

#### 1195. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14790-L14794` → after: `L14790-L14794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14790-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14790-L14794) · [Before (L14790-L14794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14790-L14794)

```diff
-                     at: ee.from,
-                     players: ee.fromPlayers + ye,
-                     more: ye,
-                     helpedAt: ee.to,
-                     helpedPlayers: pX(ee.toPlayers, Pe, ye)
+                     at: kk.from,
+                     players: kk.fromPlayers + Qk,
+                     more: Qk,
+                     helpedAt: kk.to,
+                     helpedPlayers: HB(kk.toPlayers, Rk, Qk)
```

#### 1196. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14799-L14804` → after: `L14799-L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14799-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14799-L14804) · [Before (L14799-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14799-L14804)

```diff
-                 var te;
-                 const ee = Me.playsPerDay,
-                   Pe = KX(Me.dailySeries.plays),
-                   Ne = zX(Me.dailyPlays, Pe);
-                 if (null === ee || null === Ne) return null;
-                 const qe = Math.max(uX(ee.now, ee.typical, 1), ee.now + (null !== (te = null === Pe || void 0 === Pe ? void 0 : Pe.averageMargin) && void 0 !== te ? te : 0));
+                 var Tk;
+                 const kk = rk.playsPerDay,
+                   Rk = qB(rk.dailySeries.plays),
+                   jk = nB(rk.dailyPlays, Rk);
+                 if (null === kk || null === jk) return null;
+                 const Yk = Math.max(GB(kk.now, kk.typical, 1), kk.now + (null !== (Tk = null === Rk || void 0 === Rk ? void 0 : Rk.averageMargin) && void 0 !== Tk ? Tk : 0));
```

#### 1197. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14809-L14812` → after: `L14809-L14812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14809-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14809-L14812) · [Before (L14809-L14812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14809-L14812)

```diff
-                   now: Math.round(ee.now),
-                   helped: qe < 1e3 ? Math.round(qe) : Number(qe.toPrecision(3)),
-                   wait: "days" === Ne.kind && null !== Ne.swing ? {
-                     ...Ne,
+                   now: Math.round(kk.now),
+                   helped: Yk < 1e3 ? Math.round(Yk) : Number(Yk.toPrecision(3)),
+                   wait: "days" === jk.kind && null !== jk.swing ? {
+                     ...jk,
```

#### 1198. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14814-L14815` → after: `L14814-L14815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14814-L14815) · [Before (L14814-L14815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14814-L14815)

```diff
-                       low: mX(Ne.swing.low),
-                       high: mX(Ne.swing.high)
+                       low: CB(jk.swing.low),
+                       high: CB(jk.swing.high)
```

#### 1199. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14817` → after: `L14817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14817) · [Before (L14817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14817)

```diff
-                   } : Ne
+                   } : jk
```

#### 1200. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14821-L14826` → after: `L14821-L14826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14821-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14821-L14826) · [Before (L14821-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14821-L14826)

```diff
-                 var le;
-                 const ee = Me.averageSessionMinutes,
-                   Pe = KX(Me.dailySeries.sessionMinutes),
-                   Ne = zX(Me.dailyPlays, Pe);
-                 if (null === ee || null === Ne) return null;
-                 const qe = ee => Math.round(10 * ee) / 10;
+                 var ck;
+                 const kk = rk.averageSessionMinutes,
+                   Rk = qB(rk.dailySeries.sessionMinutes),
+                   jk = nB(rk.dailyPlays, Rk);
+                 if (null === kk || null === jk) return null;
+                 const Yk = kk => Math.round(10 * kk) / 10;
```

#### 1201. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14831-L14834` → after: `L14831-L14834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14831-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14831-L14834) · [Before (L14831-L14834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14831-L14834)

```diff
-                   now: qe(ee.now),
-                   helped: qe(Math.max(uX(ee.now, ee.typical, .1), ee.now + (null !== (le = null === Pe || void 0 === Pe ? void 0 : Pe.averageMargin) && void 0 !== le ? le : 0))),
-                   wait: "days" === Ne.kind && null !== Ne.swing ? {
-                     ...Ne,
+                   now: Yk(kk.now),
+                   helped: Yk(Math.max(GB(kk.now, kk.typical, .1), kk.now + (null !== (ck = null === Rk || void 0 === Rk ? void 0 : Rk.averageMargin) && void 0 !== ck ? ck : 0))),
+                   wait: "days" === jk.kind && null !== jk.swing ? {
+                     ...jk,
```

#### 1202. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14836-L14837` → after: `L14836-L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14836-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14836-L14837) · [Before (L14836-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14836-L14837)

```diff
-                       low: qe(Ne.swing.low),
-                       high: qe(Ne.swing.high)
+                       low: Yk(jk.swing.low),
+                       high: Yk(jk.swing.high)
```

#### 1203. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14839` → after: `L14839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14839) · [Before (L14839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14839)

```diff
-                   } : Ne
+                   } : jk
```

#### 1204. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14843-L14846` → after: `L14843-L14846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14843-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14843-L14846) · [Before (L14843-L14846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14843-L14846)

```diff
-                 const ee = Me.sessionsPerPlayer,
-                   Pe = null === ee ? null : jX(ee.days, Me.dailyPlays);
-                 if (null === ee || null === Pe) return null;
-                 const Ne = ee => Math.round(100 * ee) / 100;
+                 const kk = rk.sessionsPerPlayer,
+                   Rk = null === kk ? null : SB(kk.days, rk.dailyPlays);
+                 if (null === kk || null === Rk) return null;
+                 const jk = kk => Math.round(100 * kk) / 100;
```

#### 1205. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14850` → after: `L14850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14850) · [Before (L14850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14850)

```diff
-                     days: ee.days
+                     days: kk.days
```

#### 1206. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14852-L14854` → after: `L14852-L14854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14852-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14852-L14854) · [Before (L14852-L14854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14852-L14854)

```diff
-                   now: Ne(ee.now),
-                   helped: Ne(ee.now + Math.max(.05, null === ee.typical ? 0 : (ee.typical - ee.now) * eX)),
-                   wait: Pe
+                   now: jk(kk.now),
+                   helped: jk(kk.now + Math.max(.05, null === kk.typical ? 0 : (kk.typical - kk.now) * Ob)),
+                   wait: Rk
```

#### 1207. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14860-L14864` → after: `L14860-L14864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14860-L14864) · [Before (L14860-L14864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14860-L14864)

```diff
-           }(te, ee, [null !== (qe = ee.title) && void 0 !== qe ? qe : "", ...QX(ee), null !== (ye = ee.target) && void 0 !== ye ? ye : ""].join("\n"), Pe);
-           if (null === le) return null;
-           const se = JX(ee, Ne, te, le.now);
-           let Qe = null === se ? le.helped : Math.min(le.helped, se);
-           if (null !== se && se - Qe < (Qe - le.now) / 2 && (Qe = se), Qe <= le.now) return null;
+           }(Tk, kk, [null !== (Yk = kk.title) && void 0 !== Yk ? Yk : "", ...cB(kk), null !== (Qk = kk.target) && void 0 !== Qk ? Qk : ""].join("\n"), Rk);
+           if (null === ck) return null;
+           const yk = zB(kk, jk, Tk, ck.now);
+           let Uk = null === yk ? ck.helped : Math.min(ck.helped, yk);
+           if (null !== yk && yk - Uk < (Uk - ck.now) / 2 && (Uk = yk), Uk <= ck.now) return null;
```

#### 1208. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14866-L14870` → after: `L14866-L14870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14866-L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14866-L14870) · [Before (L14866-L14870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14866-L14870)

```diff
-             measure: xe
-           } = le, Re = "players" === le.wait.kind && "progressStep" === xe.kind ? {
-             ...le.wait,
-             helpedPlayers: pX(xe.toPlayers, Qe, le.wait.more)
-           } : le.wait;
+             measure: Ak
+           } = ck, Ck = "players" === ck.wait.kind && "progressStep" === Ak.kind ? {
+             ...ck.wait,
+             helpedPlayers: HB(Ak.toPlayers, Uk, ck.wait.more)
+           } : ck.wait;
```

#### 1209. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14872-L14878` → after: `L14872-L14878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14872-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14872-L14878) · [Before (L14872-L14878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14872-L14878)

```diff
-             statKey: te,
-             ...le,
-             selection: null !== (Ye = le.selection) && void 0 !== Ye ? Ye : null,
-             helped: Qe,
-             goal: se,
-             wait: Re,
-             undo: WX(ee.code, Me)
+             statKey: Tk,
+             ...ck,
+             selection: null !== (wk = ck.selection) && void 0 !== wk ? wk : null,
+             helped: Uk,
+             goal: yk,
+             wait: Ck,
+             undo: KB(kk.code, rk)
```

#### 1210. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14882-L14883` → after: `L14882-L14883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14882-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14882-L14883) · [Before (L14882-L14883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14882-L14883)

```diff
-         function pX(ee, Pe, Ne) {
-           return Math.round(ee + Pe / 100 * Ne)
+         function HB(kk, Rk, jk) {
+           return Math.round(kk + Rk / 100 * jk)
```

#### 1211. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14886-L14892` → after: `L14886-L14892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14886-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14886-L14892) · [Before (L14886-L14892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14886-L14892)

```diff
-         function AX(ee, Pe) {
-           return function(ee) {
-             if (0 === ee.length) return null;
-             const Pe = [...ee].sort(((ee, Pe) => ee - Pe)),
-               Ne = Math.floor(Pe.length / 2);
-             return Pe.length % 2 === 1 ? Pe[Ne] : (Pe[Ne - 1] + Pe[Ne]) / 2
-           }(ee.filter((ee => ee !== Pe && ee.group === Pe.group && !ee.isBranch && ee.fromPlayers >= aH)).map((ee => ee.share)))
+         function ZB(kk, Rk) {
+           return function(kk) {
+             if (0 === kk.length) return null;
+             const Rk = [...kk].sort(((kk, Rk) => kk - Rk)),
+               jk = Math.floor(Rk.length / 2);
+             return Rk.length % 2 === 1 ? Rk[jk] : (Rk[jk - 1] + Rk[jk]) / 2
+           }(kk.filter((kk => kk !== Rk && kk.group === Rk.group && !kk.isBranch && kk.fromPlayers >= eb)).map((kk => kk.share)))
```

#### 1212. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14895-L14896` → after: `L14895-L14896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14895-L14896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14895-L14896) · [Before (L14895-L14896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14895-L14896)

```diff
-         function nX(ee) {
-           return ee.toLocaleString("en-US", {
+         function oB(kk) {
+           return kk.toLocaleString("en-US", {
```

#### 1213. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14901-L14902` → after: `L14901-L14902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14901-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14901-L14902) · [Before (L14901-L14902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14901-L14902)

```diff
-         function UX(ee, Pe) {
-           return 1 === ee ? Pe("last 1 minute or more") : `${Pe("last")} ${ee} ${Pe("minutes or more")}`
+         function tB(kk, Rk) {
+           return 1 === kk ? Rk("last 1 minute or more") : `${Rk("last")} ${kk} ${Rk("minutes or more")}`
```

#### 1214. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14905` → after: `L14905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14905) · [Before (L14905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14905)

```diff
-         function wX(ee) {
+         function XB(kk) {
```

#### 1215. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14907-L14908` → after: `L14907-L14908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14907-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14907-L14908) · [Before (L14907-L14908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14907-L14908)

```diff
-             stat: ee.statKey,
-             selection: ee.selection
+             stat: kk.statKey,
+             selection: kk.selection
```

#### 1216. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14912` → after: `L14912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14912) · [Before (L14912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14912)

```diff
-         function EX(ee, Pe) {
+         function xB(kk, Rk) {
```

#### 1217. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14914-L14919` → after: `L14914-L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14914-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14914-L14919) · [Before (L14914-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14914-L14919)

```diff
-             measure: Ne,
-             now: Me,
-             wait: qe
-           } = ee, ye = "players" === qe.kind || 7 === qe.days ? Pe("in a week") : `${Pe("in")} ${qe.days} ${Pe("days")}`;
-           let Ye;
-           switch (Ne.kind) {
+             measure: jk,
+             now: rk,
+             wait: Yk
+           } = kk, Qk = "players" === Yk.kind || 7 === Yk.days ? Rk("in a week") : `${Rk("in")} ${Yk.days} ${Rk("days")}`;
+           let wk;
+           switch (jk.kind) {
```

#### 1218. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14921` → after: `L14921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14921) · [Before (L14921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14921)

```diff
-               Ye = [`${Pe("if more than")} ${Me} ${Pe("in 100")} ${Pe("sessions")} ${UX(Ne.minutes,Pe)}`];
+               wk = [`${Rk("if more than")} ${rk} ${Rk("in 100")} ${Rk("sessions")} ${tB(jk.minutes,Rk)}`];
```

#### 1219. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14924-L14928` → after: `L14924-L14928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14924-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14924-L14928) · [Before (L14924-L14928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14924-L14928)

```diff
-               Ye = [`${Pe("if more players at")} `, {
-                 code: Ne.from
-               }, ` ${Pe("reach")} `, {
-                 code: Ne.to
-               }, Ne.isOrLater ? ` ${Pe("or a later one")}` : "", ` ${Pe("than now")} (${Me} ${Pe("in 100")})`];
+               wk = [`${Rk("if more players at")} `, {
+                 code: jk.from
+               }, ` ${Rk("reach")} `, {
+                 code: jk.to
+               }, jk.isOrLater ? ` ${Rk("or a later one")}` : "", ` ${Rk("than now")} (${rk} ${Rk("in 100")})`];
```

#### 1220. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14931` → after: `L14931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14931) · [Before (L14931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14931)

```diff
-               Ye = [`${Pe("if more players at")} ${Ne.from} ${Pe("reach")} ${Ne.to} ${Pe("than now")} (${Me} ${Pe("in 100")})`];
+               wk = [`${Rk("if more players at")} ${jk.from} ${Rk("reach")} ${jk.to} ${Rk("than now")} (${rk} ${Rk("in 100")})`];
```

#### 1221. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14934` → after: `L14934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14934) · [Before (L14934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14934)

```diff
-               Ye = [Pe("if most days have more plays than now")];
+               wk = [Rk("if most days have more plays than now")];
```

#### 1222. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14937` → after: `L14937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14937) · [Before (L14937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14937)

```diff
-               Ye = [`${Pe("if sessions last longer than now")} (${nX(Me)} ${Pe("minutes")})`];
+               wk = [`${Rk("if sessions last longer than now")} (${oB(rk)} ${Rk("minutes")})`];
```

#### 1223. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14940-L14963` → after: `L14940-L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14940-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14940-L14963) · [Before (L14940-L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14940-L14963)

```diff
-               Ye = [Pe("if players come back more often than now")]
-           }
-           return [`${Pe("Check")} `, wX(ee), ` ${ye}: `, ...Ye, `, ${Pe("it helped")}.`]
-         }
-         const TX = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           oX = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           gX = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function GX(ee) {
-           return TX.test(ee) || oX.test(ee) && !gX.test(ee)
-         }
- 
-         function rX(ee) {
-           let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const Ne = ee.steps.filter((ee => GX(ee.text))),
-             Me = new Set(Pe ? Ne.slice(1) : Ne);
- ... (8 more removed lines; see GitHub link above)
+               wk = [Rk("if players come back more often than now")]
+           }
+           return [`${Rk("Check")} `, XB(kk), ` ${Qk}: `, ...wk, `, ${Rk("it helped")}.`]
+         }
+         const JB = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           NB = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           vB = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function fB(kk) {
+           return JB.test(kk) || NB.test(kk) && !vB.test(kk)
+         }
+ 
+         function iB(kk) {
+           let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const jk = kk.steps.filter((kk => fB(kk.text))),
+             rk = new Set(Rk ? jk.slice(1) : jk);
+ ... (8 more added lines; see GitHub link above)
```

#### 1224. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L14967-L15007` → after: `L14967-L15007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L14967-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L14967-L15007) · [Before (L14967-L15007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L14967-L15007)

```diff
-             ...ee,
-             blocks: ye,
-             steps: ee.steps.filter(qe)
-           }
-         }
-         const BX = Ns,
-           CX = 10,
-           fX = 3,
-           IX = 8,
-           iX = /tutorial|onboarding/i,
-           OX = /event|flow|heatmap|order players/i,
-           cX = .15,
-           aX = .1,
-           bX = 3,
-           ed = .25,
-           Pd = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...kk,
+             blocks: Qk,
+             steps: kk.steps.filter(Yk)
+           }
+         }
+         const VB = ry,
+           sB = 10,
+           uB = 3,
+           PB = 8,
+           mB = /tutorial|onboarding/i,
+           hB = /event|flow|heatmap|order players/i,
+           gB = .15,
+           eB = .1,
+           WB = 3,
+           OB = .25,
+           MB = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1225. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15009` → after: `L15009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15009) · [Before (L15009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15009)

```diff
-               qe = (ee, Pe) => {
+               Yk = (kk, Rk) => {
```

#### 1226. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15011-L15015` → after: `L15011-L15015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15011-L15015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15011-L15015) · [Before (L15011-L15015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15011-L15015)

```diff
-                   from: td(ee.from),
-                   to: td(ee.to),
-                   isOrLater: ee.isOrLater,
-                   fromPlayers: ee.fromPlayers,
-                   lost: ee.lost,
+                   from: QI(kk.from),
+                   to: QI(kk.to),
+                   isOrLater: kk.isOrLater,
+                   fromPlayers: kk.fromPlayers,
+                   lost: kk.lost,
```

#### 1227. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15019-L15021` → after: `L15019-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15019-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15019-L15021) · [Before (L15019-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15019-L15021)

```diff
-                   share: ee.share,
-                   players: (Ne = ee.fromPlayers, Ye > 0 ? Math.min(Ne, Ye) : Ne),
-                   later: Pe
+                   share: kk.share,
+                   players: (jk = kk.fromPlayers, wk > 0 ? Math.min(jk, wk) : jk),
+                   later: Rk
```

#### 1228. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15023` → after: `L15023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15023) · [Before (L15023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15023)

```diff
-                 var Ne
+                 var jk
```

#### 1229. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15025-L15032` → after: `L15025-L15032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15025-L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15025-L15032) · [Before (L15025-L15032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15025-L15032)

```diff
-               te = [ye.step, ye.mostLost, ee.lowestShare].filter((ee => null !== ee && Me.includes(ee)));
-             return [...new Set(te)].map((Pe => {
-               const Ne = function(ee, Pe) {
-                   const Ne = new Set([Pe]),
-                     Me = [Pe];
-                   for (; Me.length > 0;) {
-                     const Pe = Me.shift();
-                     for (const qe of ee) qe.from !== Pe || Ne.has(qe.to) || (Ne.add(qe.to), Me.push(qe.to))
+               Tk = [Qk.step, Qk.mostLost, kk.lowestShare].filter((kk => null !== kk && rk.includes(kk)));
+             return [...new Set(Tk)].map((Rk => {
+               const jk = function(kk, Rk) {
+                   const jk = new Set([Rk]),
+                     rk = [Rk];
+                   for (; rk.length > 0;) {
+                     const Rk = rk.shift();
+                     for (const Yk of kk) Yk.from !== Rk || jk.has(Yk.to) || (jk.add(Yk.to), rk.push(Yk.to))
```

#### 1230. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15034-L15037` → after: `L15034-L15037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15034-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15034-L15037) · [Before (L15034-L15037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15034-L15037)

```diff
-                   return Ne
-                 }(ee.steps, Pe.to),
-                 ye = Me.filter((ee => ee !== Pe && Ne.has(ee.from)));
-               return qe(Pe, ye.map((ee => qe(ee, []))))
+                   return jk
+                 }(kk.steps, Rk.to),
+                 Qk = rk.filter((kk => kk !== Rk && jk.has(kk.from)));
+               return Yk(Rk, Qk.map((kk => Yk(kk, []))))
```

#### 1231. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15040` → after: `L15040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15040) · [Before (L15040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15040)

```diff
-           if ("progressStep" === (null === ye || void 0 === ye ? void 0 : ye.kind)) {
+           if ("progressStep" === (null === Qk || void 0 === Qk ? void 0 : Qk.kind)) {
```

#### 1232. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15042-L15048` → after: `L15042-L15048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15042-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15042-L15048) · [Before (L15042-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15042-L15048)

```diff
-               progression: ee
-             } = ye, Pe = ee.values[0].players, Ne = ee.steps.filter((ee => ee.from.players >= Pe * aX)), Me = (Ne, Me) => ({
-               from: Yd(ee.eventType, Ne.from.value),
-               to: Yd(ee.eventType, Ne.to.value),
-               isOrLater: Ne.reached > Ne.to.players,
-               fromPlayers: Ne.from.players,
-               lost: Ne.lost,
+               progression: kk
+             } = Qk, Rk = kk.values[0].players, jk = kk.steps.filter((kk => kk.from.players >= Rk * eB)), rk = (jk, rk) => ({
+               from: YI(kk.eventType, jk.from.value),
+               to: YI(kk.eventType, jk.to.value),
+               isOrLater: jk.reached > jk.to.players,
+               fromPlayers: jk.from.players,
+               lost: jk.lost,
```

#### 1233. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15052-L15053` → after: `L15052-L15053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15052-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15052-L15053) · [Before (L15052-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15052-L15053)

```diff
-                 gameCategory: ee.gameCategory,
-                 eventType: ee.eventType,
+                 gameCategory: kk.gameCategory,
+                 eventType: kk.eventType,
```

#### 1234. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15056-L15060` → after: `L15056-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15056-L15060) · [Before (L15056-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15056-L15060)

```diff
-               share: Ne.share,
-               players: Ne.from.players * Math.min(1, Pe > 0 && Ye > 0 ? Ye / Pe : 1),
-               later: Me
-             }), qe = [ye.step, ye.mostLost, ee.lowestShare].filter((ee => null !== ee && Ne.includes(ee)));
-             return [...new Set(qe)].map((ee => Me(ee, Ne.slice(Ne.indexOf(ee) + 1).map((ee => Me(ee, []))))))
+               share: jk.share,
+               players: jk.from.players * Math.min(1, Rk > 0 && wk > 0 ? wk / Rk : 1),
+               later: rk
+             }), Yk = [Qk.step, Qk.mostLost, kk.lowestShare].filter((kk => null !== kk && jk.includes(kk)));
+             return [...new Set(Yk)].map((kk => rk(kk, jk.slice(jk.indexOf(kk) + 1).map((kk => rk(kk, []))))))
```

#### 1235. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15065-L15082` → after: `L15065-L15082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15065-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15065-L15082) · [Before (L15065-L15082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15065-L15082)

```diff
-         function sd(ee, Pe) {
-           const Ne = Sl(ee);
-           return Ne.startsWith(`${Pe}: `) ? Ne.slice(Pe.length + 2) : null
-         }
- 
-         function Qd(ee, Pe) {
-           var Ne, Me;
-           const qe = function(ee) {
-             var Pe, Ne, Me, qe;
-             const ye = null !== (Pe = null === (Ne = ee.playerTotals) || void 0 === Ne ? void 0 : Ne.playerTotals) && void 0 !== Pe ? Pe : {},
-               Ye = null !== (Me = null === (qe = ee.flow) || void 0 === qe ? void 0 : qe.edges) && void 0 !== Me ? Me : [];
-             let te = null;
-             return jl(ye, ((Pe, Ne, Me) => {
-               var qe;
-               const ye = null === (qe = ee.worldCode) || void 0 === qe ? void 0 : qe.events.find((ee => ee.isLiteralType && ee.eventType === Ne));
-               if (!iX.test(Ne) || void 0 === ye || null !== ye.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function TI(kk, Rk) {
+           const jk = qc(kk);
+           return jk.startsWith(`${Rk}: `) ? jk.slice(Rk.length + 2) : null
+         }
+ 
+         function cI(kk, Rk) {
+           var jk, rk;
+           const Yk = function(kk) {
+             var Rk, jk, rk, Yk;
+             const Qk = null !== (Rk = null === (jk = kk.playerTotals) || void 0 === jk ? void 0 : jk.playerTotals) && void 0 !== Rk ? Rk : {},
+               wk = null !== (rk = null === (Yk = kk.flow) || void 0 === Yk ? void 0 : Yk.edges) && void 0 !== rk ? rk : [];
+             let Tk = null;
+             return Kc(Qk, ((Rk, jk, rk) => {
+               var Yk;
+               const Qk = null === (Yk = kk.worldCode) || void 0 === Yk ? void 0 : Yk.events.find((kk => kk.isLiteralType && kk.eventType === jk));
+               if (!mB.test(jk) || void 0 === Qk || null !== Qk.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1236. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15084-L15085` → after: `L15084-L15085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15084-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15084-L15085) · [Before (L15084-L15085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15084-L15085)

```diff
-                     value: Pe,
-                     players: Ne
+                     value: Rk,
+                     players: jk
```

#### 1237. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15087-L15088` → after: `L15087-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15087-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15087-L15088) · [Before (L15087-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15087-L15088)

```diff
-                 })).sort(((ee, Pe) => Pe.players - ee.players)),
-                 se = new Map(le.map(((ee, Pe) => {
+                 })).sort(((kk, Rk) => Rk.players - kk.players)),
+                 yk = new Map(ck.map(((kk, Rk) => {
```

#### 1238. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15090-L15092` → after: `L15090-L15092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15090-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15090-L15092) · [Before (L15090-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15090-L15092)

```diff
-                     value: Ne
-                   } = ee;
-                   return [Ne, Pe]
+                     value: jk
+                   } = kk;
+                   return [jk, Rk]
```

#### 1239. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15094` → after: `L15094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15094) · [Before (L15094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15094)

```diff
-                 Qe = le.every((ee => {
+                 Uk = ck.every((kk => {
```

#### 1240. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15096-L15098` → after: `L15096-L15098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15096-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15096-L15098) · [Before (L15096-L15098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15096-L15098)

```diff
-                     value: Pe
-                   } = ee;
-                   return ye.values.includes(Pe)
+                     value: Rk
+                   } = kk;
+                   return Qk.values.includes(Rk)
```

#### 1241. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15100` → after: `L15100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15100) · [Before (L15100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15100)

```diff
-                 xe = le.slice(1).every(((ee, Pe) => {
+                 Ak = ck.slice(1).every(((kk, Rk) => {
```

#### 1242. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15102-L15104` → after: `L15102-L15104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15102-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15102-L15104) · [Before (L15102-L15104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15102-L15104)

```diff
-                     players: Ne
-                   } = ee;
-                   return Ne < le[Pe].players
+                     players: jk
+                   } = kk;
+                   return jk < ck[Rk].players
```

#### 1243. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15106-L15110` → after: `L15106-L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15106-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15106-L15110) · [Before (L15106-L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15106-L15110)

```diff
-                 Re = Ye.some((ee => {
-                   var Pe, Me;
-                   const qe = se.get(null !== (Pe = sd(ee.from, Ne)) && void 0 !== Pe ? Pe : ""),
-                     ye = se.get(null !== (Me = sd(ee.to, Ne)) && void 0 !== Me ? Me : "");
-                   return void 0 !== qe && void 0 !== ye && qe > ye
+                 Ck = wk.some((kk => {
+                   var Rk, rk;
+                   const Yk = yk.get(null !== (Rk = TI(kk.from, jk)) && void 0 !== Rk ? Rk : ""),
+                     Qk = yk.get(null !== (rk = TI(kk.to, jk)) && void 0 !== rk ? rk : "");
+                   return void 0 !== Yk && void 0 !== Qk && Yk > Qk
```

#### 1244. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15112-L15116` → after: `L15112-L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15112-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15112-L15116) · [Before (L15112-L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15112-L15116)

```diff
-                 Le = null === te || le[0].players > te.values[0].players;
-               le.length >= fX && Qe && xe && !Re && Le && (te = {
-                 gameCategory: Pe,
-                 eventType: Ne,
-                 values: le
+                 Ek = null === Tk || ck[0].players > Tk.values[0].players;
+               ck.length >= uB && Uk && Ak && !Ck && Ek && (Tk = {
+                 gameCategory: Rk,
+                 eventType: jk,
+                 values: ck
```

#### 1245. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15118-L15121` → after: `L15118-L15121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15118-L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15118-L15121) · [Before (L15118-L15121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15118-L15121)

```diff
-             })), te
-           }(ee);
-           if (null === qe) return [];
-           const ye = null !== (Ne = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== Ne ? Ne : 0,
+             })), Tk
+           }(kk);
+           if (null === Yk) return [];
+           const Qk = null !== (jk = null === (rk = kk.stats) || void 0 === rk ? void 0 : rk.rankingWindow.uniquePlayers) && void 0 !== jk ? jk : 0,
```

#### 1246. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15123-L15129` → after: `L15123-L15129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15123-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15123-L15129) · [Before (L15123-L15129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15123-L15129)

```diff
-               values: Ye,
-               eventType: te
-             } = qe,
-             le = Ye[0].players,
-             se = {
-               gameCategory: qe.gameCategory,
-               eventType: te,
+               values: wk,
+               eventType: Tk
+             } = Yk,
+             ck = wk[0].players,
+             yk = {
+               gameCategory: Yk.gameCategory,
+               eventType: Tk,
```

#### 1247. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15132-L15137` → after: `L15132-L15137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15132-L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15132-L15137) · [Before (L15132-L15137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15132-L15137)

```diff
-             Qe = Ye.slice(1).flatMap(((ee, Ne) => {
-               const Me = Ye[Ne];
-               return Me.players >= Pe && Me.players >= le * aX ? [{
-                 from: Me,
-                 to: ee,
-                 lost: Me.players - ee.players
+             Uk = wk.slice(1).flatMap(((kk, jk) => {
+               const rk = wk[jk];
+               return rk.players >= Rk && rk.players >= ck * eB ? [{
+                 from: rk,
+                 to: kk,
+                 lost: rk.players - kk.players
```

#### 1248. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15140-L15142` → after: `L15140-L15142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15140-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15140-L15142) · [Before (L15140-L15142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15140-L15142)

```diff
-             xe = (ee, Pe) => ({
-               from: ee.from.value,
-               to: ee.to.value,
+             Ak = (kk, Rk) => ({
+               from: kk.from.value,
+               to: kk.to.value,
```

#### 1249. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15144-L15145` → after: `L15144-L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15144-L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15144-L15145) · [Before (L15144-L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15144-L15145)

```diff
-               fromPlayers: ee.from.players,
-               lost: ee.lost,
+               fromPlayers: kk.from.players,
+               lost: kk.lost,
```

#### 1250. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15148-L15152` → after: `L15148-L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15148-L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15148-L15152) · [Before (L15148-L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15148-L15152)

```diff
-               selection: se,
-               group: te,
-               share: ee.to.players / ee.from.players,
-               players: ee.from.players * Math.min(1, le > 0 && ye > 0 ? ye / le : 1),
-               later: Pe
+               selection: yk,
+               group: Tk,
+               share: kk.to.players / kk.from.players,
+               players: kk.from.players * Math.min(1, ck > 0 && Qk > 0 ? Qk / ck : 1),
+               later: Rk
```

#### 1251. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15154-L15159` → after: `L15154-L15159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15154-L15159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15154-L15159) · [Before (L15154-L15159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15154-L15159)

```diff
-             Re = [...Qe].sort(((ee, Pe) => Pe.lost - ee.lost))[0],
-             Le = [...Qe].sort(((ee, Pe) => ee.to.players / ee.from.players - Pe.to.players / Pe.from.players))[0];
-           return [...new Set([Re, Le])].flatMap((ee => {
-             if (void 0 === ee) return [];
-             const Pe = Qe.slice(Qe.indexOf(ee) + 1).map((ee => xe(ee, [])));
-             return [xe(ee, Pe)]
+             Ck = [...Uk].sort(((kk, Rk) => Rk.lost - kk.lost))[0],
+             Ek = [...Uk].sort(((kk, Rk) => kk.to.players / kk.from.players - Rk.to.players / Rk.from.players))[0];
+           return [...new Set([Ck, Ek])].flatMap((kk => {
+             if (void 0 === kk) return [];
+             const Rk = Uk.slice(Uk.indexOf(kk) + 1).map((kk => Ak(kk, [])));
+             return [Ak(kk, Rk)]
```

#### 1252. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15163) · [Before (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15163)

```diff
-         function xd(ee, Pe) {
+         function yI(kk, Rk) {
```

#### 1253. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15165-L15171` → after: `L15165-L15171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15165-L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15165-L15171) · [Before (L15165-L15171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15165-L15171)

```diff
-             share: Ne,
-             players: Me,
-             later: qe,
-             ...ye
-           } = ee, Ye = 1 - Ne - cX;
-           return Ye > 0 && Me >= Pe && ye.fromPlayers >= Pe ? {
-             ...ye,
+             share: jk,
+             players: rk,
+             later: Yk,
+             ...Qk
+           } = kk, wk = 1 - jk - gB;
+           return wk > 0 && rk >= Rk && Qk.fromPlayers >= Rk ? {
+             ...Qk,
```

#### 1254. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15173) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15173)

```diff
-             score: Ye * Me
+             score: wk * rk
```

#### 1255. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15177-L15182` → after: `L15177-L15182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15177-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15177-L15182) · [Before (L15177-L15182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15177-L15182)

```diff
-         function Rd(ee, Pe, Ne, Me, qe, ye) {
-           if (Ne.length < fX || Ne[0].players < Me) return null;
-           const Ye = Ne.slice(1).flatMap(((ee, Pe) => {
-             const ye = Ne[Pe],
-               Ye = qe > 0 ? Math.min(ye.players, qe) : ye.players;
-             return ye.players >= Me ? [(1 - Math.min(1, ee.players / ye.players) - cX) * Ye] : []
+         function UI(kk, Rk, jk, rk, Yk, Qk) {
+           if (jk.length < uB || jk[0].players < rk) return null;
+           const wk = jk.slice(1).flatMap(((kk, Rk) => {
+             const Qk = jk[Rk],
+               wk = Yk > 0 ? Math.min(Qk.players, Yk) : Qk.players;
+             return Qk.players >= rk ? [(1 - Math.min(1, kk.players / Qk.players) - gB) * wk] : []
```

#### 1256. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15186-L15203` → after: `L15186-L15203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15186-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15186-L15203) · [Before (L15186-L15203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15186-L15203)

```diff
-             eventType: ee,
-             order: Pe,
-             values: Ne.slice(0, IX),
-             hasMore: Ne.length > IX,
-             selection: ye,
-             score: (0, le.N)(Ye, 0)
-           }
-         }
- 
-         function Ld(ee, Pe, Ne) {
-           var Me, qe, ye, Ye;
-           const te = null !== (Me = null === (qe = ee.stats) || void 0 === qe ? void 0 : qe.rankingWindow.uniquePlayers) && void 0 !== Me ? Me : 0,
-             le = null !== (ye = null === (Ye = Pe.dropoff) || void 0 === Ye ? void 0 : Ye.mostAboveMedian) && void 0 !== ye ? ye : null;
-           if (null === le || te < Ne) return null;
-           const se = zR(le);
-           if (null === se.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: kk,
+             order: Rk,
+             values: jk.slice(0, PB),
+             hasMore: jk.length > PB,
+             selection: Qk,
+             score: (0, ck.Q)(wk, 0)
+           }
+         }
+ 
+         function AI(kk, Rk, jk) {
+           var rk, Yk, Qk, wk;
+           const Tk = null !== (rk = null === (Yk = kk.stats) || void 0 === Yk ? void 0 : Yk.rankingWindow.uniquePlayers) && void 0 !== rk ? rk : 0,
+             ck = null !== (Qk = null === (wk = Rk.dropoff) || void 0 === wk ? void 0 : wk.mostAboveMedian) && void 0 !== Qk ? Qk : null;
+           if (null === ck || Tk < jk) return null;
+           const yk = KC(ck);
+           if (null === yk.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1257. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15205-L15208` → after: `L15205-L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15205-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15205-L15208) · [Before (L15205-L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15205-L15208)

```diff
-             minute: se.minute,
-             ended: se.endedPercent,
-             typicalEnded: se.medianEndedPercent,
-             score: Qe / 100 * te
+             minute: yk.minute,
+             ended: yk.endedPercent,
+             typicalEnded: yk.medianEndedPercent,
+             score: Uk / 100 * Tk
```

#### 1258. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15212-L15213` → after: `L15212-L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15212-L15213) · [Before (L15212-L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15212-L15213)

```diff
-         function md(ee, Pe) {
-           const Ne = 1 === ee.events.filter((ee => ee.eventType === Pe.eventType)).length;
+         function CI(kk, Rk) {
+           const jk = 1 === kk.events.filter((kk => kk.eventType === Rk.eventType)).length;
```

#### 1259. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15215-L15217` → after: `L15215-L15217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15215-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15215-L15217) · [Before (L15215-L15217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15215-L15217)

```diff
-             gameCategory: ee.gameCategoryId,
-             eventType: Pe.eventType,
-             eventValue: Ne ? null : Pe.eventValue
+             gameCategory: kk.gameCategoryId,
+             eventType: Rk.eventType,
+             eventValue: jk ? null : Rk.eventValue
```

#### 1260. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15221-L15225` → after: `L15221-L15225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15221-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15221-L15225) · [Before (L15221-L15225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15221-L15225)

```diff
-         function hd(ee, Pe) {
-           var Ne, Me;
-           const qe = null !== (Ne = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== Ne ? Ne : 0,
-             ye = [...ee.heatmaps].sort(((ee, Pe) => Pe.players.totalCount - ee.players.totalCount))[0];
-           if (void 0 === ye || qe < Pe) return null;
+         function EI(kk, Rk) {
+           var jk, rk;
+           const Yk = null !== (jk = null === (rk = kk.stats) || void 0 === rk ? void 0 : rk.rankingWindow.uniquePlayers) && void 0 !== jk ? jk : 0,
+             Qk = [...kk.heatmaps].sort(((kk, Rk) => Rk.players.totalCount - kk.players.totalCount))[0];
+           if (void 0 === Qk || Yk < Rk) return null;
```

#### 1261. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15227-L15234` → after: `L15227-L15234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15227-L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15227-L15234) · [Before (L15227-L15234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15227-L15234)

```diff
-             areas: Ye,
-             total: te
-           } = fL(ye.players), le = Ye[0];
-           if (void 0 === le || te <= 0 || le.count / te < ed) return null;
-           const se = ee => ({
-               x: ee.x,
-               z: ee.z,
-               y: ee.busiestY
+             areas: wk,
+             total: Tk
+           } = PE(Qk.players), ck = wk[0];
+           if (void 0 === ck || Tk <= 0 || ck.count / Tk < OB) return null;
+           const yk = kk => ({
+               x: kk.x,
+               z: kk.z,
+               y: kk.busiestY
```

#### 1262. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15236) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15236)

```diff
-             Qe = le.count / te;
+             Uk = ck.count / Tk;
```

#### 1263. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15239-L15244` → after: `L15239-L15244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15239-L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15239-L15244) · [Before (L15239-L15244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15239-L15244)

```diff
-             category: ye.gameCategoryId,
-             square: se(le),
-             share: Qe,
-             next: Ye.slice(1, 1 + Nd).filter((ee => ee.count / te >= Pd)).map((ee => ({
-               square: se(ee),
-               share: ee.count / te
+             category: Qk.gameCategoryId,
+             square: yk(ck),
+             share: Uk,
+             next: wk.slice(1, 1 + kI).filter((kk => kk.count / Tk >= MB)).map((kk => ({
+               square: yk(kk),
+               share: kk.count / Tk
```

#### 1264. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15247` → after: `L15247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15247) · [Before (L15247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15247)

```diff
-               gameCategory: ye.gameCategoryId,
+               gameCategory: Qk.gameCategoryId,
```

#### 1265. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15251-L15267` → after: `L15251-L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15251-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15251-L15267) · [Before (L15251-L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15251-L15267)

```diff
-             score: (Qe - ed) * qe
-           }
-         }
-         const ud = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           Hd = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function Xd(ee, Pe) {
-           var Ne, Me, qe, ye;
-           if (! function(ee) {
-               var Pe, Ne, Me, qe;
-               const ye = ee.worldCode;
-               return [...(null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.functions) && void 0 !== Pe ? Pe : []).map((ee => ee.name)), ...(null !== (Ne = null === ye || void 0 === ye ? void 0 : ye.constants) && void 0 !== Ne ? Ne : []).map((ee => ee.name)), ...(null !== … [truncated]
-             }(ee)) return null;
-           const Ye = ee.heatmaps.some((ee => ee.players.totalCount > 0 || ee.events.some((ee => ee.heatmap.totalCount > 0)))),
-             te = ee.missing.some((ee => OX.test(ee)));
-           if ((null !== (Ne = null === (Me = ee.flow) || void 0 === Me ? void 0 : Me.edges.length) && void 0 !== Ne ? Ne : 0) > 0 || Pe.progressions.length > 0 || Ye || te) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (Uk - OB) * Yk
+           }
+         }
+         const GI = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           LI = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function DI(kk, Rk) {
+           var jk, rk, Yk, Qk;
+           if (! function(kk) {
+               var Rk, jk, rk, Yk;
+               const Qk = kk.worldCode;
+               return [...(null !== (Rk = null === Qk || void 0 === Qk ? void 0 : Qk.functions) && void 0 !== Rk ? Rk : []).map((kk => kk.name)), ...(null !== (jk = null === Qk || void 0 === Qk ? void 0 : Qk.constants) && void 0 !== jk ? jk : []).map((kk => kk.name)), ...(null !== … [truncated]
+             }(kk)) return null;
+           const wk = kk.heatmaps.some((kk => kk.players.totalCount > 0 || kk.events.some((kk => kk.heatmap.totalCount > 0)))),
+             Tk = kk.missing.some((kk => hB.test(kk)));
+           if ((null !== (jk = null === (rk = kk.flow) || void 0 === rk ? void 0 : rk.edges.length) && void 0 !== jk ? jk : 0) > 0 || Rk.progressions.length > 0 || wk || Tk) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1266. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15270) · [Before (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15270)

```diff
-             line: tR(ee.worldCode, le),
+             line: wC(kk.worldCode, ck),
```

#### 1267. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15275-L15288` → after: `L15275-L15288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15275-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15275-L15288) · [Before (L15275-L15288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15275-L15288)

```diff
-         function dd(ee) {
-           var Pe, Ne, Me, qe;
-           const ye = nL(ee),
-             Ye = null !== (Pe = null === (Ne = ee.stats) || void 0 === Ne ? void 0 : Ne.rankingWindow.uniquePlayers) && void 0 !== Pe ? Pe : 0,
-             te = Ye >= CX && Ye < BX,
-             le = te ? CX : BX,
-             se = function(ee, Pe) {
-               return ee.flatMap((ee => {
-                 const Ne = xd(ee, Pe);
-                 if (null === Ne) return [];
-                 const Me = ee.later.map((ee => xd(ee, Pe))).filter((ee => null !== ee && ee.lost >= Ne.lost * qd)).sort(((ee, Pe) => Pe.lost - ee.lost))[0];
-                 return [void 0 === Me ? Ne : {
-                   ...Ne,
-                   next: Me
+         function bI(kk) {
+           var Rk, jk, rk, Yk;
+           const Qk = tE(kk),
+             wk = null !== (Rk = null === (jk = kk.stats) || void 0 === jk ? void 0 : jk.rankingWindow.uniquePlayers) && void 0 !== Rk ? Rk : 0,
+             Tk = wk >= sB && wk < VB,
+             ck = Tk ? sB : VB,
+             yk = function(kk, Rk) {
+               return kk.flatMap((kk => {
+                 const jk = yI(kk, Rk);
+                 if (null === jk) return [];
+                 const rk = kk.later.map((kk => yI(kk, Rk))).filter((kk => null !== kk && kk.lost >= jk.lost * jI)).sort(((kk, Rk) => Rk.lost - kk.lost))[0];
+                 return [void 0 === rk ? jk : {
+                   ...jk,
+                   next: rk
```

#### 1268. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15290-L15295` → after: `L15290-L15295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15290-L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15290-L15295) · [Before (L15290-L15295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15290-L15295)

```diff
-               })).sort(((ee, Pe) => Pe.score - ee.score)).slice(0, Md)
-             }([...ld(ee, ye, le), ...Qd(ee, le)], le),
-             Qe = null !== (Me = te ? function(ee, Pe, Ne) {
-               var Me, qe;
-               const ye = KR(null !== (Me = null === (qe = ee.playerTotals) || void 0 === qe ? void 0 : qe.playerTotals) && void 0 !== Me ? Me : {}, Pe)[0];
-               if (void 0 === ye) return null;
+               })).sort(((kk, Rk) => Rk.score - kk.score)).slice(0, RI)
+             }([...wI(kk, Qk, ck), ...cI(kk, ck)], ck),
+             Uk = null !== (rk = Tk ? function(kk, Rk, jk) {
+               var rk, Yk;
+               const Qk = nC(null !== (rk = null === (Yk = kk.playerTotals) || void 0 === Yk ? void 0 : Yk.playerTotals) && void 0 !== rk ? rk : {}, Rk)[0];
+               if (void 0 === Qk) return null;
```

#### 1269. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15297-L15298` → after: `L15297-L15298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15297-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15297-L15298) · [Before (L15297-L15298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15297-L15298)

```diff
-                 eventType: Ye
-               } = ye, te = ye.values.map((ee => {
+                 eventType: wk
+               } = Qk, Tk = Qk.values.map((kk => {
```

#### 1270. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15300-L15302` → after: `L15300-L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15300-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15300-L15302) · [Before (L15300-L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15300-L15302)

```diff
-                   value: Pe,
-                   players: Ne
-                 } = ee;
+                   value: Rk,
+                   players: jk
+                 } = kk;
```

#### 1271. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15304-L15305` → after: `L15304-L15305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15304-L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15304-L15305) · [Before (L15304-L15305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15304-L15305)

```diff
-                   name: Yd(Ye, Pe),
-                   players: Ne
+                   name: YI(wk, Rk),
+                   players: jk
```

#### 1272. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15307-L15309` → after: `L15307-L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15307-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15307-L15309) · [Before (L15307-L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15307-L15309)

```diff
-               })), le = {
-                 gameCategory: ye.gameCategory,
-                 eventType: Ye,
+               })), ck = {
+                 gameCategory: Qk.gameCategory,
+                 eventType: wk,
```

#### 1273. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15311-L15313` → after: `L15311-L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15311-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15311-L15313) · [Before (L15311-L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15311-L15313)

```diff
-               }, se = Rd(Ye, "number", te, Pe, Ne, le), Qe = ye.steps.filter((ee => ee.from.players >= yd && 1 - ee.share > cX)).sort(((ee, Pe) => ee.share - Pe.share || Pe.lost - ee.lost))[0];
-               return "ladder" !== (null === se || void 0 === se ? void 0 : se.kind) || void 0 === Qe ? se : {
-                 ...se,
+               }, yk = UI(wk, "number", Tk, Rk, jk, ck), Uk = Qk.steps.filter((kk => kk.from.players >= rI && 1 - kk.share > gB)).sort(((kk, Rk) => kk.share - Rk.share || Rk.lost - kk.lost))[0];
+               return "ladder" !== (null === yk || void 0 === yk ? void 0 : yk.kind) || void 0 === Uk ? yk : {
+                 ...yk,
```

#### 1274. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15315-L15319` → after: `L15315-L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15315-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15315-L15319) · [Before (L15315-L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15315-L15319)

```diff
-                   from: Yd(Ye, Qe.from.value),
-                   to: Yd(Ye, Qe.to.value),
-                   fromPlayers: Qe.from.players,
-                   reached: Qe.reached,
-                   isOrLater: Qe.reached > Qe.to.players
+                   from: YI(wk, Uk.from.value),
+                   to: YI(wk, Uk.to.value),
+                   fromPlayers: Uk.from.players,
+                   reached: Uk.reached,
+                   isOrLater: Uk.reached > Uk.to.players
```

#### 1275. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15322-L15328` → after: `L15322-L15328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15322-L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15322-L15328) · [Before (L15322-L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15322-L15328)

```diff
-             }(ee, le, Ye) : null) && void 0 !== Me ? Me : 0 === se.length ? function(ee, Pe, Ne) {
-               var Me, qe;
-               let ye = null;
-               return jl(null !== (Me = null === (qe = ee.playerTotals) || void 0 === qe ? void 0 : qe.playerTotals) && void 0 !== Me ? Me : {}, ((ee, Me, qe) => {
-                 if (!iX.test(Me)) return;
-                 const Ye = Rd(Me, "players", Object.entries(qe).map((ee => {
-                   let [Pe, Ne] = ee;
+             }(kk, ck, wk) : null) && void 0 !== rk ? rk : 0 === yk.length ? function(kk, Rk, jk) {
+               var rk, Yk;
+               let Qk = null;
+               return Kc(null !== (rk = null === (Yk = kk.playerTotals) || void 0 === Yk ? void 0 : Yk.playerTotals) && void 0 !== rk ? rk : {}, ((kk, rk, Yk) => {
+                 if (!mB.test(rk)) return;
+                 const wk = UI(rk, "players", Object.entries(Yk).map((kk => {
+                   let [Rk, jk] = kk;
```

#### 1276. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15330-L15331` → after: `L15330-L15331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15330-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15330-L15331) · [Before (L15330-L15331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15330-L15331)

```diff
-                     name: Pe,
-                     players: Ne
+                     name: Rk,
+                     players: jk
```

#### 1277. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15333-L15335` → after: `L15333-L15335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15333-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15333-L15335) · [Before (L15333-L15335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15333-L15335)

```diff
-                 })).sort(((ee, Pe) => Pe.players - ee.players)), Pe, Ne, {
-                   gameCategory: ee,
-                   eventType: Me,
+                 })).sort(((kk, Rk) => Rk.players - kk.players)), Rk, jk, {
+                   gameCategory: kk,
+                   eventType: rk,
```

#### 1278. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15338-L15350` → after: `L15338-L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15338-L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15338-L15350) · [Before (L15338-L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15338-L15350)

```diff
-                 "ladder" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && (null === ye || Ye.values[0].players > ye.values[0].players) && (ye = Ye)
-               })), ye
-             }(ee, le, Ye) : null,
-             xe = null === Qe ? se : [Qe],
-             Re = Ld(ee, ye, le),
-             Le = null !== (qe = function(ee, Pe) {
-               var Ne, Me;
-               const qe = null !== (Ne = null === (Me = ee.stats) || void 0 === Me ? void 0 : Me.rankingWindow.uniquePlayers) && void 0 !== Ne ? Ne : 0;
-               if (qe < Pe) return null;
-               let ye = null;
-               for (const Ye of ee.heatmaps)
-                 for (const Ne of Ye.events) {
-                   if (!GQ(Ne.eventType) || null !== (0, Fl.g)(Ne.eventType, Ne.eventValue, ee.worldCode)) continue;
+                 "ladder" === (null === wk || void 0 === wk ? void 0 : wk.kind) && (null === Qk || wk.values[0].players > Qk.values[0].players) && (Qk = wk)
+               })), Qk
+             }(kk, ck, wk) : null,
+             Ak = null === Uk ? yk : [Uk],
+             Ck = AI(kk, Qk, ck),
+             Ek = null !== (Yk = function(kk, Rk) {
+               var jk, rk;
+               const Yk = null !== (jk = null === (rk = kk.stats) || void 0 === rk ? void 0 : rk.rankingWindow.uniquePlayers) && void 0 !== jk ? jk : 0;
+               if (Yk < Rk) return null;
+               let Qk = null;
+               for (const wk of kk.heatmaps)
+                 for (const jk of wk.events) {
+                   if (!iU(jk.eventType) || null !== (0, Sc.l)(jk.eventType, jk.eventValue, kk.worldCode)) continue;
```

#### 1279. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15352-L15355` → after: `L15352-L15355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15352-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15352-L15355) · [Before (L15352-L15355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15352-L15355)

```diff
-                     areas: Me,
-                     total: qe
-                   } = fL(Ne.heatmap), te = Me[0];
-                   void 0 === te || qe < Pe || te.count / qe < ed || null !== ye && te.count <= ye.count || (ye = {
+                     areas: rk,
+                     total: Yk
+                   } = PE(jk.heatmap), Tk = rk[0];
+                   void 0 === Tk || Yk < Rk || Tk.count / Yk < OB || null !== Qk && Tk.count <= Qk.count || (Qk = {
```

#### 1280. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15357) · [Before (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15357)

```diff
-                     category: Ye.gameCategoryId,
+                     category: wk.gameCategoryId,
```

#### 1281. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15359-L15361` → after: `L15359-L15361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15359-L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15359-L15361) · [Before (L15359-L15361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15359-L15361)

```diff
-                       x: te.x,
-                       z: te.z,
-                       y: te.busiestY
+                       x: Tk.x,
+                       z: Tk.z,
+                       y: Tk.busiestY
```

#### 1282. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15363-L15366` → after: `L15363-L15366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15363-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15363-L15366) · [Before (L15363-L15366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15363-L15366)

```diff
-                     count: te.count,
-                     total: qe,
-                     death: "" === Ne.eventValue ? null : `${Ne.eventType}: ${Ne.eventValue}`,
-                     selection: md(Ye, Ne)
+                     count: Tk.count,
+                     total: Yk,
+                     death: "" === jk.eventValue ? null : `${jk.eventType}: ${jk.eventValue}`,
+                     selection: CI(wk, jk)
```

#### 1283. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15369-L15371` → after: `L15369-L15371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15369-L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15369-L15371) · [Before (L15369-L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15369-L15371)

```diff
-               return null === ye ? null : {
-                 ...ye,
-                 score: (ye.count / ye.total - ed) * qe
+               return null === Qk ? null : {
+                 ...Qk,
+                 score: (Qk.count / Qk.total - OB) * Yk
```

#### 1284. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15373-L15384` → after: `L15373-L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15373-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15373-L15384) · [Before (L15373-L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15373-L15384)

```diff
-             }(ee, le)) && void 0 !== qe ? qe : hd(ee, le),
-             me = null !== Re && (0 === xe.length || Re.score > xe[0].score) ? [Re, ...xe] : xe,
-             he = (null === Le ? me : [...me, Le]).map((ee => te ? {
-               ...ee,
-               fewPlayers: Ye
-             } : ee)),
-             ue = Xd(ee, ye);
-           return null === ue ? he : [...he, ue]
-         }
- 
-         function Vd(ee) {
-           return ` ${ee.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const Fd=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function Sd(ee,Pe){const Ne=Vd(Pe);switch(ee.kind){case"step":{const Pe=function(ee){var Pe,Ne;return null!==(Pe … [truncated]
+             }(kk, ck)) && void 0 !== Yk ? Yk : EI(kk, ck),
+             Gk = null !== Ck && (0 === Ak.length || Ck.score > Ak[0].score) ? [Ck, ...Ak] : Ak,
+             Lk = (null === Ek ? Gk : [...Gk, Ek]).map((kk => Tk ? {
+               ...kk,
+               fewPlayers: wk
+             } : kk)),
+             Dk = DI(kk, Qk);
+           return null === Dk ? Lk : [...Lk, Dk]
+         }
+ 
+         function BI(kk) {
+           return ` ${kk.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const II=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function dI(kk,Rk){const jk=BI(Rk);switch(kk.kind){case"step":{const Rk=function(kk){var Rk,jk;return null!==(Rk … [truncated]
```

#### 1285. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15386` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15386) · [Before (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15386)

```diff
-             Pe[1]
+             Rk[1]
```

#### 1286. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15389` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15389) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15389)

```diff
-             Pe[2]
+             Rk[2]
```

#### 1287. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15391` → after: `L15391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15391) · [Before (L15391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15391)

```diff
-           `]}(ee).some((ee=>function(ee,Pe){const Ne=Vd(Pe).trim();return""!==Ne&&ee.includes(`
+           `]}(kk).some((kk=>function(kk,Rk){const jk=BI(Rk).trim();return""!==jk&&kk.includes(`
```

#### 1288. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15393` → after: `L15393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15393) · [Before (L15393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15393)

```diff
-             Ne
+             jk
```

#### 1289. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15395` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15395) · [Before (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15395)

```diff
-           `)}(Ne,ee)));return Me(ee.to)||Me(ee.from)&&null!==Pe&&Ne.includes(`
+           `)}(jk,kk)));return rk(kk.to)||rk(kk.from)&&null!==Rk&&jk.includes(`
```

#### 1290. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15397` → after: `L15397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15397) · [Before (L15397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15397)

```diff
-             Pe
+             Rk
```

#### 1291. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15399) · [Before (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15399)

```diff
-           `)}case"deaths":case"place":{const{square:Ne}=ee;return function(ee){return[...ee.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ee=>({x:Number(ee[1]),z:Number(ee[2])})))}(Pe).some((ee=>function(ee,Pe){return ee.x>=Pe.x&&ee.x<Pe.x+GL&&ee.z>=P … [truncated]
+           `)}case"deaths":case"place":{const{square:jk}=kk;return function(kk){return[...kk.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((kk=>({x:Number(kk[1]),z:Number(kk[2])})))}(Rk).some((kk=>function(kk,Rk){return kk.x>=Rk.x&&kk.x<Rk.x+iE&&kk.z>=R … [truncated]
```

#### 1292. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15401) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15401)

```diff
-             Me
+             rk
```

#### 1293. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15405` → after: `L15405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15405) · [Before (L15405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15405)

```diff
-             Me
+             rk
```

#### 1294. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15409` → after: `L15409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15409) · [Before (L15409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15409)

```diff
-             Me
+             rk
```

#### 1295. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15413` → after: `L15413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15413) · [Before (L15413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15413)

```diff
-             Me
+             rk
```

#### 1296. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15417` → after: `L15417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15417) · [Before (L15417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15417)

```diff
-             ee
+             kk
```

#### 1297. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15419` → after: `L15419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15419) · [Before (L15419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15419)

```diff
-           `)))}}}function Zd(ee,Pe,Ne){if("young"===Ne){var Me;const Ne=[ee.reduce(((ee,Pe)=>"unseen"!==Pe.kind&&(null===ee||Pe.score>ee.score)?Pe:ee),null),null!==(Me=ee.find((ee=>"unseen"===ee.kind)))&&void 0!==Me?Me:null].find((ee=>null!==ee&&!Sd(ee,Pe)));return void 0===Ne||n … [truncated]
+           `)))}}}function lI(kk,Rk,jk){if("young"===jk){var rk;const jk=[kk.reduce(((kk,Rk)=>"unseen"!==Rk.kind&&(null===kk||Rk.score>kk.score)?Rk:kk),null),null!==(rk=kk.find((kk=>"unseen"===kk.kind)))&&void 0!==rk?rk:null].find((kk=>null!==kk&&!dI(kk,Rk)));return void 0===jk||n … [truncated]
```

#### 1298. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15421) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15421)

```diff
-             ee
+             kk
```

#### 1299. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15424) · [Before (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15424)

```diff
-             Me[2]
+             rk[2]
```

#### 1300. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15428` → after: `L15428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15428) · [Before (L15428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15428)

```diff
-             ee
+             kk
```

#### 1301. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15431` → after: `L15431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15431) · [Before (L15431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15431)

```diff
-             Pe
+             Rk
```

#### 1302. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15435)

```diff
-             ee.x
+             kk.x
```

#### 1303. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15438` → after: `L15438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15438) · [Before (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15438)

```diff
-             ee.x + Ne
+             kk.x + jk
```

#### 1304. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15440` → after: `L15440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15440) · [Before (L15440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15440)

```diff
-             ee.z
+             kk.z
```

#### 1305. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15443` → after: `L15443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15443) · [Before (L15443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15443)

```diff
-             ee.z + Ne
+             kk.z + jk
```

#### 1306. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15446` → after: `L15446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15446) · [Before (L15446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15446)

```diff
-             Pe ? ` (height y ${ee.y})` : ""
+             Rk ? ` (height y ${kk.y})` : ""
```

#### 1307. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15450)

```diff
-             ee.x + Pe
+             kk.x + Rk
```

#### 1308. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15452` → after: `L15452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15452) · [Before (L15452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15452)

```diff
-             ee.z + Pe
+             kk.z + Rk
```

#### 1309. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15456` → after: `L15456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15456) · [Before (L15456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15456)

```diff
-             Pe("deaths")
+             Rk("deaths")
```

#### 1310. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15458` → after: `L15458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15458) · [Before (L15458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15458)

```diff
-           `];const Ne=ee.indexOf(": "),Me=-1===Ne?null:function(ee){const Pe=ee.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ee=>""!==ee));return Pe.length>0&&Pe.length<=3&&Pe.every((ee=>/^[A-Za-z]+$/.test(ee)&&!/^[a-z]{3,}ed$/i.test(ee)&&!kd.test(ee.toLowerCase()) … [truncated]
+           `];const jk=kk.indexOf(": "),rk=-1===jk?null:function(kk){const Rk=kk.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((kk=>""!==kk));return Rk.length>0&&Rk.length<=3&&Rk.every((kk=>/^[A-Za-z]+$/.test(kk)&&!/^[a-z]{3,}ed$/i.test(kk)&&!aI.test(kk.toLowerCase()) … [truncated]
```

#### 1311. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15460)

```diff
-             Pe("deaths logged as")
+             Rk("deaths logged as")
```

#### 1312. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15464` → after: `L15464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15464) · [Before (L15464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15464)

```diff
-             Me
+             rk
```

#### 1313. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15467` → after: `L15467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15467) · [Before (L15467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15467)

```diff
-             Pe("deaths")
+             Rk("deaths")
```

#### 1314. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15471` → after: `L15471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15471) · [Before (L15471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15471)

```diff
-             ee.to
+             kk.to
```

#### 1315. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15474` → after: `L15474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15474) · [Before (L15474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15474)

```diff
-             Ne("or later")
+             jk("or later")
```

#### 1316. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15478` → after: `L15478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15478) · [Before (L15478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15478)

```diff
-             (0, fy.b)(ee.group)
+             (0, hQ.c)(kk.group)
```

#### 1317. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15480` → after: `L15480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15480) · [Before (L15480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15480)

```diff
-             ee.from
+             kk.from
```

#### 1318. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15483` → after: `L15483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15483) · [Before (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15483)

```diff
-             ee.to
+             kk.to
```

#### 1319. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15487` → after: `L15487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15487) · [Before (L15487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15487)

```diff
-             (0, fy.h)(ee.lost)
+             (0, hQ.h)(kk.lost)
```

#### 1320. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15490` → after: `L15490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15490) · [Before (L15490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15490)

```diff
-             Ne("of the")
+             jk("of the")
```

#### 1321. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15493) · [Before (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15493)

```diff
-             (0, fy.h)(ee.fromPlayers)
+             (0, hQ.h)(kk.fromPlayers)
```

#### 1322. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15496) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15496)

```diff
-             Ne("players who reached")
+             jk("players who reached")
```

#### 1323. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15499)

```diff
-             ee.from
+             kk.from
```

#### 1324. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15502)

```diff
-             Ne("didn't reach")
+             jk("didn't reach")
```

#### 1325. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15505` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15505) · [Before (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15505)

```diff
-             qe
+             Yk
```

#### 1326. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15507) · [Before (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15507)

```diff
-             le
+             ck
```

#### 1327. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15510)

```diff
-             ye
+             Qk
```

#### 1328. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15513` → after: `L15513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15513) · [Before (L15513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15513)

```diff
-             Ne("in 100 players who get to")
+             jk("in 100 players who get to")
```

#### 1329. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15516` → after: `L15516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15516) · [Before (L15516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15516)

```diff
-             ee.from
+             kk.from
```

#### 1330. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15519` → after: `L15519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15519) · [Before (L15519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15519)

```diff
-             Ne("don't get to")
+             jk("don't get to")
```

#### 1331. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15522` → after: `L15522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15522) · [Before (L15522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15522)

```diff
-             qe
+             Yk
```

#### 1332. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15526` → after: `L15526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15526) · [Before (L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15526)

```diff
-             ye
+             Qk
```

#### 1333. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15529` → after: `L15529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15529) · [Before (L15529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15529)

```diff
-             Ne("of every 100 players who reach")
+             jk("of every 100 players who reach")
```

#### 1334. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15532` → after: `L15532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15532) · [Before (L15532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15532)

```diff
-             ee.from
+             kk.from
```

#### 1335. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15534)

```diff
-             (0, fy.h)(ee.fromPlayers)
+             (0, hQ.h)(kk.fromPlayers)
```

#### 1336. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15536` → after: `L15536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15536) · [Before (L15536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15536)

```diff
-             Ne("don't reach")
+             jk("don't reach")
```

#### 1337. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15539) · [Before (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15539)

```diff
-             qe
+             Yk
```

#### 1338. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15541` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15541) · [Before (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15541)

```diff
-             (0, fy.h)(ee.fromPlayers - ee.lost)
+             (0, hQ.h)(kk.fromPlayers - kk.lost)
```

#### 1339. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15543) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15543)

```diff
-             le
+             ck
```

#### 1340. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15547) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15547)

```diff
-             ye
+             Qk
```

#### 1341. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15550) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15550)

```diff
-             Ne("of every 100 players who reach")
+             jk("of every 100 players who reach")
```

#### 1342. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15553` → after: `L15553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15553) · [Before (L15553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15553)

```diff
-             ee.from
+             kk.from
```

#### 1343. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15556` → after: `L15556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15556) · [Before (L15556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15556)

```diff
-             Ne("don't reach")
+             jk("don't reach")
```

#### 1344. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15559) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15559)

```diff
-             qe
+             Yk
```

#### 1345. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15561)

```diff
-               (0, fy.h)(ee.lost)
+               (0, hQ.h)(kk.lost)
```

#### 1346. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15564)

```diff
-               Ne("of")
+               jk("of")
```

#### 1347. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15567` → after: `L15567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15567) · [Before (L15567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15567)

```diff
-               (0, fy.h)(ee.fromPlayers)
+               (0, hQ.h)(kk.fromPlayers)
```

#### 1348. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15569` → after: `L15569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15569) · [Before (L15569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15569)

```diff
-               le
+               ck
```

#### 1349. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15572` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15572) · [Before (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15572)

```diff
-             Ne("in")
+             jk("in")
```

#### 1350. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15575` → after: `L15575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15575) · [Before (L15575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15575)

```diff
-             ee.category
+             kk.category
```

#### 1351. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15579` → after: `L15579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15579) · [Before (L15579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15579)

```diff
-             (0, fy.h)(ee.count)
+             (0, hQ.h)(kk.count)
```

#### 1352. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15582)

```diff
-             Ne("of")
+             jk("of")
```

#### 1353. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15585) · [Before (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15585)

```diff
-             (0, fy.h)(ee.total)
+             (0, hQ.h)(kk.total)
```

#### 1354. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15587` → after: `L15587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15587) · [Before (L15587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15587)

```diff
-           `:null,Ye=jd(ee.count,ee.total),te=Dd(ee.death,Ne);return Pe?{label:2*ee.count>ee.total?Ne("Most deaths"):Ne("Many deaths"),parts:[null!==ye&&void 0!==ye?ye:`
+           `:null,wk=SI(kk.count,kk.total),Tk=pI(kk.death,jk);return Rk?{label:2*kk.count>kk.total?jk("Most deaths"):jk("Many deaths"),parts:[null!==Qk&&void 0!==Qk?Qk:`
```

#### 1355. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15589` → after: `L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15589) · [Before (L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15589)

```diff
-             Ye
+             wk
```

#### 1356. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15592` → after: `L15592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15592) · [Before (L15592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15592)

```diff
-             Ne("in 100")
+             jk("in 100")
```

#### 1357. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15596) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15596)

```diff
-             Ne("happen near")
+             jk("happen near")
```

#### 1358. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15599) · [Before (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15599)

```diff
-             Wd(ee.square)
+             KI(kk.square)
```

#### 1359. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15602` → after: `L15602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15602) · [Before (L15602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15602)

```diff
-             qe
+             Yk
```

#### 1360. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15606) · [Before (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15606)

```diff
-             Ne("Death hotspot")
+             jk("Death hotspot")
```

#### 1361. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15609) · [Before (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15609)

```diff
-             qe
+             Yk
```

#### 1362. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15611` → after: `L15611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15611) · [Before (L15611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15611)

```diff
-           `,parts:[null!==ye&&void 0!==ye?ye:`
+           `,parts:[null!==Qk&&void 0!==Qk?Qk:`
```

#### 1363. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15613` → after: `L15613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15613) · [Before (L15613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15613)

```diff
-             Ye
+             wk
```

#### 1364. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15616` → after: `L15616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15616) · [Before (L15616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15616)

```diff
-             Ne("of every 100")
+             jk("of every 100")
```

#### 1365. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15620` → after: `L15620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15620) · [Before (L15620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15620)

```diff
-             qe
+             Yk
```

#### 1366. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15623` → after: `L15623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15623) · [Before (L15623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15623)

```diff
-             Ne("in the past week happened at")
+             jk("in the past week happened at")
```

#### 1367. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15626` → after: `L15626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15626) · [Before (L15626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15626)

```diff
-             zd(ee.square)
+             nI(kk.square)
```

#### 1368. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15630)

```diff
-             Ne("in")
+             jk("in")
```

#### 1369. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15633` → after: `L15633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15633) · [Before (L15633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15633)

```diff
-             ee.category
+             kk.category
```

#### 1370. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15637` → after: `L15637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15637) · [Before (L15637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15637)

```diff
-             Ne("near")
+             jk("near")
```

#### 1371. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15640` → after: `L15640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15640) · [Before (L15640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15640)

```diff
-             Wd(ee.square)
+             KI(kk.square)
```

#### 1372. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15643)

```diff
-             Me
+             rk
```

#### 1373. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15645` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15645) · [Before (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15645)

```diff
-             qe
+             Yk
```

#### 1374. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15648` → after: `L15648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15648) · [Before (L15648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15648)

```diff
-             Ne("in 100 minutes of play")
+             jk("in 100 minutes of play")
```

#### 1375. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15652` → after: `L15652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15652) · [Before (L15652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15652)

```diff
-             zd(Pe, !1)
+             nI(Rk, !1)
```

#### 1376. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15654` → after: `L15654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15654) · [Before (L15654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15654)

```diff
-               jd(Me, 1)
+               SI(rk, 1)
```

#### 1377. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15657` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15657) · [Before (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15657)

```diff
-               Ne("of 100")
+               jk("of 100")
```

#### 1378. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15660` → after: `L15660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15660) · [Before (L15660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15660)

```diff
-             Ne("Busiest place")
+             jk("Busiest place")
```

#### 1379. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15663) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15663)

```diff
-             Me
+             rk
```

#### 1380. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15667` → after: `L15667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15667) · [Before (L15667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15667)

```diff
-             zd(ee.square)
+             nI(kk.square)
```

#### 1381. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15669) · [Before (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15669)

```diff
-             Ne("with")
+             jk("with")
```

#### 1382. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15672) · [Before (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15672)

```diff
-             qe
+             Yk
```

#### 1383. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15675` → after: `L15675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15675) · [Before (L15675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15675)

```diff
-             Ne("of every 100 minutes played")
+             jk("of every 100 minutes played")
```

#### 1384. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15678` → after: `L15678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15678) · [Before (L15678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15678)

```diff
-             0 === ye.length ? "" : `; ${Ne("next busiest")}: ${ye.join(", ")}`
+             0 === Qk.length ? "" : `; ${jk("next busiest")}: ${Qk.join(", ")}`
```

#### 1385. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15682) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15682)

```diff
-             Me
+             rk
```

#### 1386. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15684` → after: `L15684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15684) · [Before (L15684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15684)

```diff
-             (0, fy.h)(qe)
+             (0, hQ.h)(Yk)
```

#### 1387. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15687` → after: `L15687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15687) · [Before (L15687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15687)

```diff
-             0 === Pe ? ` ${Ne("players")}` : ""
+             0 === Rk ? ` ${jk("players")}` : ""
```

#### 1388. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15691` → after: `L15691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15691) · [Before (L15691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15691)

```diff
-             Ne("Players per")
+             jk("Players per")
```

#### 1389. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15694` → after: `L15694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15694) · [Before (L15694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15694)

```diff
-             ee.eventType
+             kk.eventType
```

#### 1390. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15697` → after: `L15697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15697) · [Before (L15697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15697)

```diff
-             Ne("event")
+             jk("event")
```

#### 1391. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15701` → after: `L15701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15701) · [Before (L15701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15701)

```diff
-             Ne("Players at each")
+             jk("Players at each")
```

#### 1392. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15704` → after: `L15704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15704) · [Before (L15704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15704)

```diff
-             ee.eventType
+             kk.eventType
```

#### 1393. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15707` → after: `L15707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15707) · [Before (L15707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15707)

```diff
-             Kd(ye.from, ye.to)
+             qI(Qk.from, Qk.to)
```

#### 1394. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15710` → after: `L15710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15710) · [Before (L15710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15710)

```diff
-             ye.isOrLater ? ` ${Ne("or later")}` : ""
+             Qk.isOrLater ? ` ${jk("or later")}` : ""
```

#### 1395. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15713` → after: `L15713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15713) · [Before (L15713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15713)

```diff
-             Ne("loses the most")
+             jk("loses the most")
```

#### 1396. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15715` → after: `L15715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15715) · [Before (L15715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15715)

```diff
-             (0, fy.h)(ye.fromPlayers)
+             (0, hQ.h)(Qk.fromPlayers)
```

#### 1397. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15718` → after: `L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15718) · [Before (L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15718)

```diff
-             (0, fy.h)(ye.reached)
+             (0, hQ.h)(Qk.reached)
```

#### 1398. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15721` → after: `L15721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15721) · [Before (L15721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15721)

```diff
-             Ne("players")
+             jk("players")
```

#### 1399. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15725` → after: `L15725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15725) · [Before (L15725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15725)

```diff
-             qe
+             Yk
```

#### 1400. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15727` → after: `L15727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15727) · [Before (L15727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15727)

```diff
-             Pe.join(", ")
+             Rk.join(", ")
```

#### 1401. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15730` → after: `L15730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15730) · [Before (L15730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15730)

```diff
-             ee.hasMore ? ", \u2026" : ""
+             kk.hasMore ? ", \u2026" : ""
```

#### 1402. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15733` → after: `L15733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15733) · [Before (L15733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15733)

```diff
-             Ye
+             wk
```

#### 1403. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15737` → after: `L15737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15737) · [Before (L15737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15737)

```diff
-             qe
+             Yk
```

#### 1404. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15740` → after: `L15740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15740) · [Before (L15740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15740)

```diff
-             Ne("This line, first inside")
+             jk("This line, first inside")
```

#### 1405. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15743` → after: `L15743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15743) · [Before (L15743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15743)

```diff
-             Ne("would log it")
+             jk("would log it")
```

#### 1406. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15746` → after: `L15746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15746) · [Before (L15746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15746)

```diff
-             Ne("between minute")
+             jk("between minute")
```

#### 1407. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15749` → after: `L15749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15749) · [Before (L15749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15749)

```diff
-             ee.minute - 1
+             kk.minute - 1
```

#### 1408. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15752` → after: `L15752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15752) · [Before (L15752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15752)

```diff
-             Ne("and")
+             jk("and")
```

#### 1409. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15755` → after: `L15755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15755) · [Before (L15755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15755)

```diff
-             ee.minute
+             kk.minute
```

#### 1410. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15759` → after: `L15759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15759) · [Before (L15759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15759)

```diff
-             Ne("Minute")
+             jk("Minute")
```

#### 1411. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15762` → after: `L15762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15762) · [Before (L15762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15762)

```diff
-             ee.minute
+             kk.minute
```

#### 1412. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15766` → after: `L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15766) · [Before (L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15766)

```diff
-             ee.ended
+             kk.ended
```

#### 1413. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15769` → after: `L15769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15769) · [Before (L15769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15769)

```diff
-             Ne("in 100 plays end")
+             jk("in 100 plays end")
```

#### 1414. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15772` → after: `L15772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15772) · [Before (L15772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15772)

```diff
-             Me
+             rk
```

#### 1415. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15774` → after: `L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15774) · [Before (L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15774)

```diff
-             Ne("most games")
+             jk("most games")
```

#### 1416. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15776` → after: `L15776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15776) · [Before (L15776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15776)

```diff
-             ee.typicalEnded
+             kk.typicalEnded
```

#### 1417. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15779` → after: `L15779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15779) · [Before (L15779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15779)

```diff
-             ee.ended
+             kk.ended
```

#### 1418. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15782` → after: `L15782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15782) · [Before (L15782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15782)

```diff
-             Ne("of every 100 sessions end")
+             jk("of every 100 sessions end")
```

#### 1419. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15785` → after: `L15785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15785) · [Before (L15785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15785)

```diff
-             Me
+             rk
```

#### 1420. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15788` → after: `L15788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15788) · [Before (L15788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15788)

```diff
-             Ne("in a typical Bloxd game")
+             jk("in a typical Bloxd game")
```

#### 1421. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15790` → after: `L15790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15790) · [Before (L15790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15790)

```diff
-             ee.typicalEnded
+             kk.typicalEnded
```

#### 1422. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15793` → after: `L15793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15793) · [Before (L15793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15793)

```diff
-             Ne("do")
+             jk("do")
```

#### 1423. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15797` → after: `L15797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15797) · [Before (L15797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15797)

```diff
-             Ne("Only")
+             jk("Only")
```

#### 1424. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15800` → after: `L15800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15800) · [Before (L15800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15800)

```diff
-             (0, fy.h)(ee.fewPlayers)
+             (0, hQ.h)(kk.fewPlayers)
```

#### 1425. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15803` → after: `L15803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15803) · [Before (L15803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15803)

```diff
-             Ne("players this week, so this is a hint.")
+             jk("players this week, so this is a hint.")
```

#### 1426. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15807` → after: `L15807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15807) · [Before (L15807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15807)

```diff
-             Ne("Only")
+             jk("Only")
```

#### 1427. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15810` → after: `L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15810) · [Before (L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15810)

```diff
-             (0, fy.h)(ee.fewPlayers)
+             (0, hQ.h)(kk.fewPlayers)
```

#### 1428. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15813` → after: `L15813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15813) · [Before (L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15813)

```diff
-             Ne("players this week, so this is a hint:")
+             jk("players this week, so this is a hint:")
```

#### 1429. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15817` → after: `L15817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15817) · [Before (L15817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15817)

```diff
-             Ye
+             wk
```

#### 1430. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15820` → after: `L15820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15820) · [Before (L15820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15820)

```diff
-             qe
+             Yk
```

#### 1431. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15822` → after: `L15822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15822) · [Before (L15822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15822)

```diff
-           `,...ye]:[Ye,...Me.parts]}}function pd(ee,Pe){var Ne,Me;const qe=null!==(Ne=null===(Me=ee.stats)||void 0===Me?void 0:Me.rankingWindow.uniquePlayers)&&void 0!==Ne?Ne:0;return ee.heatmaps.flatMap((Ne=>Ne.events.flatMap((Me=>{if(!GQ(Me.eventType)||null!==(0,Fl.g)(Me.eventT … [truncated]
+           `,...Qk]:[wk,...rk.parts]}}function HI(kk,Rk){var jk,rk;const Yk=null!==(jk=null===(rk=kk.stats)||void 0===rk?void 0:rk.rankingWindow.uniquePlayers)&&void 0!==jk?jk:0;return kk.heatmaps.flatMap((jk=>jk.events.flatMap((rk=>{if(!iU(rk.eventType)||null!==(0,Sc.l)(rk.eventT … [truncated]
```

#### 1432. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15824` → after: `L15824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15824) · [Before (L15824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15824)

```diff
-             Me.eventType
+             rk.eventType
```

#### 1433. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15826` → after: `L15826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15826) · [Before (L15826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15826)

```diff
-             Me.eventValue
+             rk.eventValue
```

#### 1434. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15828` → after: `L15828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15828) · [Before (L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15828)

```diff
-           `,selection:md(Ne,Me),score:(te.count/Ye-ed)*qe}]}))))}function Ad(ee){var Pe,Ne;if((null!==(Pe=null===(Ne=ee.stats)||void 0===Ne?void 0:Ne.rankingWindow.uniquePlayers)&&void 0!==Pe?Pe:0)<BX)return[];const Me=Ld(ee,nL(ee),BX),qe=hd(ee,BX);return[...null===Me?[]:[Me],... … [truncated]
+           `,selection:CI(jk,rk),score:(Tk.count/wk-OB)*Yk}]}))))}function ZI(kk){var Rk,jk;if((null!==(Rk=null===(jk=kk.stats)||void 0===jk?void 0:jk.rankingWindow.uniquePlayers)&&void 0!==Rk?Rk:0)<VB)return[];const rk=AI(kk,tE(kk),VB),Yk=EI(kk,VB);return[...null===rk?[]:[rk],... … [truncated]
```

#### 1435. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15830` → after: `L15830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15830) · [Before (L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15830)

```diff
-             Pe[Ne - 1]
+             Rk[jk - 1]
```

#### 1436. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15833` → after: `L15833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15833) · [Before (L15833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15833)

```diff
-             ee
+             kk
```

#### 1437. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15835` → after: `L15835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15835) · [Before (L15835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15835)

```diff
-           `])).some((ee=>wd.test(ee)))&&!Pe.some((ee=>Ed.test(ee)))}(Sl(ee.to))&&ee.players>=Ud&&ee.players>=ee.fromPlayers*nd));if(1!==qe.length)return null;const[ye]=qe;return{step:Pe.from,fromPlayers:ye.fromPlayers,event:Sl(ye.to),players:ye.players}}function gd(ee){return ee. … [truncated]
+           `])).some((kk=>XI.test(kk)))&&!Rk.some((kk=>xI.test(kk)))}(qc(kk.to))&&kk.players>=tI&&kk.players>=kk.fromPlayers*oI));if(1!==Yk.length)return null;const[Qk]=Yk;return{step:Rk.from,fromPlayers:Qk.fromPlayers,event:qc(Qk.to),players:Qk.players}}function vI(kk){return kk. … [truncated]
```

#### 1438. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15837-L15838` → after: `L15837-L15838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15837-L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15837-L15838) · [Before (L15837-L15838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15837-L15838)

```diff
-             Ye.params[qe]
-           })`;return MR(ye,Ye.callback,Ye.params[Pe],Ne,te,Me)}}function MV(ee){return Pe=>{const Ne=tR(Pe,[]);return null!==Ne&&ee.test(Ne.code)?Ne:null}}const qV=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),yV=new Set(["e … [truncated]
+             wk.params[Yk]
+           })`;return jC(Qk,wk.callback,wk.params[Rk],jk,Tk,rk)}}function MI(kk){return Rk=>{const jk=wC(Rk,[]);return null!==jk&&kk.test(jk.code)?jk:null}}const kd=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Rd=new Set(["e … [truncated]
```

#### 1439. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15840` → after: `L15840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15840) · [Before (L15840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15840)

```diff
-             Pe("and")
+             Rk("and")
```

#### 1440. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15844` → after: `L15844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15844) · [Before (L15844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15844)

```diff
-             ee
+             kk
```

#### 1441. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15847` → after: `L15847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15847) · [Before (L15847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15847)

```diff
-             Pe
+             Rk
```

#### 1442. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15849` → after: `L15849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15849) · [Before (L15849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15849)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function kV(ee,Pe){return ee.filter((ee=>ee.fromPlayers>=Math.max(VV,Pe*FV)&&1-ee.reached/ee.fromPlayers>dV)).sort(((ee,Pe)=>ee.reached/ee.fromPlayers-Pe.reached/Pe.fromPlayers||Pe.fromPlayers-Pe.reached-(ee.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function nd(kk,Rk){return kk.filter((kk=>kk.fromPlayers>=Math.max(Dd,Rk*bd)&&1-kk.reached/kk.fromPlayers>Ld)).sort(((kk,Rk)=>kk.reached/kk.fromPlayers-Rk.reached/Rk.fromPlayers||Rk.fromPlayers-Rk.reached-(kk.fro … [truncated]
```

#### 1443. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15851` → after: `L15851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15851) · [Before (L15851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15851)

```diff
-             le.from.split(" / ").slice(0, -1).join(" / ")
+             ck.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1444. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15853` → after: `L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15853) · [Before (L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15853)

```diff
-             ee.type
+             kk.type
```

#### 1445. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15855` → after: `L15855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15855) · [Before (L15855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15855)

```diff
-           `,Me=null!==(Ye=ye.get(Ne))&&void 0!==Ye?Ye:{steps:[],firstPlayers:0,lastFrom:le.from,lastNumber:-1/0};Me.steps.push({from:zV(le.from),to:zV(le.to),fromPlayers:le.fromPlayers,reached:le.players,isEnd:!1}),Me.firstPlayers=Math.max(Me.firstPlayers,le.fromPlayers),Pe.to>Me … [truncated]
+           `,rk=null!==(wk=Qk.get(jk))&&void 0!==wk?wk:{steps:[],firstPlayers:0,lastFrom:ck.from,lastNumber:-1/0};rk.steps.push({from:Sd(ck.from),to:Sd(ck.to),fromPlayers:ck.fromPlayers,reached:ck.players,isEnd:!1}),rk.firstPlayers=Math.max(rk.firstPlayers,ck.fromPlayers),Rk.to>rk … [truncated]
```

#### 1446. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15857` → after: `L15857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15857) · [Before (L15857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15857)

```diff
-             Pe.type
+             Rk.type
```

#### 1447. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15860` → after: `L15860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15860) · [Before (L15860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15860)

```diff
-             Pe.value
+             Rk.value
```

#### 1448. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15862-L15863` → after: `L15862-L15863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15862-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15862-L15863) · [Before (L15862-L15863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15862-L15863)

```diff
-           `)})),Ne=void 0===ee?le.steps:[...le.steps,{from:zV(ee.from),to:zV(ee.to),fromPlayers:ee.fromPlayers,reached:ee.players,isEnd:!0}];Ne.length>=XV&&le.firstPlayers>=Pe&&(null===te||le.firstPlayers>te.firstPlayers)&&(te={steps:Ne,firstPlayers:le.firstPlayers})}return te}(e … [truncated]
-             Pe.toLocaleString("en-US")
+           `)})),jk=void 0===kk?ck.steps:[...ck.steps,{from:Sd(kk.from),to:Sd(kk.to),fromPlayers:kk.fromPlayers,reached:kk.players,isEnd:!0}];jk.length>=Gd&&ck.firstPlayers>=Rk&&(null===Tk||ck.firstPlayers>Tk.firstPlayers)&&(Tk={steps:jk,firstPlayers:ck.firstPlayers})}return Tk}(k … [truncated]
+             Rk.toLocaleString("en-US")
```

#### 1449. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15865` → after: `L15865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15865) · [Before (L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15865)

```diff
-             Pe
+             Rk
```

#### 1450. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15868` → after: `L15868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15868) · [Before (L15868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15868)

```diff
-             Ne(ee.fromPlayers)
+             jk(kk.fromPlayers)
```

#### 1451. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15871-L15872` → after: `L15871-L15872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15871-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15871-L15872) · [Before (L15871-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15871-L15872)

```diff
-             Ne(ee.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,Iy.h)(Pe,Me,(0,Iy.m)("\\d,.")).length>0}(ee,Ne))).slice(0,"young"===Me?0:Rm(Me)?jV:ZV)}function wV(ee,Pe,Ne,Me){const qe=Rm(Ne),ye=Pe[0]===ee.steps[0],Ye=Me(ye?"Hardest steps":"Next hardest steps"),te="week"===ee.since?Me("past week") … [truncated]
+             jk(kk.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,gQ.e)(Rk,rk,(0,gQ.i)("\\d,.")).length>0}(kk,jk))).slice(0,"young"===rk?0:AG(rk)?dd:Id)}function td(kk,Rk,jk,rk){const Yk=AG(jk),Qk=Rk[0]===kk.steps[0],wk=rk(Qk?"Hardest steps":"Next hardest steps"),Tk="week"===kk.since?rk("past week") … [truncated]
```

#### 1452. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15874` → after: `L15874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15874) · [Before (L15874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15874)

```diff
-             Ye
+             wk
```

#### 1453. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15876` → after: `L15876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15876) · [Before (L15876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15876)

```diff
-             te
+             Tk
```

#### 1454. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15879` → after: `L15879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15879) · [Before (L15879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15879)

```diff
-             Me("get to")
+             rk("get to")
```

#### 1455. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15882` → after: `L15882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15882) · [Before (L15882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15882)

```diff
-             Pe.to
+             Rk.to
```

#### 1456. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15886` → after: `L15886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15886) · [Before (L15886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15886)

```diff
-             ee.isFew ? `${(0,fy.h)(ye)} ${Me("of the")} ${(0,fy.h)(Pe.fromPlayers)}` : `${Ye=ye,te=Pe.fromPlayers,String(Ye>0?Math.max(1,Math.round(Ye/te*100)):0)} ${Me("in 100")}`
+             kk.isFew ? `${(0,hQ.h)(Qk)} ${rk("of the")} ${(0,hQ.h)(Rk.fromPlayers)}` : `${wk=Qk,Tk=Rk.fromPlayers,String(wk>0?Math.max(1,Math.round(wk/Tk*100)):0)} ${rk("in 100")}`
```

#### 1457. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15889` → after: `L15889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15889) · [Before (L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15889)

```diff
-             Me("players who get to")
+             rk("players who get to")
```

#### 1458. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15892` → after: `L15892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15892) · [Before (L15892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15892)

```diff
-             Pe.from
+             Rk.from
```

#### 1459. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15895` → after: `L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15895) · [Before (L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15895)

```diff
-             Me("don't")
+             rk("don't")
```

#### 1460. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15898` → after: `L15898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15898) · [Before (L15898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15898)

```diff
-             qe
+             Yk
```

#### 1461. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15902` → after: `L15902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15902) · [Before (L15902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15902)

```diff
-             Math.round(ye / Pe.fromPlayers * 100)
+             Math.round(Qk / Rk.fromPlayers * 100)
```

#### 1462. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15905` → after: `L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15905) · [Before (L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15905)

```diff
-             (0, fy.h)(Pe.fromPlayers)
+             (0, hQ.h)(Rk.fromPlayers)
```

#### 1463. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15908` → after: `L15908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15908) · [Before (L15908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15908)

```diff
-             (0, fy.h)(Pe.reached)
+             (0, hQ.h)(Rk.reached)
```

#### 1464. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15911` → after: `L15911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15911) · [Before (L15911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15911)

```diff
-             Me("players")
+             rk("players")
```

#### 1465. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15913` → after: `L15913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15913) · [Before (L15913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15913)

```diff
-               se
+               yk
```

#### 1466. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15916-L15917` → after: `L15916-L15917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15916-L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15916-L15917) · [Before (L15916-L15917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15916-L15917)

```diff
-               Me("get no further")
-             }) `,le]}}))}}const EV=10,TV=.25,oV=.9,gV=20,GV=.15,rV=5,BV=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,CV=3,fV=3,IV=2,iV=5,OV=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               rk("get no further")
+             }) `,ck]}}))}}const Xd=10,xd=.25,Jd=.9,Nd=20,vd=.15,fd=5,Vd=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,sd=3,ud=3,Pd=2,md=5,hd=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15919` → after: `L15919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15919) · [Before (L15919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15919)

```diff
-             ee.eventType
+             kk.eventType
```

#### 1468. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15922` → after: `L15922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15922) · [Before (L15922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15922)

```diff
-             Ne
+             jk
```

#### 1469. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15924` → after: `L15924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15924) · [Before (L15924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15924)

```diff
-           `))})))return null;const Pe=Object.fromEntries(ee.values.map((ee=>{let{value:Pe,players:Ne}=ee;return[Pe,Ne]}))),Ne=KR({[ee.gameCategory]:{[ee.eventType]:Pe}},rV)[0];if(void 0===Ne)return null;const Me=Ne.steps.filter((ee=>ee.from.players>=rV&&1-ee.share>GV)).sort(((ee, … [truncated]
+           `))})))return null;const Rk=Object.fromEntries(kk.values.map((kk=>{let{value:Rk,players:jk}=kk;return[Rk,jk]}))),jk=nC({[kk.gameCategory]:{[kk.eventType]:Rk}},fd)[0];if(void 0===jk)return null;const rk=jk.steps.filter((kk=>kk.from.players>=fd&&1-kk.share>vd)).sort(((kk, … [truncated]
```

#### 1470. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15926` → after: `L15926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15926) · [Before (L15926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15926)

```diff
-             he
+             Lk
```

#### 1471. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15928` → after: `L15928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15928) · [Before (L15928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15928)

```diff
-             ue
+             Dk
```

#### 1472. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15930` → after: `L15930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15930) · [Before (L15930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15930)

```diff
-           `);var he,ue;const He="numbers"===Qe.kind?"eventValues":"spot"===Qe.kind?"heatmap":"playersPerEvent";return[{name:me,eventType:Pe.eventType,players:te,names:bV(Pe.eventType,Pe.values.map((ee=>{let{value:Pe}=ee;return Pe}))),valueKeys:Pe.values.flatMap((ee=>{let{value:Pe … [truncated]
+           `);var Lk,Dk;const bk="numbers"===Uk.kind?"eventValues":"spot"===Uk.kind?"heatmap":"playersPerEvent";return[{name:Gk,eventType:Rk.eventType,players:Tk,names:Wd(Rk.eventType,Rk.values.map((kk=>{let{value:Rk}=kk;return Rk}))),valueKeys:Rk.values.flatMap((kk=>{let{value:Rk … [truncated]
```

#### 1473. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15932` → after: `L15932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15932) · [Before (L15932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15932)

```diff
-             (0, fy.G)(Pe)
+             (0, hQ.F)(Rk)
```

#### 1474. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15934` → after: `L15934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15934) · [Before (L15934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15934)

```diff
-           `;return ee.names.some((ee=>{const Pe=(0,fy.G)(ee);return""!==Pe&&(Ne.includes(`
+           `;return kk.names.some((kk=>{const Rk=(0,hQ.F)(kk);return""!==Rk&&(jk.includes(`
```

#### 1475. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15936` → after: `L15936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15936) · [Before (L15936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15936)

```diff
-             Pe
+             Rk
```

#### 1476. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15940` → after: `L15940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15940) · [Before (L15940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15940)

```diff
-             Pe
+             Rk
```

#### 1477. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15944` → after: `L15944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15944) · [Before (L15944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15944)

```diff
-             Pe
+             Rk
```

#### 1478. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15946` → after: `L15946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15946) · [Before (L15946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15946)

```diff
-           es `))}))}function MF(ee,Pe){const Ne=ee.valueKeys.length<=Pe.valueKeys.length?ee:Pe,Me=new Set(Ne===ee?Pe.valueKeys:ee.valueKeys),qe=Ne.valueKeys.filter((ee=>Me.has(ee))).length;return qe>0&&2*qe>=Ne.valueKeys.length}function qF(ee,Pe,Ne){const Me="young"===Pe,qe={stat … [truncated]
+           es `))}))}function Rl(kk,Rk){const jk=kk.valueKeys.length<=Rk.valueKeys.length?kk:Rk,rk=new Set(jk===kk?Rk.valueKeys:kk.valueKeys),Yk=jk.valueKeys.filter((kk=>rk.has(kk))).length;return Yk>0&&2*Yk>=jk.valueKeys.length}function jl(kk,Rk,jk){const rk="young"===Rk,Yk={stat … [truncated]
```

#### 1479. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15948` → after: `L15948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15948) · [Before (L15948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15948)

```diff
-             yF(ee, Me, ye, Ne)
+             rl(kk, rk, Qk, jk)
```

#### 1480. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15952` → after: `L15952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15952) · [Before (L15952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15952)

```diff
-             (0, fy.h)(qe.players)
+             (0, hQ.h)(Yk.players)
```

#### 1481. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15955` → after: `L15955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15955) · [Before (L15955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15955)

```diff
-             Me("players so far")
+             rk("players so far")
```

#### 1482. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15959` → after: `L15959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15959) · [Before (L15959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15959)

```diff
-             (0, fy.h)(qe.players)
+             (0, hQ.h)(Yk.players)
```

#### 1483. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15962` → after: `L15962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15962) · [Before (L15962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15962)

```diff
-             Me("players sent it")
+             rk("players sent it")
```

#### 1484. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15965` → after: `L15965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15965) · [Before (L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15965)

```diff
-             Ne
+             jk
```

#### 1485. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15969` → after: `L15969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15969) · [Before (L15969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15969)

```diff
-             qe
+             Yk
```

#### 1486. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15971` → after: `L15971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15971) · [Before (L15971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15971)

```diff
-             (0, fy.h)(ye)
+             (0, hQ.h)(Qk)
```

#### 1487. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15974` → after: `L15974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15974) · [Before (L15974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15974)

```diff
-             0 === Ne || Pe ? ` ${Me("players")}` : ""
+             0 === jk || Rk ? ` ${rk("players")}` : ""
```

#### 1488. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15978` → after: `L15978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15978) · [Before (L15978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15978)

```diff
-             ee.join(", ")
+             kk.join(", ")
```

#### 1489. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15981` → after: `L15981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15981) · [Before (L15981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15981)

```diff
-             qe.hasMore ? ", \u2026" : ""
+             Yk.hasMore ? ", \u2026" : ""
```

#### 1490. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15985` → after: `L15985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15985) · [Before (L15985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15985)

```diff
-             ye
+             Qk
```

#### 1491. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15987` → after: `L15987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15987) · [Before (L15987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15987)

```diff
-             Ne
+             jk
```

#### 1492. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15990` → after: `L15990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15990) · [Before (L15990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15990)

```diff
-             ye
+             Qk
```

#### 1493. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15992` → after: `L15992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15992) · [Before (L15992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15992)

```diff
-               Ne
+               jk
```

#### 1494. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15995` → after: `L15995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15995) · [Before (L15995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15995)

```diff
-               qe.isFirstAndLast ? "" : `, ${Me("most first")}`
+               Yk.isFirstAndLast ? "" : `, ${rk("most first")}`
```

#### 1495. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L15998` → after: `L15998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R15998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L15998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L15998) · [Before (L15998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L15998)

```diff
-             qe.to
+             Yk.to
```

#### 1496. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16001` → after: `L16001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16001) · [Before (L16001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16001)

```diff
-             Me("or later")
+             rk("or later")
```

#### 1497. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16005` → after: `L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16005) · [Before (L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16005)

```diff
-             (0, fy.h)(qe.fromPlayers)
+             (0, hQ.h)(Yk.fromPlayers)
```

#### 1498. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16008` → after: `L16008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16008) · [Before (L16008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16008)

```diff
-             Me("players got to")
+             rk("players got to")
```

#### 1499. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16011` → after: `L16011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16011) · [Before (L16011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16011)

```diff
-             qe.from
+             Yk.from
```

#### 1500. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16013` → after: `L16013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16013) · [Before (L16013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16013)

```diff
-             Me("only")
+             rk("only")
```

#### 1501. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16016` → after: `L16016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16016) · [Before (L16016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16016)

```diff
-             (0, fy.h)(qe.reached)
+             (0, hQ.h)(Yk.reached)
```

#### 1502. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16019` → after: `L16019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16019) · [Before (L16019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16019)

```diff
-             Me("got to")
+             rk("got to")
```

#### 1503. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16022` → after: `L16022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16022) · [Before (L16022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16022)

```diff
-             ee
+             kk
```

#### 1504. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16024` → after: `L16024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16024) · [Before (L16024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16024)

```diff
-             Ne
+             jk
```

#### 1505. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16027` → after: `L16027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16027) · [Before (L16027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16027)

```diff
-             qe.from
+             Yk.from
```

#### 1506. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16030` → after: `L16030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16030) · [Before (L16030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16030)

```diff
-             ee
+             kk
```

#### 1507. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16033` → after: `L16033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16033) · [Before (L16033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16033)

```diff
-             Me("loses the most")
+             rk("loses the most")
```

#### 1508. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16035` → after: `L16035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16035) · [Before (L16035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16035)

```diff
-             (0, fy.h)(qe.fromPlayers)
+             (0, hQ.h)(Yk.fromPlayers)
```

#### 1509. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16038` → after: `L16038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16038) · [Before (L16038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16038)

```diff
-             (0, fy.h)(qe.reached)
+             (0, hQ.h)(Yk.reached)
```

#### 1510. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16041` → after: `L16041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16041) · [Before (L16041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16041)

```diff
-             Me("players")
+             rk("players")
```

#### 1511. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16043` → after: `L16043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16043) · [Before (L16043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16043)

```diff
-             Ne
+             jk
```

#### 1512. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16045` → after: `L16045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16045) · [Before (L16045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16045)

```diff
-             Me("few players")
+             rk("few players")
```

#### 1513. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16049` → after: `L16049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16049) · [Before (L16049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16049)

```diff
-             Me("the usual number is about")
+             rk("the usual number is about")
```

#### 1514. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16052` → after: `L16052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16052) · [Before (L16052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16052)

```diff
-             yy(qe.median)
+             wQ(Yk.median)
```

#### 1515. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16054` → after: `L16054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16054) · [Before (L16054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16054)

```diff
-             Me("this week")
+             rk("this week")
```

#### 1516. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16057` → after: `L16057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16057) · [Before (L16057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16057)

```diff
-             Me("the middle number this week is")
+             rk("the middle number this week is")
```

#### 1517. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16060` → after: `L16060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16060) · [Before (L16060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16060)

```diff
-             yy(qe.median)
+             wQ(Yk.median)
```

#### 1518. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16062` → after: `L16062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16062) · [Before (L16062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16062)

```diff
-             Me("and half are between")
+             rk("and half are between")
```

#### 1519. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16065` → after: `L16065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16065) · [Before (L16065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16065)

```diff
-             yy(qe.p25)
+             wQ(Yk.p25)
```

#### 1520. `bundles/bloxd.io/chunks/js/122.js` (Changed code · before: `L16068` → after: `L16068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260R16068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-c79517fe22d4647e1e2ba41db793af703387564925393bb274c2b2547c0a3260) · [After (L16068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/122.js#L16068) · [Before (L16068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/122.js#L16068)

```diff
-             Me("and")
+             rk("and")
```
