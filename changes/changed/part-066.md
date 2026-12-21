# Changed — Bundle Modifications Report (Part 066 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `66 / 77` (**372** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 065](part-065.md) · [Part 067 →](part-067.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1099 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4641` → after: `L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4792) · [Before (L4641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4641)

```diff
-           footprintPeakMiB: Number((0, Mt.f)(Pe))
+           footprintPeakMiB: Number((0, AU.h)(mE))
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4659-L4661` → after: `L4810-L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4810-L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4810-L4812) · [Before (L4659-L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4659-L4661)

```diff
-         memoryMiB: Number((0, Mt.f)(Me.memoryBytes)),
-         initialMiB: Number((0, Mt.f)(Me.initialBytes)),
-         upFrontMiB: Number((0, Mt.f)(Me.grownBytes.upFront)),
+         memoryMiB: Number((0, AU.h)(uE.memoryBytes)),
+         initialMiB: Number((0, AU.h)(uE.initialBytes)),
+         upFrontMiB: Number((0, AU.h)(uE.grownBytes.upFront)),
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4663` → after: `L4814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4814) · [Before (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4663)

```diff
-         onDemandMiB: Number((0, Mt.f)(Me.grownBytes.onDemand + Me.grownBytes.onDemandInFrame)),
+         onDemandMiB: Number((0, AU.h)(uE.grownBytes.onDemand + uE.grownBytes.onDemandInFrame)),
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4671` → after: `L4822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4822) · [Before (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4671)

```diff
-       const Pe = (0, Nt.d)();
+       const mE = (0, eU.e)();
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4678` → after: `L4829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4829) · [Before (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4678)

```diff
-         const qe = null !== Ne && void 0 !== Ne ? Ne : ee();
+         const OE = null !== XE && void 0 !== XE ? XE : EE();
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4684` → after: `L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4835) · [Before (L4684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4684)

```diff
-           const Ye = Math.max(parseInt(null !== (Pe = null === (Ne = /\bVersion\/(\d+)/.exec(ee)) || void 0 === Ne ? void 0 : Ne[1]) && void 0 !== Pe ? Pe : "0", 10), parseInt(null !== (Me = null === (qe = /\bOS (\d+)_/.exec(ee)) || void 0 === qe ? void 0 : qe[1]) && void 0 !== M … [truncated]
+           const lE = Math.max(parseInt(null !== (mE = null === (XE = /\bVersion\/(\d+)/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : "0", 10), parseInt(null !== (uE = null === (OE = /\bOS (\d+)_/.exec(EE)) || void 0 === OE ? void 0 : OE[1]) && void 0 !== u … [truncated]
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4689` → after: `L4840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4840) · [Before (L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4689)

```diff
-           console.info(`[bloxd-wasm-client] model worker memory (${Pe}) ${JSON.stringify(Ne)}`), (0, Xe.logClientMeasurement)("model_worker_memory", Ne, {
+           console.info(`[bloxd-wasm-client] model worker memory (${mE}) ${JSON.stringify(XE)}`), (0, oE.logClientMeasurement)("model_worker_memory", XE, {
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4697-L4700` → after: `L4848-L5125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4848-L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4848-L5125) · [Before (L4697-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4697-L4700)

```diff
-     var Lt = Ne(6997),
-       mt = Ne(41645),
-       ht = Ne(44027);
-     const ut = qM.kb + 1,
+     var zU = XE(6980),
+       QU = XE(41587),
+       SU = XE(7615),
+       iU = XE(12701);
+     const sU = {
+       Empty: "all air",
+       OldGeneration: "an older store's mesh",
+       Waiting: "a newer mesh waiting",
+       KeptLast: "its last job failed"
+     };
+ 
+     function RU(EE) {
+       return Math.round(EE / 100) / 10
+     }
+ 
+     function BU(EE) {
+ ... (262 more added lines; see GitHub link above)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4708-L4710` → after: `L5133-L5135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5133-L5135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5133-L5135) · [Before (L4708-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4708-L4710)

```diff
-         for (let qe = qM.gb; qe + qM.kb <= Ne.length; qe += qM.kb) this.hold(Ne, qe, ee);
-         if (Ne.length >= qM.gb && Ne[0] > 0) {
-           const Pe = new Array(qM.kb).fill(0);
+         for (let OE = lu.ob; OE + lu.sb <= XE.length; OE += lu.sb) this.hold(XE, OE, EE);
+         if (XE.length >= lu.ob && XE[0] > 0) {
+           const mE = new Array(lu.sb).fill(0);
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4720` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5145) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4720)

```diff
-         for (let Me = Pe; Me < Pe + qM.kb; Me++) this.held.push(ee[Me]);
+         for (let uE = mE; uE < mE + lu.sb; uE++) this.held.push(EE[uE]);
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4726` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5151) · [Before (L4726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4726)

```diff
-           qe = (0, ht.g)(Me[ee + 1], Me[ee + 2], Me[ee + 3]),
+           OE = FU(uE[EE + 1], uE[EE + 2], uE[EE + 3]),
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4728` → after: `L5153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5153) · [Before (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4728)

```diff
-           Ye = Me[ee + qM.kb],
+           lE = uE[EE + lu.sb],
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4731` → after: `L5156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5156) · [Before (L4731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4731)

```diff
-           case qM.Ob.Edit:
+           case lu.Yb.Edit:
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4734-L4735` → after: `L5159-L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5159-L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5159-L5160) · [Before (L4734-L4735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4734-L4735)

```diff
-           case qM.Ob.Sent:
-             this.latest.set(qe, ye), this.log.sent(qe, ye, te, le, se, null !== (Ne = this.unshown.get(qe)) && void 0 !== Ne ? Ne : ht.d, Ye);
+           case lu.Yb.Sent:
+             this.latest.set(OE, pE), this.log.sent(OE, pE, UE, DE, qE, null !== (XE = this.unshown.get(OE)) && void 0 !== XE ? XE : NU, lE);
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4737` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5162) · [Before (L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4737)

```diff
-           case qM.Ob.Done: {
+           case lu.Yb.Done: {
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4743` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5168) · [Before (L4743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4743)

```diff
-           case qM.Ob.Failed: {
+           case lu.Yb.Failed: {
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4748` → after: `L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5173) · [Before (L4748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4748)

```diff
-           case qM.Ob.Shown:
+           case lu.Yb.Shown:
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4751` → after: `L5176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5176) · [Before (L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4751)

```diff
-           case qM.Ob.Replaced:
+           case lu.Yb.Replaced:
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4754` → after: `L5179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5179) · [Before (L4754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4754)

```diff
-           case qM.Ob.Emptied: {
+           case lu.Yb.Emptied: {
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4762` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5187) · [Before (L4762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4762)

```diff
-           case qM.Ob.Stale:
+           case lu.Yb.Stale:
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4765` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5190) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4765)

```diff
-           case qM.Ob.Audit:
+           case lu.Yb.Audit:
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4769` → after: `L5194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5194) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4769)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${Me[ee]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${uE[EE]}`)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4781` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5206) · [Before (L4781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4781)

```diff
-     var Vt = Ne(6280);
+     var aU = XE(6297);
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4789` → after: `L5215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5215) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4789)

```diff
-         this.options = ee, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
+         this.options = EE, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool … [truncated]
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4793` → after: `L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5219) · [Before (L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4793)

```diff
-           if (ee === MM.ce.WorldgenSeed) {
+           if (EE === pu.fe.WorldgenSeed) {
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4804` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5230) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4804)

```diff
-           } else if (ee === MM.ce.Generate) {
+           } else if (EE === pu.fe.Generate) {
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4806-L4807` → after: `L5232-L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5232-L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5232-L5233) · [Before (L4806-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4806-L4807)

```diff
-           const ee = new DataView(Pe.buffer, Pe.byteOffset, MM.Vd),
-             Me = null !== (Ne = this.pool.pop()) && void 0 !== Ne ? Ne : new ArrayBuffer(8192);
+           const EE = new DataView(mE.buffer, mE.byteOffset, pu._d),
+             uE = null !== (XE = this.pool.pop()) && void 0 !== XE ? XE : new ArrayBuffer(8192);
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4822` → after: `L5248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5248) · [Before (L4822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4822)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, MM.$d.WorldgenStarted, 0, 0, Kt)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, pu.de.WorldgenStarted, 0, 0, OD)))
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4863` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5289) · [Before (L4863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4863)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", qe), this.lastLoss = `it did not start (${String(qe)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", OE), this.lastLoss = `it did not start (${String(OE)})`, void this.start()
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4877` → after: `L5303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5303) · [Before (L4877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4877)

```diff
-             ix: Me.d.ix
+             hI: uE.f.hI
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4880` → after: `L5306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5306) · [Before (L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4880)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", qe), this.lastLoss = `it could not be sent the module (${String(qe)})`, Ne.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", OE), this.lastLoss = `it could not be sent the module (${String(OE)})`, XE.terminate(), this.worker = null, void this.start()
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4882-L4883` → after: `L5308-L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5308-L5309) · [Before (L4882-L4883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4882-L4883)

```diff
-         this.watch = new Cy.j(Cy.h, (ee => {
-           this.lose((0, Cy.n)(ee), (() => {
+         this.watch = new Ol.i(Ol.e, (EE => {
+           this.lose((0, Ol.j)(EE), (() => {
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4894` → after: `L5320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5320) · [Before (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4894)

```diff
-               this.coreWaits = !1, this.options.write(0, MM.$d.WorldgenStarted, 0, 0, Kt);
+               this.coreWaits = !1, this.options.write(0, pu.de.WorldgenStarted, 0, 0, OD);
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4913` → after: `L5339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5339) · [Before (L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4913)

```diff
-             this.generated = !0, Pe.status !== MM.Cb.Trapped && (this.startsWithoutResult = 0), this.options.write(Pe.ticket, MM.$d.WorldgenResult, Pe.status, Pe.workerUs, new Uint8Array(Pe.bytes, 0, Pe.len)), this.recycle(Pe.bytes), Pe.spare && this.recycle(Pe.spare)
+             this.generated = !0, mE.status !== pu.Gb.Trapped && (this.startsWithoutResult = 0), this.options.write(mE.ticket, pu.de.WorldgenResult, mE.status, mE.workerUs, new Uint8Array(mE.bytes, 0, mE.len)), this.recycle(mE.bytes), mE.spare && this.recycle(mE.spare)
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4917` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5343) · [Before (L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4917)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${ee}`), this.lastLoss = ee, this.endWorker(), this.gone || (Pe ? Pe() : this.options.onWorkerLost(ee, this.generated), this.dropHeld(), this.held = null, this.options.write(0, MM.$d.WorldgenLost, MM.ge.Lost … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${EE}`), this.lastLoss = EE, this.endWorker(), this.gone || (mE ? mE() : this.options.onWorkerLost(EE, this.generated), this.dropHeld(), this.held = null, this.options.write(0, pu.de.WorldgenLost, pu.ie.Lost … [truncated]
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4920` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5346) · [Before (L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4920)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, MM.$d.WorldgenLost, MM.ge.Gone, 0, Kt)
+         this.gone = !0, this.dropHeld(), this.options.write(0, pu.de.WorldgenLost, pu.ie.Gone, 0, OD)
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4926-L4929` → after: `L5352-L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5352-L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5352-L5658) · [Before (L4926-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4926-L4929)

```diff
-       dropHeld() {
-         if (null !== this.held) {
-           for (const {
-               message: ee
+       dropHeld() {
+         if (null !== this.held) {
+           for (const {
+               message: EE
+             }
+             of this.held) "generate" === EE.type && this.recycle(EE.bytes);
+           this.held.length = 0
+         }
+       }
+       recycle(EE) {
+         this.pool.length < 16 && EE.byteLength > 0 && EE.byteLength <= 16384 && this.pool.push(EE)
+       }
+     }
+ 
+     function lD(EE) {
+       return "string" !== typeof EE || 2 !== EE.length && ":" !== EE[2] ? null : EE[0] + EE[1]
+ ... (291 more added lines; see GitHub link above)
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4931-L4932` → after: `L5660-L5670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5660-L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5660-L5670) · [Before (L4931-L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4931-L4932)

```diff
-             of this.held) "generate" === ee.type && this.recycle(ee.bytes);
-           this.held.length = 0
+           }
+           if (UE[4] !== OE) return {
+             reader: "inline",
+             frame: mq("inline", lE[0])
+           }
+         } else if (null !== qE) {
+           const EE = -1 !== RD(lE[0], "userscript") || -1 !== RD(lE[0], ".user.js");
+           return {
+             reader: EE ? "userscript" : "inline",
+             frame: mq(EE ? "userscript" : "eval", lE[0])
+           }
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4935-L4936` → after: `L5674-L5677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5674-L5677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5674-L5677) · [Before (L4935-L4936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4935-L4936)

```diff
-       recycle(ee) {
-         this.pool.length < 16 && ee.byteLength > 0 && ee.byteLength <= 16384 && this.pool.push(ee)
+       const UE = pE ? "own" : "unknown";
+       return {
+         reader: UE,
+         frame: UE
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4939-L4945` → after: `L5680-L5727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5680-L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5680-L5727) · [Before (L4939-L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4939-L4945)

```diff
-     var Wt = Ne(44043),
-       kt = Ne(53),
-       Dt = Ne(3429),
-       Jt = Ne(43752),
-       vt = Ne(44032),
-       pt = Ne(41470),
-       At = Ne(44034);
+ 
+     function uq(EE) {
+       return mE = ND(Xq(EE).reader, EE), PD(oD + mE);
+       var mE
+     }
+ 
+     function Oq(EE, mE) {
+       return XE = qq(mE), uE = Xq(EE).frame, PD(TD + XE + " " + uE);
+       var XE, uE
+     }
+     const pq = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;
+ 
+     function lq(EE) {
+       let mE = "",
+         XE = 0,
+         uE = 0;
+ ... (32 more added lines; see GitHub link above)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4969` → after: `L5751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5751) · [Before (L4969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4969)

```diff
-                 case MM.Ec.StackCheck:
+                 case pu.Bc.StackCheck:
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4971` → after: `L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5753) · [Before (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4971)

```diff
-                 case MM.Ec.ConfirmMesh:
+                 case pu.Bc.ConfirmMesh:
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4973` → after: `L5755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5755) · [Before (L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4973)

```diff
-                 case MM.Ec.IndexPassReplaced:
+                 case pu.Bc.IndexPassReplaced:
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4975` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5757) · [Before (L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4975)

```diff
-                 case MM.Ec.ProductSubChanged:
+                 case pu.Bc.ProductSubChanged:
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4977-L4979` → after: `L5759-L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5759-L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5759-L5761) · [Before (L4977-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4977-L4979)

```diff
-                 case MM.Ec.RenderStatus:
-                   return Pe.BQ();
-                 case MM.Ec.Held:
+                 case pu.Bc.RenderStatus:
+                   return mE.zq();
+                 case pu.Bc.Held:
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4981` → after: `L5763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5763) · [Before (L4981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4981)

```diff
-                 case MM.Ec.PlayerKilledSubs:
+                 case pu.Bc.PlayerKilledSubs:
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4983` → after: `L5765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5765) · [Before (L4983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4983)

```diff
-                 case MM.fb: {
+                 case pu.qb: {
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4985` → after: `L5767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5767) · [Before (L4985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4985)

```diff
-                   return null === Ne ? 0 : (0, Uy.o)(Uy.A, Uy.sb, [Ne, new Uy.e((0, Uy.J)(ee()), Me, qe)]).written
+                   return null === XE ? 0 : (0, rp.n)(rp.z, rp.lb, [XE, new rp.c((0, rp.J)(EE()), uE, OE)]).written
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4999` → after: `L5781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5781) · [Before (L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4999)

```diff
-         this.write = ee, this.flagsWritten = 0, this.written = (0, Uy.t)(null)
+         this.write = EE, this.flagsWritten = 0, this.written = (0, rp.r)(null)
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5007` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5789) · [Before (L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5007)

```diff
-         this.setFlags(Pe | MM.f.Ready)
+         this.setFlags(mE | pu.m.Ready)
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5014` → after: `L5796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5796) · [Before (L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5014)

```diff
-         0 !== Pe && this.write(MM.h.Flags, Pe, Pe) && (this.flagsWritten |= Pe)
+         0 !== mE && this.write(pu.s.Flags, mE, mE) && (this.flagsWritten |= mE)
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5017` → after: `L5799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5799) · [Before (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5017)

```diff
-         return this.write(MM.h.Flags, MM.f.OriginStackHit, MM.f.OriginStackHit)
+         return this.write(pu.s.Flags, pu.m.OriginStackHit, pu.m.OriginStackHit)
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5034` → after: `L5816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5816) · [Before (L5034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5034)

```diff
-     const Bt = ["length", 0, 1, "c", 4, 235, 2, "e", 204, 123, "d", 61, 172, !1, 246, null, void 0, 3, "w", "c3RhY2", "cw==", 95, 215, 86, "b", 10, "a", !0, 70, 105, 1e5, 256, 65537, 126, 100, 30, 179, 114, 124, 7, 5, 6, 68, 88, 18, "string", "stack", "name", 193, 25, 242, "__GLO … [truncated]
+     const Jq = ["length", 0, 1, !1, 2, void 0, null, 3, "u", "c3RhY2", "cw==", !0, 4, 5, 6, 77, 1e5, 33554432, 67108864, "a", 43, "f", "__GLOB", "AL__HE", "LPERS_", "_", "string", 46, "e", 82, "h", "stack", "name", 60, "s=", 45, 9, "b", "c", 63, 152, 129, 246, 39, "i", 10, 190, 1 … [truncated]
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5042-L5046` → after: `L5824-L5826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5824-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5824-L5826) · [Before (L5042-L5046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5042-L5046)

```diff
-       let Pe = arguments[Bt[0]] > Bt[2] && arguments[Bt[2]] !== Bt[16] ? arguments[Bt[2]] : (...ee) => (ee[Bt[0]] = Bt[1], "vcr04x" in Ct && function(...ee) {
-           ee[Bt[0]] = Bt[1]
-         }(), Bt[15]),
-         Ne = arguments[Bt[0]] > Bt[6] && arguments[Bt[6]] !== Bt[16] ? arguments[Bt[6]] : Bt[15],
-         Me = arguments[Bt[0]] > Bt[17] && arguments[Bt[17]] !== Bt[16] ? arguments[Bt[17]] : "";
+       let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : () => Jq[6],
+         XE = arguments[Jq[0]] > Jq[4] && arguments[Jq[4]] !== Jq[5] ? arguments[Jq[4]] : Jq[6],
+         uE = arguments[Jq[0]] > Jq[7] && arguments[Jq[7]] !== Jq[5] ? arguments[Jq[7]] : "";
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5048-L5053` → after: `L5828-L5833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5828-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5828-L5833) · [Before (L5048-L5053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5048-L5053)

```diff
-         ye = (Bt[1], Uy[Bt[18]])("RXJyb3" + Bt[85]),
-         Ye = (Bt[1], Uy[Bt[18]])(Bt[19] + "s="),
-         te = Uy[Bt[74]],
-         se = (Bt[1], Uy[Bt[18]])(Bt[19] + "tUcmFjZUxpbWl0"),
-         Qe = (Bt[1], Uy[Bt[18]])("bmF0aXZl"),
-         xe = [(Bt[1], Uy[Bt[18]])("bWFpbi5qcw=="), (Bt[1], Uy[Bt[18]])("aW5kZXguanM="), (Bt[1], Uy[Bt[18]])("dXNlcnNjcmlwdA=="), (Bt[1], Uy[Bt[18]])("Y29udGVudC5q" + Bt[20]), (Bt[1], Uy[Bt[18]])("b3B0aW9ucy5q" + Bt[20]), (Bt[1], Uy[Bt[18]])("cG9wdXAuanM="), (Bt[1], Uy[Bt[18]])("L … [truncated]
+         pE = (Jq[1], rp[Jq[8]])("RXJyb3" + Jq[107]),
+         lE = (Jq[1], rp[Jq[8]])(Jq[9] + Jq[34]),
+         UE = rp[Jq[110]],
+         qE = (Jq[1], rp[Jq[8]])(Jq[9] + "tUcmFjZUxpbWl0"),
+         CE = (Jq[1], rp[Jq[8]])("bmF0aXZl"),
+         IE = [(Jq[1], rp[Jq[8]])("bWFpbi5qcw=="), (Jq[1], rp[Jq[8]])("aW5kZXguanM="), (Jq[1], rp[Jq[8]])("dXNlcnNjcmlwdA=="), (Jq[1], rp[Jq[8]])("Y29udGVudC5q" + Jq[10]), (Jq[1], rp[Jq[8]])("b3B0aW9ucy5q" + Jq[10]), (Jq[1], rp[Jq[8]])("cG9wdXAuanM="), (Jq[1], rp[Jq[8]])("LnVzZXIu … [truncated]
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5055` → after: `L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5835) · [Before (L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5055)

```diff
-           let Pe = arguments[Bt[0]] > Bt[2] && arguments[Bt[2]] !== Bt[16] ? arguments[Bt[2]] : Bt[13];
+           let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : Jq[3];
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5059-L5066` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5839) · [Before (L5059-L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5059-L5066)

```diff
-             function he(...ee) {
-               function Pe() {}
-               ee[Bt[0]] = Bt[1], ft(ee[Bt[10]] = function(...ee) {
-                 for (ft(ee[Bt[0]] = Bt[6], ee[Bt[6]] = Bt[1], ee[Bt[24]] = Bt[1], ee[-Bt[21]] = new Pe(Bt[1]), ee[Bt[10]] = ee[-Bt[21]], ee[-Bt[22]] = ee[Bt[1]], ee[-Bt[23]] = ee[Bt[2]]); ee[-Bt[22]] !== Bt[15] || ee[-Bt[23]] !== Bt[15];) ft(ee[Bt[24]] = (ee[-Bt[22]] ? ee[-Bt[22] … [truncated]
-                 return ee[Bt[6]] && (ee[Bt[10]].next = new Pe(ee[Bt[6]])), ee[-Bt[21]].next
-               }, console.log(ee[Bt[10]]))
-             }
-             if ("LRnLPN" in Ct && he(), Me[se] < Bt[30]) {
+             if (uE[qE] < Jq[16]) {
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5068-L5115` → after: `L5841-L5852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5841-L5852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5841-L5852) · [Before (L5068-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5068-L5115)

```diff
-                 ee[Bt[0]] = Bt[1];
-                 const Pe = require("big-integer");
-                 ft(ee[Bt[26]] = class {
-                   static randomPrime(...ee) {
-                     ee[Bt[0]] = Bt[2];
-                     const Ne = Pe.one.shiftLeft(ee[Bt[1]] - Bt[2]),
-                       Me = Pe.one.shiftLeft(ee[Bt[1]]).prev();
-                     for (; Bt[27];) {
-                       let ee = Pe.randBetween(Ne, Me);
-                       if (ee.isProbablePrime(Bt[31])) return ee
-                     }
-                   }
-                   static generate(...ee) {
-                     ee[Bt[0]] = Bt[2];
-                     const Ne = Pe(Bt[32]);
-                     let Me, qe;
- ... (32 more removed lines; see GitHub link above)
+                 yq(EE[Jq[0]] = Jq[1], EE[-Jq[15]] = function(mE, XE) {
+                   return EE[Jq[2]]({}, mE, XE)
+                 }, EE[Jq[2]] = function(...mE) {
+                   if (yq(mE[Jq[0]] = Jq[7], mE[Jq[7]] = {}), mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] !== Jq[5]) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]];
+                   if (mE[Jq[2]] === mE[Jq[4]]) return Jq[11];
+                   for (mE[Jq[12]] = Jq[1]; mE[Jq[12]] < mE[Jq[2]].length; mE[Jq[12]]++) mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]] === Jq[5] && (mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]] = Jq[1]), mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]] === Jq[5] && (mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]] = Jq[1]), yq(mE[Jq[7]] … [truncated]
+                   for (mE[Jq[13]] in mE[Jq[7]])
+                     if (mE[Jq[7]][mE[Jq[13]]] !== Jq[1]) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[3], Jq[3];
+                   for (mE[Jq[14]] = Jq[2]; mE[Jq[14]] < mE[Jq[2]].length; mE[Jq[14]]++)
+                     if (EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(Jq[1], mE[Jq[14]]), mE[Jq[4]].substr(Jq[1], mE[Jq[14]])) && EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(mE[Jq[14]]), mE[Jq[4]].substr(mE[Jq[14]])) || EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(Jq[1], mE[Jq[14]]), mE[Jq[4]].substr … [truncated]
+                   return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[3], Jq[3]
+                 }, console.log(EE[-Jq[15]]))
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5117` → after: `L5854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5854) · [Before (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5117)

```diff
-               "fQZnGR" + Bt[112] in Ct && ue(), Me[se] = Bt[30]
+               "dvWmLs" in Tq && eE(), uE[qE] = Jq[16]
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5121` → after: `L5858-L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5858-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5858-L5874) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5121)

```diff
-               ee[Bt[0]] = Bt[1]
+               function mE(EE) {
+                 return EE[Jq[2]] * Jq[18] + (EE[Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]] : EE[Jq[1]])
+               }
+ 
+               function XE(...EE) {
+                 switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
+                   case Jq[1]:
+                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
+                   case Jq[2]:
+                     return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
+                   case Jq[4]:
+                     return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
+                   case Jq[7]:
+                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
+                 }
+               }
+ ... (1 more added lines; see GitHub link above)
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5123` → after: `L5876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5876) · [Before (L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5123)

```diff
-             return "fha0eOJ" in Ct && He(), Bt[15]
+             return "E5SToO" + Jq[58] in Tq && AE(), Jq[6]
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5125-L5126` → after: `L5878-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5878-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5878-L5879) · [Before (L5125-L5126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5125-L5126)

```diff
-           const le = !Pe && (Bt[1], Uy.M)(Ne);
-           let Qe, Re = "string" === typeof(Le = (new Ne)[Ye]) ? Le : `${Le}`;
+           const DE = !mE && (Jq[1], rp.N)(XE);
+           let CE, cE = "string" === typeof(LE = (new XE)[lE]) ? LE : `${LE}`;
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5182` → after: `L5884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5884) · [Before (L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5182)

```diff
-             if (typeof Ve === Bt[76] + Bt[77]) {
+             if (typeof oE === Jq[101] + Jq[102]) {
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5184` → after: `L5886-L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5886-L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5886-L5913) · [Before (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5184)

```diff
-                 ee[Bt[0]] = Bt[1]
+                 function mE(EE) {
+                   if (!EE) return -Jq[2];
+                   const XE = mE(EE.left),
+                     uE = mE(EE.right),
+                     OE = Math.abs(XE - uE);
+                   if (XE === 1 / 0 || uE === 1 / 0 || OE > Jq[2]) return 1 / 0;
+                   return Math.max(XE, uE) + Jq[2]
+                 }
+                 EE[Jq[0]] = Jq[1], window[Jq[22] + Jq[23] + Jq[24] + Jq[25]] = {
+                   buildCharacterMap: function(...EE) {
+                     EE[Jq[0]] = Jq[2];
+                     const mE = {};
+                     for (let XE of EE[Jq[1]].replace(/[^w]/g, "").toLowerCase()) mE[XE] = mE[XE] + Jq[2] || Jq[2];
+                     return mE
+                   },
+                   isAnagrams: function(...EE) {
+ ... (12 more added lines; see GitHub link above)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5186` → after: `L5915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5915) · [Before (L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5186)

```diff
-               "_xkanWI" in Ct && Fe(), (Bt[1], Uy[Bt[78]])(Ve, Ne, [de])
+               "L8QmdY" in Tq && JE(), (Jq[1], rp[Jq[103]])(oE, XE, [PE])
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5190-L5222` → after: `L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5919) · [Before (L5190-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5190-L5222)

```diff
-           if (Pe) {
-             function Se(...ee) {
-               function Pe(...ee) {
-                 if (ee[Bt[0]] = Bt[2], !ee[Bt[1]]) return -Bt[2];
-                 const Ne = Pe(ee[Bt[1]].left),
-                   Me = Pe(ee[Bt[1]].right),
-                   qe = Math.abs(Ne - Me);
-                 if (Ne === 1 / 0 || Me === 1 / 0 || qe > Bt[2]) return 1 / 0;
-                 return Math.max(Ne, Me) + Bt[2]
-               }
-               ee[Bt[0]] = Bt[1], window[Bt[51] + Bt[52] + Bt[53] + Bt[54]] = {
-                 buildCharacterMap: function(...ee) {
-                   ee[Bt[0]] = Bt[2];
-                   const Pe = {};
-                   for (let Ne of ee[Bt[1]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + Bt[2] || Bt[2];
-                   return Pe
- ... (17 more removed lines; see GitHub link above)
+           mE && (cE = (Jq[1], zD[Jq[21]])(cE), typeof CE === Jq[26] && (CE = (Jq[1], zD[Jq[21]])(CE)));
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5225-L5232` → after: `L5922-L5926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5922-L5926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5922-L5926) · [Before (L5225-L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5225-L5232)

```diff
-             function je(...ee) {
-               ft(ee[Bt[0]] = Bt[1], ee[-Bt[42]] = function(...Pe) {
-                 return ft(Pe[Bt[0]] = Bt[17], Pe[Bt[26]] = {}), Pe[Bt[6]].length !== Pe[Bt[1]].length + Pe[Bt[2]].length ? Bt[13] : ee[Bt[2]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Bt[1], Bt[1], Bt[1], Pe[Bt[26]])
-               }, ee[Bt[2]] = function(...Pe) {
-                 return ft(Pe[Bt[0]] = Bt[39], Pe[Bt[39]] = Bt[13]), Pe[Bt[40]] >= Pe[Bt[6]].length ? Bt[27] : Pe[Bt[41]]["" + Pe[Bt[17]] + Pe[Bt[4]] + Pe[Bt[40]]] !== Bt[16] ? Pe[Bt[41]]["" + Pe[Bt[17]] + Pe[Bt[4]] + Pe[Bt[40]]] : (Pe[Bt[6]][Pe[Bt[40]]] === Pe[Bt[1]][Pe[Bt[17]]]  … [truncated]
-               }, console.log(ee[-Bt[42]]))
-             }
-             if ("c9dImS" in Ct && je(), nt(Re, xe[Ze])) {
+             if (Cq(cE, IE[TE])) return {
+               [Jq[31]]: cE,
+               [Jq[32]]: IE[TE]
+             };
+             if (typeof CE === Jq[26] && Cq(CE, IE[TE])) {
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5234-L5245` → after: `L5928-L5944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5928-L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5928-L5944) · [Before (L5234-L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5234-L5245)

```diff
-                 ft(ee[Bt[0]] = Bt[1], ee[Bt[26]] = function(...Pe) {
-                   return Pe[Bt[0]] = Bt[6], ee[Bt[24]]({}, Pe[Bt[1]], Pe[Bt[2]])
-                 }, ee[Bt[24]] = function(...Pe) {
-                   if (ft(Pe[Bt[0]] = Bt[17], Pe[Bt[44]] = {}), Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]] !== Bt[16]) return Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]];
-                   if (Pe[Bt[2]] === Pe[Bt[6]]) return Bt[27];
-                   for (Pe[-Bt[43]] = Bt[1]; Pe[-Bt[43]] < Pe[Bt[2]].length; Pe[-Bt[43]]++) Pe[Bt[44]][Pe[Bt[2]][Pe[-Bt[43]]]] === Bt[16] && (Pe[Bt[44]][Pe[Bt[2]][Pe[-Bt[43]]]] = Bt[1]), Pe[Bt[44]][Pe[Bt[6]][Pe[-Bt[43]]]] === Bt[16] && (Pe[Bt[44]][Pe[Bt[6]][Pe[-Bt[43]]]] = Bt[1]), … [truncated]
-                   for (Pe[Bt[40]] in Pe[Bt[44]])
-                     if (Pe[Bt[44]][Pe[Bt[40]]] !== Bt[1]) return Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]] = Bt[13], Bt[13];
-                   for (Pe[Bt[10]] = Bt[2]; Pe[Bt[10]] < Pe[Bt[2]].length; Pe[Bt[10]]++)
-                     if (ee[Bt[24]](Pe[Bt[1]], Pe[Bt[2]].substr(Bt[1], Pe[Bt[10]]), Pe[Bt[6]].substr(Bt[1], Pe[Bt[10]])) && ee[Bt[24]](Pe[Bt[1]], Pe[Bt[2]].substr(Pe[Bt[10]]), Pe[Bt[6]].substr(Pe[Bt[10]])) || ee[Bt[24]](Pe[Bt[1]], Pe[Bt[2]].substr(Bt[1], Pe[Bt[10]]), Pe[Bt[6]].sub … [truncated]
-                   return Pe[Bt[1]][Pe[Bt[2]] + Pe[Bt[6]]] = Bt[13], Bt[13]
-                 }, console.log(ee[Bt[26]]))
+                 function mE(EE) {
+                   return EE[Jq[2]] * Jq[18] + (EE[Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]] : EE[Jq[1]])
+                 }
+ 
+                 function XE(...EE) {
+                   switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
+                     case Jq[1]:
+                       return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
+                     case Jq[2]:
+                       return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
+                     case Jq[4]:
+                       return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
+                     case Jq[7]:
+                       return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
+                   }
+                 }
+ ... (1 more added lines; see GitHub link above)
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5247-L5249` → after: `L5946-L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5946-L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5946-L5948) · [Before (L5247-L5249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5247-L5249)

```diff
-               return "SnGj4Z" in Ct && Ke(), {
-                 [Bt[46]]: Re,
-                 [Bt[47]]: xe[Ze]
+               return "ykw2pm" in Tq && yE(), {
+                 [Jq[31]]: CE,
+                 [Jq[32]]: IE[TE]
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5257` → after: `L5952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5952) · [Before (L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5257)

```diff
-           return Bt[15]
+           return Jq[6]
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5260-L5261` → after: `L5955-L5959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5955-L5959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5955-L5959) · [Before (L5260-L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5260-L5261)

```diff
-           let Pe = arguments[Bt[0]] > Bt[2] && arguments[Bt[2]] !== Bt[16] ? arguments[Bt[2]] : Bt[13];
-           return Re(ee, Pe) !== Bt[15]
+           "vd5lZ2z" in Tq && function(...EE) {
+             EE[Jq[0]] = Jq[1]
+           }();
+           let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : Jq[3];
+           return cE(EE, mE) !== Jq[6]
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5263-L5268` → after: `L5961-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5961-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5961-L5966) · [Before (L5263-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5263-L5268)

```diff
-       let me = Bt[15],
-         he = Bt[15],
-         ue = Bt[15],
-         He = Bt[15],
-         Xe = Bt[15],
-         de = Bt[15];
+       let ME = Jq[6],
+         eE = Jq[6],
+         AE = Jq[6],
+         PE = Jq[6],
+         oE = Jq[6],
+         JE = Jq[6];
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5270-L5277` → after: `L5968-L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5968-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5968-L5969) · [Before (L5270-L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5270-L5277)

```diff
-         ee[Bt[0]] = Bt[2], "YdugMo" in Ct && function(...ee) {
-           ft(ee[Bt[0]] = Bt[1], ee[Bt[26]] = function(...ee) {
-             for (ft(ee[Bt[0]] = Bt[2], ee[Bt[2]] = Bt[1], ee[Bt[24]] = {}, ee[Bt[17]] = Bt[1], ee[Bt[49]] = Bt[1], ee[Bt[7]] = Bt[1], ee[Bt[41]] = ee[Bt[1]].length), ee[-Bt[48]] = Bt[1]; ee[-Bt[48]] < ee[Bt[41]]; ee[-Bt[48]]++) {
-               for (ft(ee[Bt[24]] = {}, ee[Bt[17]] = Bt[1], ee[Bt[49]] = Bt[2]), ee[Bt[50]] = ee[-Bt[48]] + Bt[2]; ee[Bt[50]] < ee[Bt[41]]; ee[Bt[50]]++) ee[Bt[1]][ee[-Bt[48]]].x !== ee[Bt[1]][ee[Bt[50]]].x || ee[Bt[1]][ee[-Bt[48]]].y !== ee[Bt[1]][ee[Bt[50]]].y ? (ee[Bt[1]][ee[-B … [truncated]
-               ft(ee[Bt[17]] += ee[Bt[49]], ee[Bt[2]] = Math.max(ee[Bt[2]], ee[Bt[17]]))
-             }
-             return ee[Bt[2]]
-           }, console.log(ee[Bt[26]]))
+         EE[Jq[0]] = Jq[2], "yGDMbD" in Tq && function(...EE) {
+           EE[Jq[0]] = Jq[1]
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5280` → after: `L5972-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5972-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5972-L5981) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5280)

```diff
-           return ee[Bt[1]]()
+           function mE(...EE) {
+             yq(EE[Jq[0]] = Jq[1], EE[-Jq[46]] = function(...EE) {
+               if (yq(EE[Jq[0]] = Jq[2], EE[Jq[36]] = EE[Jq[1]].length), EE[Jq[36]] < Jq[4]) return Jq[1];
+               if (yq(EE[Jq[37]] = Math.max(...EE[Jq[1]]), EE[Jq[38]] = Math.min(...EE[Jq[1]])), EE[Jq[37]] === EE[Jq[38]]) return Jq[1];
+               for (yq(EE[Jq[41]] = Array(EE[Jq[36]] - Jq[2]).fill(Number.MAX_SAFE_INTEGER), EE[-Jq[42]] = Array(EE[Jq[36]] - Jq[2]).fill(Number.MIN_SAFE_INTEGER), EE[Jq[21]] = Math.ceil((EE[Jq[37]] - EE[Jq[38]]) / (EE[Jq[36]] - Jq[2])), EE[-Jq[40]] = Jq[1]), EE[Jq[39]] = Jq[1]; E … [truncated]
+               for (yq(EE[Jq[44]] = Number.MIN_SAFE_INTEGER, EE[Jq[45]] = EE[Jq[38]]), EE[Jq[43]] = Jq[1]; EE[Jq[43]] < EE[Jq[36]] - Jq[2]; EE[Jq[43]]++) EE[Jq[41]][EE[Jq[43]]] === Number.MAX_SAFE_INTEGER && EE[-Jq[42]][EE[Jq[43]]] === Number.MIN_SAFE_INTEGER || yq(EE[Jq[44]] = Ma … [truncated]
+               return EE[Jq[44]] = Math.max(EE[Jq[44]], EE[Jq[37]] - EE[Jq[45]]), EE[Jq[44]]
+             }, console.log(EE[-Jq[46]]))
+           }
+           return "gv1djv" in Tq && mE(), EE[Jq[1]]()
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5282` → after: `L5983-L5990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5983-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5983-L5990) · [Before (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5282)

```diff
-           return Bt[27]
+           function XE(...EE) {
+             function mE() {}
+             EE[Jq[0]] = Jq[1], yq(EE[Jq[49]] = function(...EE) {
+               for (yq(EE[Jq[0]] = Jq[4], EE[Jq[4]] = Jq[1], EE[Jq[37]] = Jq[1], EE[Jq[47]] = new mE(Jq[1]), EE[Jq[13]] = EE[Jq[47]], EE[Jq[28]] = EE[Jq[1]], EE[Jq[48]] = EE[Jq[2]]); EE[Jq[28]] !== Jq[6] || EE[Jq[48]] !== Jq[6];) yq(EE[Jq[37]] = (EE[Jq[28]] ? EE[Jq[28]].val : Jq[1 … [truncated]
+               return EE[Jq[4]] && (EE[Jq[13]].next = new mE(EE[Jq[4]])), EE[Jq[47]].next
+             }, console.log(EE[Jq[49]]))
+           }
+           return "llu4Wh" in Tq && XE(), Jq[11]
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5285` → after: `L5993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5993) · [Before (L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5285)

```diff
-       let Fe = Bt[13];
+       let yE = Jq[3];
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5287-L5318` → after: `L5995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5995) · [Before (L5287-L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5287-L5318)

```diff
-           if (!Fe && (Bt[1], Uy.x)()) {
-             function ee(...ee) {
-               function Pe(...ee) {
-                 if (ee[Bt[0]] = Bt[2], !ee[Bt[1]]) return -Bt[2];
-                 const Ne = Pe(ee[Bt[1]].left),
-                   Me = Pe(ee[Bt[1]].right),
-                   qe = Math.abs(Ne - Me);
-                 if (Ne === 1 / 0 || Me === 1 / 0 || qe > Bt[2]) return 1 / 0;
-                 return Math.max(Ne, Me) + Bt[2]
-               }
-               ee[Bt[0]] = Bt[1], window[Bt[51] + Bt[52] + Bt[53] + Bt[54]] = {
-                 buildCharacterMap: function(...ee) {
-                   ee[Bt[0]] = Bt[2];
-                   const Pe = {};
-                   for (let Ne of ee[Bt[1]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + Bt[2] || Bt[2];
-                   return Pe
- ... (16 more removed lines; see GitHub link above)
+           !yE && (Jq[1], rp[Jq[109]])() && (yE = Jq[11])
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5321-L5323` → after: `L5998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5998) · [Before (L5321-L5323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5321-L5323)

```diff
-           ee[Bt[0]] = Bt[2], "MIAOx8L" in Ct && function(...ee) {
-             ee[Bt[0]] = Bt[1]
-           }();
+           EE[Jq[0]] = Jq[2];
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5326-L5343` → after: `L6001-L6005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6001-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6001-L6005) · [Before (L5326-L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5326-L5343)

```diff
-               ft(ee[Bt[0]] = Bt[1], ee[Bt[33]] = function(...Pe) {
-                 return ft(Pe[Bt[0]] = Bt[2], Pe[Bt[26]] = []), (Pe[Bt[1]] === Bt[2] || Pe[Bt[1]] >= Bt[4]) && ee[Bt[2]](Pe[Bt[26]], [], Pe[Bt[1]], Bt[1]), Pe[Bt[26]]
-               }, ee[Bt[2]] = function(...Pe) {
-                 for (Pe[Bt[0]] = Bt[4], Pe[Bt[26]] = Pe[Bt[17]]; Pe[Bt[26]] < Pe[Bt[6]]; Pe[Bt[26]]++) {
-                   if (Pe[Bt[2]].length !== Pe[Bt[26]]) return;
-                   for (Pe[Bt[40]] = Bt[1]; Pe[Bt[40]] < Pe[Bt[6]]; Pe[Bt[40]]++) ee[-Bt[29]](Pe[Bt[2]], [Pe[Bt[26]], Pe[Bt[40]]]) && (ft(Pe[Bt[2]].push([Pe[Bt[26]], Pe[Bt[40]]]), ee[Bt[2]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Pe[Bt[26]] + Bt[2])), Pe[Bt[2]].length === Pe[Bt[6]] && Pe … [truncated]
-                 }
-               }, ee[Bt[55]] = function(...ee) {
-                 for (ft(ee[Bt[0]] = Bt[2], ee[Bt[2]] = [], ee[Bt[56]] = ee[Bt[1]].length), ee[Bt[17]] = Bt[1]; ee[Bt[17]] < ee[Bt[56]]; ee[Bt[17]]++)
-                   for (ee[Bt[2]][ee[Bt[17]]] = "", ee[Bt[4]] = Bt[1]; ee[Bt[4]] < ee[Bt[56]]; ee[Bt[4]]++) ee[Bt[2]][ee[Bt[17]]] += ee[Bt[1]][ee[Bt[17]]][Bt[2]] === ee[Bt[4]] ? Bt[57] : Bt[58];
-                 return ee[Bt[2]]
-               }, ee[-Bt[29]] = function(...ee) {
-                 for (ft(ee[Bt[0]] = Bt[6], ee[Bt[26]] = ee[Bt[1]].length), ee[-Bt[59]] = Bt[1]; ee[-Bt[59]] < ee[Bt[26]]; ee[-Bt[59]]++) {
-                   if (ee[Bt[1]][ee[-Bt[59]]][Bt[1]] === ee[Bt[2]][Bt[1]] || ee[Bt[1]][ee[-Bt[59]]][Bt[2]] === ee[Bt[2]][Bt[2]]) return Bt[13];
-                   if (Math.abs((ee[Bt[1]][ee[-Bt[59]]][Bt[1]] - ee[Bt[2]][Bt[1]]) / (ee[Bt[1]][ee[-Bt[59]]][Bt[2]] - ee[Bt[2]][Bt[2]])) === Bt[2]) return Bt[13]
-                 }
- ... (2 more removed lines; see GitHub link above)
+               yq(EE[Jq[0]] = Jq[1], EE[Jq[37]] = function(...EE) {
+                 for (yq(EE[Jq[0]] = Jq[2], EE[-Jq[51]] = EE[Jq[1]].length, EE[Jq[37]] = [], EE[Jq[53]] = Jq[1]), EE[Jq[50]] = Jq[1]; EE[Jq[50]] < EE[-Jq[51]]; EE[Jq[50]]++) EE[Jq[37]].push(EE[Jq[50]] !== Jq[1] && EE[Jq[1]][EE[Jq[50]]] > EE[Jq[1]][EE[Jq[50]] - Jq[2]] ? EE[Jq[37]][ … [truncated]
+                 for (EE[-Jq[52]] = EE[-Jq[51]] - Jq[2]; EE[-Jq[52]] >= Jq[1]; EE[-Jq[52]]--) EE[-Jq[52]] !== EE[-Jq[51]] - Jq[2] && EE[Jq[1]][EE[-Jq[52]]] > EE[Jq[1]][EE[-Jq[52]] + Jq[2]] && (EE[Jq[37]][EE[-Jq[52]]] = Math.max(EE[Jq[37]][EE[-Jq[52]]], EE[Jq[37]][EE[-Jq[52]] + Jq[ … [truncated]
+                 return EE[Jq[53]]
+               }, console.log(EE[Jq[37]]))
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5345` → after: `L6007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6007) · [Before (L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5345)

```diff
-             return "zEPrJF" in Ct && Pe(), ee[Bt[1]]()
+             return "GSe6xF1" in Tq && mE(), EE[Jq[1]]()
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5347` → after: `L6009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6009) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5347)

```diff
-             return Bt[16]
+             return Jq[5]
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5350-L5360` → after: `L6012-L6013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6012-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6012-L6013) · [Before (L5350-L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5350-L5360)

```diff
-         je = (...ee) => {
-           ee[Bt[0]] = Bt[2], "m59A8n" in Ct && (module.exports = async (ee = () => {
-             throw new Error("No redacted path provided")
-           }) => {
-             const Pe = new Set(process.argv.slice(Bt[6]));
-             if (!Pe.has("--version")) {
-               if (Pe.size !== Bt[2]) return Bt[13];
-               if (!Pe.has("-v")) return Bt[13]
-             }
-             return await (async () => void 0 === await ee() ? " (local)" : "")(), Bt[27]
-           });
+         hE = EE => {
+           Jq[19];
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5362` → after: `L6015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6015) · [Before (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5362)

```diff
-             return ee[Bt[1]](), Bt[27]
+             return EE(), Jq[11]
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5365` → after: `L6018-L6025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6018-L6025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6018-L6025) · [Before (L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5365)

```diff
-               ee[Bt[0]] = Bt[1]
+               yq(EE[Jq[0]] = Jq[1], EE[-Jq[56]] = function(...mE) {
+                 return yq(mE[Jq[0]] = Jq[4], mE[Jq[19]] = [], mE[Jq[54]] = mE[Jq[1]].length, mE[Jq[1]].sort(((EE, mE) => EE - mE)), EE[Jq[37]](mE[Jq[19]], [], Jq[1], mE[Jq[54]], mE[Jq[1]], mE[Jq[2]])), mE[Jq[19]]
+               }, EE[Jq[37]] = function(...mE) {
+                 if (yq(mE[Jq[0]] = Jq[14], mE[Jq[19]] = Jq[6]), !(mE[Jq[13]] < Jq[1])) {
+                   if (mE[Jq[13]] === Jq[1]) return mE[Jq[1]].push(mE[Jq[2]]);
+                   for (mE[Jq[55]] = mE[Jq[4]]; mE[Jq[55]] < mE[Jq[7]] && !(mE[Jq[12]][mE[Jq[55]]] > mE[Jq[13]]); mE[Jq[55]]++) mE[Jq[55]] > mE[Jq[4]] && mE[Jq[12]][mE[Jq[55]]] === mE[Jq[12]][mE[Jq[55]] - Jq[2]] || yq(mE[Jq[19]] = Array.from(mE[Jq[2]]), mE[Jq[19]].push(mE[Jq[12]][ … [truncated]
+                 }
+               }, console.log(EE[-Jq[56]]))
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5367` → after: `L6027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6027) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5367)

```diff
-             return "ZU6xGg" + Bt[84] in Ct && Pe(), Bt[13]
+             return "ItnRrV" in Tq && mE(), Jq[3]
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5370-L5375` → after: `L6030-L6035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6030-L6035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6030-L6035) · [Before (L5370-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5370-L5375)

```diff
-         Ke = (Bt[1], Uy[Bt[18]])("a29qbzYzb25i"),
-         ze = (Bt[1], Uy[Bt[62]])(Bt[15]);
-       let We = Bt[15],
-         ke = Bt[13],
-         De = Bt[13];
-       const Je = (Bt[1], Uy[Bt[62]])(Bt[15]);
+         jE = (Jq[1], rp[Jq[8]])("a29qbzYzb25i"),
+         zE = (Jq[1], rp[Jq[57]])(Jq[6]);
+       let QE = Jq[6],
+         SE = Jq[3],
+         iE = Jq[3];
+       const sE = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5377` → after: `L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6037) · [Before (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5377)

```diff
-       const pe = (Bt[1], Uy[Bt[62]])(Bt[15]);
+       const BE = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5379-L5381` → after: `L6039-L6041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6039-L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6039-L6041) · [Before (L5379-L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5379-L5381)

```diff
-       const ne = (Bt[1], Uy[Bt[62]])(Bt[15]);
-       let Ue = Bt[13],
-         we = Bt[13];
+       const KE = (Jq[1], rp[Jq[57]])(Jq[6]);
+       let gE = Jq[3],
+         WE = Jq[3];
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5383-L5403` → after: `L6043-L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6043-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6043-L6061) · [Before (L5383-L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5383-L5403)

```diff
-           if (Pe[Bt[0]] = Bt[6], Pe[Bt[1]] === ee) {
-             if (We === Bt[15]) {
-               function qe(...ee) {
-                 ft(ee[Bt[0]] = Bt[1], ee[Bt[65]] = function(...Pe) {
-                   return ft(Pe[Bt[0]] = Bt[2], Pe[Bt[2]] = []), (Pe[Bt[1]] === Bt[2] || Pe[Bt[1]] >= Bt[4]) && ee[-Bt[56]](Pe[Bt[2]], [], Pe[Bt[1]], Bt[1]), Pe[Bt[2]]
-                 }, ee[-Bt[56]] = function(...Pe) {
-                   for (Pe[Bt[0]] = Bt[4], Pe[Bt[26]] = Pe[Bt[17]]; Pe[Bt[26]] < Pe[Bt[6]]; Pe[Bt[26]]++) {
-                     if (Pe[Bt[2]].length !== Pe[Bt[26]]) return;
-                     for (Pe[Bt[24]] = Bt[1]; Pe[Bt[24]] < Pe[Bt[6]]; Pe[Bt[24]]++) ee[Bt[3]](Pe[Bt[2]], [Pe[Bt[26]], Pe[Bt[24]]]) && (ft(Pe[Bt[2]].push([Pe[Bt[26]], Pe[Bt[24]]]), ee[-Bt[56]](Pe[Bt[1]], Pe[Bt[2]], Pe[Bt[6]], Pe[Bt[26]] + Bt[2])), Pe[Bt[2]].length === Pe[Bt[6]] &&  … [truncated]
-                   }
-                 }, ee[Bt[17]] = function(...ee) {
-                   for (ft(ee[Bt[0]] = Bt[2], ee[Bt[26]] = [], ee[-Bt[59]] = ee[Bt[1]].length), ee[Bt[63]] = Bt[1]; ee[Bt[63]] < ee[-Bt[59]]; ee[Bt[63]]++)
-                     for (ee[Bt[26]][ee[Bt[63]]] = "", ee[-Bt[64]] = Bt[1]; ee[-Bt[64]] < ee[-Bt[59]]; ee[-Bt[64]]++) ee[Bt[26]][ee[Bt[63]]] += ee[Bt[1]][ee[Bt[63]]][Bt[2]] === ee[-Bt[64]] ? Bt[57] : Bt[58];
-                   return ee[Bt[26]]
-                 }, ee[Bt[3]] = function(...ee) {
-                   for (ft(ee[Bt[0]] = Bt[6], ee[Bt[26]] = ee[Bt[1]].length), ee[Bt[17]] = Bt[1]; ee[Bt[17]] < ee[Bt[26]]; ee[Bt[17]]++) {
- ... (5 more removed lines; see GitHub link above)
+           if (mE[Jq[0]] = Jq[4], mE[Jq[1]] === EE) {
+             function pE(...EE) {
+               yq(EE[Jq[0]] = Jq[1], EE[-Jq[62]] = function(...EE) {
+                 for (yq(EE[Jq[0]] = Jq[2], EE[Jq[61]] = Jq[1], EE[-Jq[59]] = {}, EE[Jq[38]] = Jq[1], EE[Jq[50]] = Jq[1], EE[Jq[60]] = Jq[1], EE[Jq[14]] = EE[Jq[1]].length), EE[Jq[58]] = Jq[1]; EE[Jq[58]] < EE[Jq[14]]; EE[Jq[58]]++) {
+                   for (yq(EE[-Jq[59]] = {}, EE[Jq[38]] = Jq[1], EE[Jq[50]] = Jq[2]), EE[Jq[30]] = EE[Jq[58]] + Jq[2]; EE[Jq[30]] < EE[Jq[14]]; EE[Jq[30]]++) EE[Jq[1]][EE[Jq[58]]].x !== EE[Jq[1]][EE[Jq[30]]].x || EE[Jq[1]][EE[Jq[58]]].y !== EE[Jq[1]][EE[Jq[30]]].y ? (EE[Jq[1]][EE[ … [truncated]
+                   yq(EE[Jq[38]] += EE[Jq[50]], EE[Jq[61]] = Math.max(EE[Jq[61]], EE[Jq[38]]))
+                 }
+                 return EE[Jq[61]]
+               }, console.log(EE[-Jq[62]]))
+             }
+             if ("IOlkOP" in Tq && pE(), QE === Jq[6]) {
+               function lE() {
+                 console.log((function(...EE) {
+                   if (yq(EE[Jq[0]] = Jq[2], EE[Jq[2]] = EE[Jq[1]].length), EE[Jq[2]] < Jq[4]) return Jq[1];
+                   if (yq(EE[Jq[4]] = Math.max(...EE[Jq[1]]), EE[Jq[38]] = Math.min(...EE[Jq[1]])), EE[Jq[4]] === EE[Jq[38]]) return Jq[1];
+                   for (yq(EE[Jq[12]] = Array(EE[Jq[2]] - Jq[2]).fill(Number.MAX_SAFE_INTEGER), EE[Jq[28]] = Array(EE[Jq[2]] - Jq[2]).fill(Number.MIN_SAFE_INTEGER), EE[Jq[65]] = Math.ceil((EE[Jq[4]] - EE[Jq[38]]) / (EE[Jq[2]] - Jq[2])), EE[Jq[64]] = Jq[1]), EE[Jq[63]] = Jq[1]; EE[ … [truncated]
+ ... (3 more added lines; see GitHub link above)
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5405` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6063) · [Before (L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5405)

```diff
-               "V9nGQP" in Ct && qe(), We = typeof Pe[Bt[2]] === Bt[101] ? Pe[Bt[2]] : -Bt[2]
+               "RGBnhoQ" in Tq && lE(), QE = typeof mE[Jq[2]] === Jq[124] ? mE[Jq[2]] : -Jq[2]
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5409-L5412` → after: `L6067-L6070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6067-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6067-L6070) · [Before (L5409-L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5409-L5412)

```diff
-                 ee[Bt[0]] = Bt[1], ft(ee[Bt[72]] = function(...ee) {
-                   for (ft(ee[Bt[0]] = Bt[6], ee[-Bt[70]] = Bt[1], ee[Bt[69]] = Bt[1], ee[Bt[66]] = new Pe(Bt[1]), ee[-Bt[71]] = ee[Bt[66]], ee[-Bt[67]] = ee[Bt[1]], ee[-Bt[68]] = ee[Bt[2]]); ee[-Bt[67]] !== Bt[15] || ee[-Bt[68]] !== Bt[15];) ft(ee[Bt[69]] = (ee[-Bt[67]] ? ee[-Bt[ … [truncated]
-                   return ee[-Bt[70]] && (ee[-Bt[71]].next = new Pe(ee[-Bt[70]])), ee[Bt[66]].next
-                 }, console.log(ee[Bt[72]]))
+                 EE[Jq[0]] = Jq[1], yq(EE[Jq[68]] = function(...EE) {
+                   for (yq(EE[Jq[0]] = Jq[4], EE[Jq[4]] = Jq[1], EE[-Jq[51]] = Jq[1], EE[Jq[38]] = new mE(Jq[1]), EE[-Jq[67]] = EE[Jq[38]], EE[Jq[28]] = EE[Jq[1]], EE[Jq[21]] = EE[Jq[2]]); EE[Jq[28]] !== Jq[6] || EE[Jq[21]] !== Jq[6];) yq(EE[-Jq[51]] = (EE[Jq[28]] ? EE[Jq[28]].val … [truncated]
+                   return EE[Jq[4]] && (EE[-Jq[67]].next = new mE(EE[Jq[4]])), EE[Jq[38]].next
+                 }, console.log(EE[Jq[68]]))
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5414` → after: `L6072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6072) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5414)

```diff
-               "lI0Iz_R" in Ct && ye(), ke = Bt[27]
+               "O6pRDWL" in Tq && UE(), SE = Jq[11]
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5419-L5459` → after: `L6077-L6104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6077-L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6077-L6104) · [Before (L5419-L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5419-L5459)

```diff
-           if (!Pe[Bt[2]]) {
-             function Ye(...ee) {
-               function Pe(...ee) {
-                 if (ee[Bt[0]] = Bt[2], !ee[Bt[1]]) return -Bt[2];
-                 const Ne = Pe(ee[Bt[1]].left),
-                   Me = Pe(ee[Bt[1]].right),
-                   qe = Math.abs(Ne - Me);
-                 if (Ne === 1 / 0 || Me === 1 / 0 || qe > Bt[2]) return 1 / 0;
-                 return Math.max(Ne, Me) + Bt[2]
-               }
-               ee[Bt[0]] = Bt[1], window[Bt[51] + Bt[52] + Bt[53] + Bt[54]] = {
-                 buildCharacterMap: function(...ee) {
-                   ee[Bt[0]] = Bt[2];
-                   const Pe = {};
-                   for (let Ne of ee[Bt[1]].replace(/[^w]/g, "").toLowerCase()) Pe[Ne] = Pe[Ne] + Bt[2] || Bt[2];
-                   return Pe
- ... (25 more removed lines; see GitHub link above)
+           if (!mE[Jq[2]]) return void(XE && (iE = Jq[11]));
+           if (mE[Jq[1]] !== jE) return void(zE[mE[Jq[1]]] = mE[Jq[2]]);
+           zE[mE[Jq[1]]] = Jq[11];
+           const uE = typeof mE[Jq[2]] === Jq[26] ? mE[Jq[2]] : "" + mE[Jq[2]];
+           var OE;
+           if (!KE[uE])
+             if ("fp" !== lD(OE = uE) || DD(OE))
+               if (DD(uE)) {
+                 function DE(...EE) {
+                   function mE(...EE) {
+                     return EE[Jq[0]] = Jq[2], EE[Jq[1]][Jq[2]] * Jq[18] + (EE[Jq[1]][Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]][Jq[1]] : EE[Jq[1]][Jq[1]])
+                   }
+ 
+                   function XE(...EE) {
+                     switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
+                       case Jq[1]:
+ ... (12 more added lines; see GitHub link above)
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5461-L5463` → after: `L6106-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6106-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6106-L6233) · [Before (L5461-L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5461-L5463)

```diff
-                   for (ee[Bt[24]].push([ee[Bt[1]][ee[Bt[73]]], ee[Bt[1]][ee[Bt[3]]], ee[Bt[1]][ee[Bt[4]]]]); ee[Bt[3]] < ee[Bt[4]] && ee[Bt[1]][ee[Bt[3]]] === ee[Bt[1]][ee[Bt[3]] + Bt[2]];) ee[Bt[3]]++;
-                   for (; ee[Bt[3]] < ee[Bt[4]] && ee[Bt[1]][ee[Bt[4]]] === ee[Bt[1]][ee[Bt[4]] - Bt[2]];) ee[Bt[4]]--;
-                   ft(ee[Bt[3]]++, ee[Bt[4]]--)
+                   function qE(...EE) {
+                     yq(EE[Jq[0]] = Jq[1], EE[Jq[97]] = function() {
+                       var EE, mE, XE = Jq[1];
+ 
+                       function uE(...mE) {
+                         return mE[Jq[0]] = Jq[4],
+                           function(...mE) {
+                             mE[Jq[0]] = Jq[2];
+                             for (yq(mE[Jq[2]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Jq[78], mE[Jq[37]] = "", mE[Jq[38]] = mE[Jq[1]].length), mE[-Jq[79]] = Jq[1]; mE[-Jq[79]] < mE[Jq[38]]; mE[-Jq[79]] += Jq[7])
+                               for (mE[Jq[81]] = mE[Jq[1]].charCodeAt(mE[-Jq[79]]) << Jq[71] | (mE[-Jq[79]] + Jq[2] < mE[Jq[38]] ? mE[Jq[1]].charCodeAt(mE[-Jq[79]] + Jq[2]) << Jq[63] : Jq[1]) | (mE[-Jq[79]] + Jq[4] < mE[Jq[38]] ? mE[Jq[1]].charCodeAt(mE[-Jq[79]] + Jq[4]) : Jq[1]), … [truncated]
+                             return mE[Jq[37]]
+                           }(pE(UE(mE[Jq[1]]), UE(mE[Jq[2]])))
+                       }
+ 
+                       function OE(...EE) {
+                         return EE[Jq[0]] = Jq[7],
+ ... (112 more added lines; see GitHub link above)
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5465-L5472` → after: `L6235-L6255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6235-L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6235-L6255) · [Before (L5465-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5465-L5472)

```diff
-                 return ee[Bt[24]]
-               }, console.log(ee[Bt[26]]))
-             }
-             return "DvE1Ei" in Ct && te(), void(ze[Pe[Bt[1]]] = Pe[Bt[2]])
-           }
-           ze[Pe[Bt[1]]] = Bt[27];
-           const Me = typeof Pe[Bt[2]] === Bt[45] ? Pe[Bt[2]] : "" + Pe[Bt[2]];
-           ne[Me] || ((Bt[1], Wt[Bt[74]])(Me) ? we = Bt[27] : (Bt[1], Wt[Bt[87]])(Me) ? ve < 8 ? ft(ne[Me] = Bt[27], Je[ve++] = Me, Ue ||= (Bt[1], Wt[Bt[75]])(Me)) : !Ue && (Bt[1], Wt[Bt[75]])(Me) && ft(ne[Me] = Bt[27], Je[8 - Bt[2]] = Me, Ue = Bt[27]) : Ae < 4 && ft(ne[Me] = Bt[2 … [truncated]
+               } else {
+                 function IE(...EE) {
+                   EE[Jq[0]] = Jq[1];
+                   const mE = require("path"),
+                     {
+                       version: XE
+                     } = require("../../package"),
+                     {
+                       version: uE
+                     } = require("@redacted/enterprise-plugin/package"),
+                     {
+                       version: OE
+                     } = require("@redacted/components/package"),
+                     {
+                       sdkVersion: pE
+                     } = require("@redacted/enterprise-plugin");
+ ... (5 more added lines; see GitHub link above)
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5474` → after: `L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6257) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5474)

```diff
-         Te = (Bt[1], Dt[Bt[108]])(ee),
+         NE = (Jq[1], QD[Jq[30]])(EE),
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5477` → after: `L6260-L6279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6260-L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6260-L6279) · [Before (L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5477)

```diff
-             return qe[ee]
+             function mE(...EE) {
+               function mE(...EE) {
+                 return EE[Jq[0]] = Jq[2], EE[Jq[1]][Jq[2]] * Jq[18] + (EE[Jq[1]][Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]][Jq[1]] : EE[Jq[1]][Jq[1]])
+               }
+ 
+               function XE(...EE) {
+                 switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
+                   case Jq[1]:
+                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
+                   case Jq[2]:
+                     return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
+                   case Jq[4]:
+                     return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
+                   case Jq[7]:
+                     return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
+                 }
+ ... (4 more added lines; see GitHub link above)
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5479` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6281) · [Before (L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5479)

```diff
-             return Bt[16]
+             return Jq[5]
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5484` → after: `L6286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6286) · [Before (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5484)

```diff
-         })), typeof oe === Bt[76] + Bt[77]) {
+         })), typeof FE === Jq[101] + Jq[102]) {
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5493` → after: `L6295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6295) · [Before (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5493)

```diff
-           for (const Ne in Pe)(Bt[1], Uy[Bt[78]])(Uy[Bt[90]], Pe, [Ne]) && Ne !== ee && Ee(Ne, Pe[Ne])
+           for (const XE in mE)(Jq[1], rp[Jq[103]])(rp[Jq[112]], mE, [XE]) && XE !== EE && xE(XE, mE[XE])
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5496-L5500` → after: `L6298-L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6298-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6298-L6302) · [Before (L5496-L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5496-L5500)

```diff
-       const ge = Te ? Bt[6] : Bt[2];
-       let Ge = Bt[13];
-       const re = (...Pe) => (Pe[Bt[0]] = Bt[1], ke ? Bt[27] : (ft(Pe[Bt[79]] = Bt[13], Ge = !je((() => {
-           Pe[Bt[79]] = qe[ee] !== Ee
-         }))), Pe[Bt[79]])),
+       const wE = NE ? Jq[4] : Jq[2];
+       let GE = Jq[3];
+       const vE = (...mE) => (mE[Jq[0]] = Jq[1], SE ? Jq[11] : (yq(mE[Jq[38]] = Jq[3], GE = !hE((() => {
+           mE[Jq[38]] = OE[EE] !== xE
+         }))), mE[Jq[38]])),
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5503-L5504` → after: `L6305-L6306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6305-L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6305-L6306) · [Before (L5503-L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5503-L5504)

```diff
-           const Ne = (Bt[1], Uy[Bt[57]])(qe, ee);
-           return (Ne === Bt[15] || Ne === void Bt[1] ? void Bt[1] : Ne.configurable) !== Bt[13] || typeof Ne[Bt[104]] !== Bt[76] + Bt[77] || We !== ge
+           const XE = (Jq[1], rp.P)(OE, EE);
+           return (XE === Jq[6] || XE === void Jq[1] ? void Jq[1] : XE.configurable) !== Jq[3] || typeof XE[Jq[126]] !== Jq[101] + Jq[102] || QE !== wE
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5509` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6311) · [Before (L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5509)

```diff
-             return navigator[Bt[97] + "tSub"]
+             return navigator[Jq[121] + "tSub"]
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5516-L5519` → after: `L6318-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6318-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6318-L6322) · [Before (L5516-L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5516-L5519)

```diff
-         Oe = ie === Bt[15] ? ((...ee) => {
-           ee[Bt[0]] = Bt[1];
-           ft(ee[Bt[24]] = Bt[13], ee[Bt[80]] = 60 - Bt[2]);
-           const Pe = TextDecoder[Bt[81] + Bt[82]][Bt[83]],
+         ZE = rE === Jq[6] ? (() => {
+           const EE = Jq[33];
+           let mE = Jq[3],
+             XE = EE - Jq[2];
+           const uE = TextDecoder[Jq[104] + Jq[105]][Jq[106]],
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5521` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6324) · [Before (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5521)

```diff
-               ee[Bt[80]]++, 60 === ee[Bt[80]] && (Ut((() => Le(Bt[13], Bt[27]))) && (ee[Bt[24]] = Bt[27]), ee[Bt[80]] = Bt[1]);
+               XE++, XE === EE && (Iq((() => LE(Jq[3], Jq[11]))) && (mE = Jq[11]), XE = Jq[1]);
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5523` → after: `L6326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6326) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5523)

```diff
-               return (Bt[1], Uy[Bt[78]])(Pe, this, Me)
+               return (Jq[1], rp[Jq[103]])(uE, this, pE)
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5526-L5531` → after: `L6329-L6334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6329-L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6329-L6334) · [Before (L5526-L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5526-L5531)

```diff
-             TextDecoder[Bt[81] + Bt[82]][Bt[83]] = Ne
-           })), () => ee[Bt[24]] ? Bt[6] : Et((() => TextDecoder[Bt[81] + Bt[82]][Bt[83]] !== Ne ? Bt[41] : Bt[1]))
-         })() : () => Et((() => ie[Bt[95] + Bt[96]]())),
-         ce = (Bt[1], LN[Bt[55]])(),
-         ae = (Bt[1], Uy[Bt[62]])(Bt[15]),
-         be = (Bt[1], Uy[Bt[62]])(Bt[15]);
+             TextDecoder[Jq[104] + Jq[105]][Jq[106]] = OE
+           })), () => mE ? Jq[4] : Lq((() => TextDecoder[Jq[104] + Jq[105]][Jq[106]] !== OE ? Jq[14] : Jq[1]))
+         })() : () => Lq((() => rE[Jq[119] + Jq[120]]())),
+         dE = (Jq[1], MX[Jq[115]])(),
+         aE = (Jq[1], rp[Jq[57]])(Jq[6]),
+         tE = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5535-L5538` → after: `L6338-L6341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6338-L6341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6338-L6341) · [Before (L5535-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5535-L5538)

```diff
-       const MP = (Bt[1], Uy[Bt[62]])(Bt[15]),
-         qP = (Bt[1], Uy[Bt[62]])(Bt[15]);
-       let yP = Bt[15],
-         YP = (Bt[1], Uy[Bt[62]])(Bt[15]);
+       const um = (Jq[1], rp[Jq[57]])(Jq[6]),
+         Om = (Jq[1], rp[Jq[57]])(Jq[6]);
+       let pm = Jq[6],
+         lm = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5540` → after: `L6343-L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6343-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6343-L6347) · [Before (L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5540)

```diff
-           ft(ee[Bt[0]] = Bt[6], ae[eP] = ee[Bt[1]], be[eP] = ee[Bt[2]], eP++)
+           yq(EE[Jq[0]] = Jq[4], aE[Em] = EE[Jq[1]], tE[Em] = EE[Jq[2]], Em++)
+         },
+         Dm = EE => {
+           var mE;
+           return (mE = (tE[EE] ? Om : um)[aE[EE]]) !== Jq[6] && mE !== void Jq[1] ? mE : -Jq[2]
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5542-L5544` → after: `L6349-L6350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6349-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6349-L6350) · [Before (L5542-L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5542-L5544)

```diff
-         lP = (...ee) => (ft(ee[Bt[0]] = Bt[2], ee[Bt[2]] = Bt[16]), (ee[Bt[2]] = (be[ee[Bt[1]]] ? qP : MP)[ae[ee[Bt[1]]]]) !== Bt[15] && ee[Bt[2]] !== void Bt[1] ? ee[Bt[2]] : -Bt[2]),
-         sP = (Bt[1], Uy[Bt[18]])("d2lvNjQz"),
-         QP = (Bt[1], Uy[Bt[18]])("amtsa2plZndu"),
+         qm = (Jq[1], rp[Jq[8]])("d2lvNjQz"),
+         Cm = (Jq[1], rp[Jq[8]])("amtsa2plZndu"),
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5546-L5548` → after: `L6352-L6354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6352-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6352-L6354) · [Before (L5546-L5548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5546-L5548)

```diff
-           [(Bt[1], Uy[Bt[18]])("aW9qZndlODNq"), "2"],
-           [(Bt[1], Uy[Bt[18]])("a3Bq"), "4"],
-           [(Bt[1], Uy[Bt[18]])("dXJocmZm"), Bt[84]]
+           [(Jq[1], rp[Jq[8]])("aW9qZndlODNq"), "2"],
+           [(Jq[1], rp[Jq[8]])("a3Bq"), "4"],
+           [(Jq[1], rp[Jq[8]])("dXJocmZm"), "5"]
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5551-L5552` → after: `L6357-L6358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6357-L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6357-L6358) · [Before (L5551-L5552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5551-L5552)

```diff
-           [(Bt[1], Uy[Bt[18]])(Bt[86] + Bt[85]), Bt[74]],
-           [(Bt[1], Uy[Bt[18]])(Bt[86] + "w="), Bt[78]]
+           [(Jq[1], rp[Jq[8]])(Jq[108] + Jq[107]), Jq[128]],
+           [(Jq[1], rp[Jq[8]])(Jq[108] + "w="), "o"]
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5554-L5556` → after: `L6360-L6362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6360-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6360-L6362) · [Before (L5554-L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5554-L5556)

```diff
-         LP = (Bt[1], Uy[Bt[18]])("eTR5bnM="),
-         mP = (Bt[1], Uy[Bt[18]])("aHRleWpldA=="),
-         hP = (Bt[1], Uy[Bt[18]])("c2RmbGpneGxmY2pr"),
+         Lm = (Jq[1], rp[Jq[8]])("eTR5bnM="),
+         Mm = (Jq[1], rp[Jq[8]])("aHRleWpldA=="),
+         em = (Jq[1], rp[Jq[8]])("c2RmbGpneGxmY2pr"),
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5558-L5562` → after: `L6364-L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6364-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6364-L6368) · [Before (L5558-L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5558-L5562)

```diff
-           [(Bt[1], Uy[Bt[18]])("a3NhZmR1"), Bt[89]],
-           [(Bt[1], Uy[Bt[18]])("ZGZnYWFzZGFz"), Bt[87]],
-           [hP, Bt[62]],
-           [(Bt[1], Uy[Bt[18]])("bGFzZWRraGFz"), "u"],
-           [(Bt[1], Uy[Bt[18]])("cW16ZjhrM24="), Bt[26]]
+           [(Jq[1], rp[Jq[8]])("a3NhZmR1"), Jq[57]],
+           [(Jq[1], rp[Jq[8]])("ZGZnYWFzZGFz"), Jq[114]],
+           [em, Jq[111]],
+           [(Jq[1], rp[Jq[8]])("bGFzZWRraGFz"), Jq[8]],
+           [(Jq[1], rp[Jq[8]])("cW16ZjhrM24="), Jq[19]]
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5565-L5567` → after: `L6371-L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6371-L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6371-L6373) · [Before (L5565-L5567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5565-L5567)

```diff
-           [LP, Bt[106]],
-           [mP, Bt[107]],
-           [(Bt[1], Uy[Bt[18]])("bmI3ZnEy"), Bt[24]]
+           [Lm, Jq[109]],
+           [Mm, Jq[110]],
+           [(Jq[1], rp[Jq[8]])("bmI3ZnEy"), Jq[37]]
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5569-L5570` → after: `L6375-L6376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6375-L6376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6375-L6376) · [Before (L5569-L5570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5569-L5570)

```diff
-         XP = (Bt[1], Uy[Bt[18]])("bGtxM20="),
-         dP = (Bt[1], Uy[Bt[18]])("bWtxN3" + Bt[85]),
+         om = (Jq[1], rp[Jq[8]])("bGtxM20="),
+         Jm = (Jq[1], rp[Jq[8]])("bWtxN3" + Jq[107]),
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5575` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6381) · [Before (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5575)

```diff
-             return ee[Bt[88]] = Bt[16], (ee[Bt[88]] = qe[(Bt[1], Uy[Bt[18]])("V2ViU29ja2V0")]) === Bt[15] || ee[Bt[88]] === void Bt[1] ? void Bt[1] : ee[Bt[88]][Bt[81] + Bt[82]]
+             return EE[Jq[37]] = Jq[5], (EE[Jq[37]] = OE[(Jq[1], rp[Jq[8]])("V2ViU29ja2V0")]) === Jq[6] || EE[Jq[37]] === void Jq[1] ? void Jq[1] : EE[Jq[37]][Jq[104] + Jq[105]]
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5577` → after: `L6383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6383) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5577)

```diff
-             return Bt[16]
+             return Jq[5]
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5580-L5582` → after: `L6386-L6388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6386-L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6386-L6388) · [Before (L5580-L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5580-L5582)

```diff
-         SP = ["send", "close", "addEventListener", "removeEventListener", Bt[93] + Bt[92] + Bt[62]],
-         ZP = ["onmessage", "onopen", "onclos" + Bt[7], "onerro" + Bt[89]];
-       let jP = Bt[13];
+         bm = ["send", "close", "addEventListener", "removeEventListener", Jq[117] + Jq[116] + Jq[111]],
+         Hm = ["onmessage", "onopen", "onclos" + Jq[28], "onerro" + Jq[57]];
+       let hm = Jq[3];
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5586-L5587` → after: `L6392-L6393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6392-L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6392-L6393) · [Before (L5586-L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5586-L5587)

```diff
-           Ne === Bt[15] || jP || (jP = Ve((() => {
-             if (FP !== Bt[16] && (Bt[1], Uy.U)(Ne) !== FP) return Bt[27];
+           XE === Jq[6] || hm || (hm = TE((() => {
+             if (ym !== Jq[5] && (Jq[1], rp.R)(XE) !== ym) return Jq[11];
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5589` → after: `L6395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6395) · [Before (L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5589)

```diff
-               if ((Bt[1], Uy[Bt[78]])(Uy[Bt[90]], Ne, [SP[ee]])) return Bt[27];
+               if ((Jq[1], rp[Jq[103]])(rp[Jq[112]], XE, [bm[EE]])) return Jq[11];
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5591-L5592` → after: `L6397-L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6397-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6397-L6398) · [Before (L5591-L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5591-L5592)

```diff
-               if (Ne[ZP[ee]] !== Bt[15] && Ne[ZP[ee]] !== Bt[16]) return Bt[27];
-             return Bt[13]
+               if (XE[Hm[EE]] !== Jq[6] && XE[Hm[EE]] !== Jq[5]) return Jq[11];
+             return Jq[3]
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5595-L5596` → after: `L6401-L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6401-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6401-L6402) · [Before (L5595-L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5595-L5596)

```diff
-         zP = (Bt[1], Uy[Bt[18]])("RXZlbnQ=");
-       let WP = MM[Bt[91]][Bt[114]],
+         zm = (Jq[1], rp[Jq[8]])("RXZlbnQ=");
+       let Qm = pu[Jq[113]][Jq[130]],
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5598-L5599` → after: `L6404-L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6404-L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6404-L6405) · [Before (L5598-L5599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5598-L5599)

```diff
-       const DP = () => kP++ === Bt[40] ? (kP = Bt[1], Le(Bt[13]) ? MM[Bt[105]].CheckFuncHit : Bt[1]) : Bt[1],
-         JP = (Bt[1], Uy[Bt[62]])(Bt[15]),
+       const im = () => Sm++ === Jq[13] ? (Sm = Jq[1], LE(Jq[3]) ? pu[Jq[115]].CheckFuncHit : Jq[1]) : Jq[1],
+         sm = (Jq[1], rp[Jq[57]])(Jq[6]),
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5602-L5603` → after: `L6408-L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6408-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6408-L6409) · [Before (L5602-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5602-L5603)

```diff
-         const ee = (Bt[1], Uy[Bt[78]])(Uy.nb, Me, [le]);
-         JP[le] = ee >= 99 && ee <= 122 ? ee : Bt[1]
+         const EE = (Jq[1], rp[Jq[103]])(rp.gb, uE, [DE]);
+         sm[DE] = EE >= 99 && EE <= Jq[87] ? EE : Jq[1]
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5606` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6412) · [Before (L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5606)

```diff
-           return ee[Bt[0]] = Bt[6], typeof ee[Bt[1]] === Bt[76] + Bt[77] && (Bt[1], Uy[Bt[78]])(Uy.bb, ee[Bt[2]], [(Pe = ee[Bt[1]], (0, Uy.o)(Uy.C, Pe, []))]) !== Bt[15];
+           return EE[Jq[0]] = Jq[4], typeof EE[Jq[1]] === Jq[101] + Jq[102] && (Jq[1], rp[Jq[103]])(rp.Y, EE[Jq[2]], [(mE = EE[Jq[1]], (0, rp.n)(rp.C, mE, []))]) !== Jq[6];
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5612-L5614` → after: `L6418-L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6418-L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6418-L6420) · [Before (L5612-L5614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5612-L5614)

```diff
-           [gt["Dispat" + Bt[92] + Bt[62]], () => !pP(EventTarget[Bt[81] + Bt[82]][Bt[93] + Bt[92] + Bt[62]], AP)],
-           [gt.PerformanceNow, () => !pP(performance[Bt[94]], nP)],
-           [gt["DateNo" + Bt[18]], () => !pP(Date[Bt[94]], nP)]
+           [Aq["Dispat" + Jq[116] + Jq[111]], () => !Bm(EventTarget[Jq[104] + Jq[105]][Jq[117] + Jq[116] + Jq[111]], fm)],
+           [Aq.PerformanceNow, () => !Bm(performance[Jq[118]], Km)],
+           [Aq.DateNow, () => !Bm(Date[Jq[118]], Km)]
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5616` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6422) · [Before (L5616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5616)

```diff
-         wP = (Bt[1], Uy[Bt[62]])(Bt[15]);
+         Wm = (Jq[1], rp[Jq[57]])(Jq[6]);
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5618` → after: `L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6424) · [Before (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5618)

```diff
-       const TP = (Bt[1], Uy[Bt[62]])(Bt[15]),
+       const Nm = (Jq[1], rp[Jq[57]])(Jq[6]),
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5621-L5623` → after: `L6427-L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6427-L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6427-L6430) · [Before (L5621-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5621-L5623)

```diff
-             ft(ee[Bt[0]] = Bt[1], ee[Bt[3]] = Bt[15]);
-             const Pe = Ut((() => (ee[Bt[3]] = Re(Bt[27]), ee[Bt[3]] !== Bt[15])));
-             return ee[Bt[3]] !== Bt[15] && me === Bt[15] && (me = (Bt[1], At[Bt[98]])(ee[Bt[3]][Bt[46]], ee[Bt[3]][Bt[47]])), Pe
+             yq(EE[Jq[0]] = Jq[1], EE[Jq[19]] = Jq[6]);
+             const mE = Iq((() => (EE[Jq[19]] = cE(Jq[11]), EE[Jq[19]] !== Jq[6])));
+             var XE, uE;
+             return EE[Jq[19]] !== Jq[6] && ME === Jq[6] && (XE = EE[Jq[19]][Jq[31]], uE = EE[Jq[19]][Jq[32]], ME = PD(tD(XE, uE))), mE
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5625` → after: `L6432-L6433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6432-L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6432-L6433) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5625)

```diff
-           [Bt[95] + Bt[96]]: () => {
+           [Jq[119] + Jq[120]]: (...EE) => {
+             EE[Jq[0]] = Jq[1];
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5627-L5630` → after: `L6435-L6438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6435-L6438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6435-L6438) · [Before (L5627-L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5627-L5630)

```diff
-             if (ee === Bt[6]) return Bt[6];
-             if (ze[sP]) return Bt[17];
-             const Pe = Et((() => qe[QP] ? Bt[4] : Bt[1]));
-             return Pe !== Bt[1] ? Pe === Bt[4] ? Bt[4] : Bt[1] : ee === wt ? Bt[1] : ee === Bt[41] ? Bt[41] : (Se(), Ne = Function[Bt[81] + Bt[82]], Me = Bt[103], ye = (...ee) => (ee[Bt[0]] = Bt[2], ee[Bt[1]].writable !== Bt[27]), Ut((() => {
+             if (mE === Jq[4]) return Jq[4];
+             if (zE[qm]) return Jq[7];
+             const XE = Lq((() => OE[Cm] ? Jq[12] : Jq[1]));
+             return XE !== Jq[1] ? XE === Jq[12] ? Jq[12] : Jq[1] : mE === cq ? Jq[1] : mE === Jq[14] ? Jq[14] : (bE(), uE = Function[Jq[104] + Jq[105]], pE = Jq[125], lE = (...EE) => (EE[Jq[0]] = Jq[2], EE[Jq[1]].writable !== Jq[11]), Iq((() => {
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5633` → after: `L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6441) · [Before (L5633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5633)

```diff
-             })) ? Bt[39] : Bt[1]);
+             })) ? Jq[55] : Jq[1]);
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5637-L5638` → after: `L6445-L6446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6445-L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6445-L6446) · [Before (L5637-L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5637-L5638)

```diff
-           [Bt[97] + "tSubChanged"]: (...ee) => {
-             if (ee[Bt[0]] = Bt[1], Ie === Ce || Ge) return Bt[13];
+           [Jq[121] + "tSubChanged"]: (...EE) => {
+             if (EE[Jq[0]] = Jq[1], kE === VE || GE) return Jq[3];
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5643` → after: `L6451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6451) · [Before (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5643)

```diff
-             ft(ee[Bt[0]] = Bt[1], ee[Bt[24]] = vP);
+             yq(EE[Jq[0]] = Jq[1], EE[Jq[19]] = Rm);
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5646` → after: `L6454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6454) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5646)

```diff
-               Ne[Bt[1]] < ee[Bt[24]] && Ve(Ne[Bt[2]]) && (ee[Bt[24]] = Ne[Bt[1]])
+               XE[Jq[1]] < EE[Jq[19]] && TE(XE[Jq[2]]) && (EE[Jq[19]] = XE[Jq[1]])
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5648` → after: `L6456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6456) · [Before (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5648)

```diff
-             return ee[Bt[24]] < vP ? JP[ee[Bt[24]]] : Bt[1]
+             return EE[Jq[19]] < Rm ? sm[EE[Jq[19]]] : Jq[1]
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5650-L5654` → after: `L6458-L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6458-L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6458-L6461) · [Before (L5650-L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5650-L5654)

```diff
-           BQ: () => ce ? LN[Bt[98]] : 8,
-           [Bt[99] + Bt[100] + "Subs"]: (...ee) => {
-             ee[Bt[0]] = Bt[1];
-             const Pe = le[Bt[75]].ZH[Bt[99] + Bt[100]];
-             return typeof Pe === Bt[101] && Pe > Bt[1] ? Pe > Bt[102] ? Bt[102] : Pe : Bt[1]
+           zq: () => dE ? MX[Jq[8]] : Jq[63],
+           [Jq[122] + Jq[123] + "Subs"]: () => {
+             const EE = DE[Jq[103]].XM[Jq[122] + Jq[123]];
+             return typeof EE === Jq[124] && EE > Jq[1] ? EE > Jq[95] ? Jq[95] : EE : Jq[1]
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5656-L5662` → after: `L6463-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6463-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6463-L6470) · [Before (L5656-L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5656-L5662)

```diff
-           ["getCom" + Bt[122]]: (...ee) => {
-             ft(ee[Bt[0]] = Bt[1], ee[-Bt[113]] = Bt[16], eP = Bt[1]);
-             for (let Ne = Bt[1]; Ne < ve; Ne++) tP(Je[Ne], Bt[27]);
-             for (let Ne = Bt[1]; Ne < xP[Bt[0]]; Ne++) ze[xP[Ne][Bt[1]]] && tP(xP[Ne][Bt[2]], Bt[27]);
-             const Pe = Et((() => nt(atob[Bt[103]](), Qe) ? Bt[1] : Bt[2]));
-             Pe === Bt[2] && tP(Bt[55], Bt[27]), Se();
-             const Me = Pe === wt ? wt : Et(((...ee) => {
+           ["getCom" + Jq[137]]: () => {
+             var EE;
+             Em = Jq[1];
+             for (let XE = Jq[1]; XE < RE; XE++) Um(sE[XE], Jq[11]);
+             for (let XE = Jq[1]; XE < Im[Jq[0]]; XE++) zE[Im[XE][Jq[1]]] && Um(Im[XE][Jq[2]], Jq[11]);
+             const mE = Lq((() => Cq(atob[Jq[125]](), CE) ? Jq[1] : Jq[2]));
+             mE === Jq[2] && Um(Jq[58], Jq[11]), bE();
+             const uE = mE === cq ? cq : Lq(((...EE) => {
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5665` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6473) · [Before (L5665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5665)

```diff
-               return Pe === Bt[16] ? wt : Pe[Bt[104]] !== Bt[16] ? Bt[2] : Bt[1]
+               return mE === Jq[5] ? cq : mE[Jq[126]] !== Jq[5] ? Jq[2] : Jq[1]
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5667` → after: `L6475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6475) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5667)

```diff
-             Me === Bt[2] && tP(Bt[105], Bt[27]);
+             uE === Jq[2] && Um(Jq[21], Jq[11]);
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5669` → after: `L6477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6477) · [Before (L5669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5669)

```diff
-             for (let Ne = Bt[1]; Ne < RP[Bt[0]] && !qe; Ne++) ze[RP[Ne][Bt[1]]] && tP(RP[Ne][Bt[2]], Bt[27]);
+             for (let XE = Jq[1]; XE < cm[Jq[0]] && !OE; XE++) zE[cm[XE][Jq[1]]] && Um(cm[XE][Jq[2]], Jq[11]);
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5671-L5672` → after: `L6479-L6481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6479-L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6479-L6481) · [Before (L5671-L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5671-L5672)

```diff
-             ee[Bt[24]] = Bt[15], ve === Bt[1] && (Ae > Bt[1] ? ee[Bt[24]] = pe[Bt[1]] : we ? ee[Bt[24]] = "fp" : ye || (ee[Bt[24]] = ze[LP] ? Bt[106] : ze[mP] ? Bt[107] : Bt[15]));
-             for (let Ne = Bt[1]; Ne < uP[Bt[0]] && !qe; Ne++) ze[uP[Ne][Bt[1]]] && tP(uP[Ne][Bt[2]], Bt[27]);
+             let lE = Jq[6];
+             RE === Jq[1] && (fE > Jq[1] ? lE = BE[Jq[1]] : WE ? lE = "fp" : pE || (lE = zE[Lm] ? Jq[109] : zE[Mm] ? Jq[110] : Jq[6]));
+             for (let XE = Jq[1]; XE < Am[Jq[0]] && !OE; XE++) zE[Am[XE][Jq[1]]] && Um(Am[XE][Jq[2]], Jq[11]);
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5674-L5680` → after: `L6483-L6490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6483-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6483-L6490) · [Before (L5674-L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5674-L5680)

```diff
-               te = (Bt[1], pt[Bt[10]])(),
-               le = te !== Bt[15] && (Bt[1], IP[Bt[108]])(te);
-             le && !qe && tP(te, Bt[13]), Be && tP("ix", Bt[13]), De && tP("il", Bt[13]);
-             for (let Ne = Bt[1]; Ne < Ae; Ne++) tP(pe[Ne], Bt[27]);
-             for (let Ne = Bt[1]; Ne < HP[Bt[0]]; Ne++) ze[HP[Ne][Bt[1]]] && tP(HP[Ne][Bt[2]], Bt[27]);
-             ze[XP] && tP("mk:lk", Bt[27]);
-             const se = (ee => {
+               DE = (Jq[1], sD[Jq[38]])(),
+               qE = DE !== Jq[6] && (Jq[1], Zm[Jq[21]])(DE);
+             qE && !OE && Um(DE, Jq[3]), nE && Um("ix", Jq[3]), iE && Um("il", Jq[3]);
+             for (let XE = Jq[1]; XE < fE; XE++) Um(BE[XE], Jq[11]);
+             for (let XE = Jq[1]; XE < Pm[Jq[0]]; XE++) zE[Pm[XE][Jq[1]]] && Um(Pm[XE][Jq[2]], Jq[11]);
+             zE[om] && Um("mk:lk", Jq[11]);
+             const cE = ((...EE) => {
+               EE[Jq[0]] = Jq[2];
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5682-L5683` → after: `L6492-L6493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6492-L6493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6492-L6493) · [Before (L5682-L5683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5682-L5683)

```diff
-                 if (ee === VP[Pe]) return VP[Pe];
-               return Bt[15]
+                 if (EE[Jq[1]] === Tm[mE]) return Tm[mE];
+               return Jq[6]
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5685-L5687` → after: `L6495-L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6495-L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6495-L6497) · [Before (L5685-L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5685-L5687)

```diff
-             if (se !== Bt[15] && tP(se, Bt[27]), Ne !== Bt[15] && Ze(Ne.emitReplaced) === Bt[27] && tP("mk:em", Bt[27]), jP && tP("3s", Bt[13]), Uy.db && tP("3b", Bt[13]), Se(), Fe && tP("3d", Bt[13]), qe && tP("3g", Bt[13]), te === Bt[15] || le || tP(te, Bt[13]), me !== Bt[15] & … [truncated]
-               const ee = Ze(Ne[Bt[95] + "mMeshHitStac" + Bt[109]]);
-               typeof ee === Bt[45] && (de = (Bt[1], At[Bt[105]])(ee, xe, xe[Bt[0]] - Bt[2]))
+             if (cE !== Jq[6] && Um(cE, Jq[11]), XE !== Jq[6] && HE(XE.emitReplaced) === Jq[11] && Um("mk:em", Jq[11]), hm && Um("3s", Jq[3]), rp[Jq[25]] && Um("3b", Jq[3]), bE(), yE && Um("3d", Jq[3]), OE && Um("3g", Jq[3]), DE === Jq[6] || qE || Um(DE, Jq[3]), ME !== Jq[6] && Um … [truncated]
+               const EE = HE(XE[Jq[119] + "mMeshHitStac" + Jq[127]]);
+               typeof EE === Jq[26] && (JE = aD(EE, IE, IE[Jq[0]] - Jq[2]))
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5689-L5692` → after: `L6499-L6507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6499-L6507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6499-L6507) · [Before (L5689-L5692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5689-L5692)

```diff
-             de !== Bt[15] && tP(de, Bt[13]), he === Bt[15] && LN[Bt[3]] !== Bt[15] && ft(he = (Bt[1], At[Bt[24]])(LN[Bt[3]]), ue = (Bt[1], At[Bt[3]])(LN[Bt[3]], Ze((() => LN[Bt[24]] === Bt[15] ? Bt[15] : (Bt[1], Uy[Bt[111]])(LN[Bt[24]]))))), he !== Bt[15] && tP(he, Bt[13]), ue != … [truncated]
-             const Re = (Bt[1], At[Bt[112]])(LN[Bt[10]], LN[Bt[7]]);
-             if (Re !== Bt[15] && tP(Re, Bt[13]), eP === Bt[1]) return Bt[15];
-             if (ee[Bt[24]] === Bt[15] && be[Bt[1]] && !(Bt[1], Wt[Bt[75]])(ae[Bt[1]]))
+             JE !== Jq[6] && Um(JE, Jq[3]), eE === Jq[6] && MX[Jq[28]] !== Jq[6] && yq(eE = uq(MX[Jq[28]]), AE = Oq(MX[Jq[28]], HE((() => MX[Jq[50]] === Jq[6] ? Jq[6] : (Jq[1], rp[Jq[129]])(MX[Jq[50]]))))), eE !== Jq[6] && Um(eE, Jq[3]), AE !== Jq[6] && Um(AE, Jq[3]), PE === Jq[6] … [truncated]
+             const LE = function(EE, mE) {
+               if (null === EE) return null;
+               let XE = "";
+               for (let uE = RD(EE, "://") + 3; uE < EE.length && "/" !== EE[uE]; uE++) XE += EE[uE];
+               return jD(XE, mE)
+             }(MX[Jq[30]], MX.l);
+             if (LE !== Jq[6] && Um(LE, Jq[3]), Em === Jq[1]) return Jq[6];
+             if (lE === Jq[6] && tE[Jq[1]] && !qD(aE[Jq[1]]))
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5694` → after: `L6509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6509) · [Before (L5694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5694)

```diff
-                 if (be[Ne] && (Bt[1], Wt[Bt[75]])(ae[Ne])) {
+                 if (tE[XE] && qD(aE[XE])) {
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5697` → after: `L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6512) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5697)

```diff
-                   ft(ae[Bt[1]] = ee, be[Bt[1]] = Bt[27]);
+                   yq(aE[Jq[1]] = EE, tE[Jq[1]] = Jq[11]);
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5699-L5701` → after: `L6514-L6518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6514-L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6514-L6518) · [Before (L5699-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5699-L5701)

```diff
-                 } if (ft(ee[Bt[6]] = Bt[1], ee[Bt[4]] = ee[Bt[24]] === Bt[15] ? Bt[1] : Ye), ee[Bt[4]] > Bt[1] && te !== Bt[15] && le && !qe) {
-               for (let Pe = ee[Bt[4]]; Pe > Bt[1]; Pe--) ft(ae[Pe] = ae[Pe - Bt[2]], be[Pe] = be[Pe - Bt[2]]);
-               ft(ae[Bt[1]] = te, be[Bt[1]] = Bt[13], ee[Bt[6]] = Bt[2], ee[Bt[4]]++)
+                 } let TE = Jq[1],
+               hE = lE === Jq[6] ? Jq[1] : UE;
+             if (hE > Jq[1] && DE !== Jq[6] && qE && !OE) {
+               for (let EE = hE; EE > Jq[1]; EE--) yq(aE[EE] = aE[EE - Jq[2]], tE[EE] = tE[EE - Jq[2]]);
+               yq(aE[Jq[1]] = DE, tE[Jq[1]] = Jq[3], TE = Jq[2], hE++)
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5703-L5710` → after: `L6520-L6551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6520-L6551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6520-L6551) · [Before (L5703-L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5703-L5710)

```diff
-             if (ee[Bt[105]] = Bt[1], PP++ % Bt[6] === Bt[2])
-               for (let Ne = Bt[2]; Ne < eP; Ne++) lP(Ne) < lP(ee[Bt[105]]) && (ee[Bt[105]] = Ne);
-             const Le = ae[ee[Bt[105]]];
-             (be[ee[Bt[105]]] ? qP : MP)[Le] = NP++;
-             const Ve = ee[Bt[105]] >= ee[Bt[6]] && ee[Bt[105]] < ee[Bt[4]];
-             if (!be[ee[Bt[105]]] || Le === ee[Bt[24]] || ee[Bt[105]] === Bt[1] && !Ve) return Le === Bt[62] ? (Bt[1], Wt.B)(ze[hP], Wt[Bt[3]]) : Le;
-             const je = (ee[-Bt[113]] = ee[Bt[24]]) !== Bt[15] && ee[-Bt[113]] !== void Bt[1] ? ee[-Bt[113]] : ae[Bt[1]];
-             return je !== yP && ft(yP = je, YP = (Bt[1], Uy[Bt[62]])(Bt[15])), YP[Le] ??= (Bt[1], Wt[Bt[18]])(Le, je)
+             let jE = Jq[1];
+             if (mm++ % Jq[4] === Jq[2])
+               for (let XE = Jq[2]; XE < Em; XE++) Dm(XE) < Dm(jE) && (jE = XE);
+             const QE = aE[jE];
+             (tE[jE] ? Om : um)[QE] = Xm++;
+             const SE = jE >= TE && jE < hE;
+             if (!tE[jE] || QE === lE || jE === Jq[1] && !SE) return QE === Jq[111] ? function(EE) {
+               let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
+               if ("string" !== typeof EE) return "t";
+               const XE = AD(EE, 0);
+               if (null === XE || EE.length - XE.where > 200) return "t";
+               let uE = "";
+               for (let qE = XE.where; qE < EE.length; qE++) uE += EE[qE];
+               if (!ID(uE)) return "t";
+               let OE = 2;
+               for (let qE = 0; qE < EE.length;) {
+ ... (16 more added lines; see GitHub link above)
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5713-L5714` → after: `L6554-L6555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6554-L6555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6554-L6555) · [Before (L5713-L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5713-L5714)

```diff
-       let gP = MM[Bt[91]][Bt[114]];
-       const GP = () => WP !== MM[Bt[91]][Bt[114]] ? WP : gP;
+       let wm = pu[Jq[113]][Jq[130]];
+       const Gm = () => Qm !== pu[Jq[113]][Jq[130]] ? Qm : wm;
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5716` → after: `L6557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6557) · [Before (L5716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5716)

```diff
-         BP = Bt[6],
+         Vm = Jq[4],
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5725-L5726` → after: `L6566-L6567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6566-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6566-L6567) · [Before (L5725-L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5725-L5726)

```diff
-             if (typeof Pe === Bt[76] + Bt[77] && !(ee[Bt[1]] instanceof Pe) && !(Bt[1], Uy.F)(ee[Bt[1]])) return WP = MM[Bt[91]].NotEvent, Bt[1];
-             if (ee[Bt[1]].isTrusted === Bt[13]) return Bt[1];
+             if (typeof mE === Jq[101] + Jq[102] && !(EE[Jq[1]] instanceof mE) && !(Jq[1], rp.H)(EE[Jq[1]])) return Qm = pu[Jq[113]].NotEvent, Jq[1];
+             if (EE[Jq[1]].isTrusted === Jq[3]) return Jq[1];
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5729` → after: `L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6570) · [Before (L5729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5729)

```diff
-             return Ne < Bt[25] ? (WP = MM[Bt[91]]["FewPropertie" + Bt[87]], Bt[1]) : DP()
+             return XE < Jq[45] ? (Qm = pu[Jq[113]]["FewPropertie" + Jq[114]], Jq[1]) : im()
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5742` → after: `L6583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6583) · [Before (L5742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5742)

```diff
-           ft(ee[Bt[0]] = Bt[6], ee[-Bt[118]] = Bt[16]);
+           yq(EE[Jq[0]] = Jq[4], EE[Jq[19]] = Jq[5]);
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5744` → after: `L6585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6585) · [Before (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5744)

```diff
-               ee[-Bt[118]] = ee[Bt[2]]()
+               EE[Jq[19]] = EE[Jq[2]]()
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5747` → after: `L6588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6588) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5747)

```diff
-           wP[Ne] = [ee[Bt[1]], () => !Pe || ee[Bt[2]]() !== ee[-Bt[118]]]
+           Wm[XE] = [EE[Jq[1]], () => !mE || EE[Jq[2]]() !== EE[Jq[19]]]
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5749` → after: `L6590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6590) · [Before (L5749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5749)

```diff
-         tR: (...ee) => {
+         KI: (...EE) => {
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5753-L5758` → after: `L6594-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6594-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6594-L6599) · [Before (L5753-L5758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5753-L5758)

```diff
-             if (ft(ee[Bt[0]] = Bt[2], ee[Bt[115]] = Bt[16], ee[Bt[24]] = Bt[16]), Ne !== Bt[15]) {
-               const Pe = Ze(Ne.et),
-                 Me = "v3" === Pe ? Bt[17] : "v5" === Pe ? Bt[40] : "v6" === Pe ? Bt[41] : Bt[6];
-               Me !== Bt[6] && (BP = Me);
-               const qe = Ze(Ne["inbuil" + Bt[120] + Bt[121]]);
-               typeof qe === Bt[101] && qe >= Bt[1] && qe <= Bt[117] && (qe | Bt[1]) === qe && (CP = qe), ft(ee[Bt[115]] = Ze(Ne.reflectApplyHit), ee[Bt[24]] = Ze(Ne.definerHit))
+             if (yq(EE[Jq[0]] = Jq[2], EE[Jq[132]] = Jq[5], EE[-Jq[133]] = Jq[5]), XE !== Jq[6]) {
+               const mE = HE(XE.yq),
+                 uE = "v3" === mE ? Jq[7] : "v5" === mE ? Jq[13] : "v6" === mE ? Jq[14] : Jq[4];
+               uE !== Jq[4] && (Vm = uE);
+               const OE = HE(XE["inbuil" + Jq[135] + Jq[136]]);
+               typeof OE === Jq[124] && OE >= Jq[1] && OE <= Jq[131] && (OE | Jq[1]) === OE && (Ym = OE), yq(EE[Jq[132]] = HE(XE.reflectApplyHit), EE[-Jq[133]] = HE(XE.definerHit))
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5760` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6601) · [Before (L5760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5760)

```diff
-             const Pe = ee[Bt[1]] ? Bt[116] : "11" === ee[Bt[24]] ? Bt[117] : "13" === ee[Bt[24]] ? 13 : ee[Bt[115]] !== Bt[16] && ee[Bt[115]] !== Bt[15] ? Bt[6] : "10" === ee[Bt[24]] ? Bt[25] : "12" === ee[Bt[24]] ? 12 : Bt[1];
+             const mE = EE[Jq[1]] ? Jq[77] : "11" === EE[-Jq[133]] ? Jq[131] : "13" === EE[-Jq[133]] ? Jq[79] : EE[Jq[132]] !== Jq[5] && EE[Jq[132]] !== Jq[6] ? Jq[4] : "10" === EE[-Jq[133]] ? Jq[45] : "12" === EE[-Jq[133]] ? Jq[84] : Jq[1];
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5762-L5763` → after: `L6603-L6604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6603-L6604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6603-L6604) · [Before (L5762-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5762-L5763)

```diff
-           })(Pe), rP++ % 10 === Bt[1] && (KP(), Ut((() => !nt(qe[ye][Bt[103]][Bt[103]](), Qe))) && (gP = gP === MM[Bt[91]][Bt[119]] ? MM[Bt[91]][Bt[119]] : MM[Bt[91]].Fr), Ut((() => !nt(qe[ye][Bt[103]](), Qe))) && (gP = MM[Bt[91]][Bt[119]])), {
-             flags: Pe ? MM[Bt[105]].Butto : Bt[1],
+           })(mE), nm++ % 10 === Jq[1] && (jm(), Iq((() => !Cq(OE[pE][Jq[125]][Jq[125]](), CE))) && (wm = wm === pu[Jq[113]][Jq[134]] ? pu[Jq[113]][Jq[134]] : pu[Jq[113]].Fr), Iq((() => !Cq(OE[pE][Jq[125]](), CE))) && (wm = pu[Jq[113]][Jq[134]])), {
+             flags: mE ? pu[Jq[115]].Butto : Jq[1],
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5765-L5768` → after: `L6606-L6609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6606-L6609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6606-L6609) · [Before (L5765-L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5765-L5768)

```diff
-               [MM[Bt[112]].PhysicsVersion, BP],
-               [MM[Bt[112]]["Inbuil" + Bt[120] + Bt[121]], CP],
-               [MM[Bt[112]]["AltCom" + Bt[122]], fP],
-               [MM[Bt[112]]["ProbeUsedPro" + Bt[74]], GP()]
+               [pu[Jq[114]].PhysicsVersion, Vm],
+               [pu[Jq[114]]["Inbuil" + Jq[135] + Jq[136]], Ym],
+               [pu[Jq[114]]["AltCom" + Jq[137]], km],
+               [pu[Jq[114]]["ProbeUsedPro" + Jq[128]], Gm()]
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5775` → after: `L6616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6616) · [Before (L5775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5775)

```diff
-     (0, ON.q)(kY.Q);
+     (0, aX.s)(wl.M);
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5866` → after: `L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6707) · [Before (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5866)

```diff
-         if (this.stopped) return cN.b;
+         if (this.stopped) return tX.c;
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5896` → after: `L6737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6737) · [Before (L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5896)

```diff
-               qe = aN(Me > 0 ? Pe / Me : Pe > 0 ? le.volume : 0),
+               OE = Eu(uE > 0 ? mE / uE : mE > 0 ? DE.volume : 0),
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5930` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6771) · [Before (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5930)

```diff
-     }((0, mN.c)(), !0);
+     }((0, eX.d)(), !0);
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5933` → after: `L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6774) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5933)

```diff
-         client: String(TP.b)
+         client: String(Fm.d)
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5983` → after: `L6824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6824) · [Before (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5983)

```diff
-           return 0 === ye.size ? Pe : Pe.catch((() => Ye(ee, "join")))
+           return 0 === pE.size ? mE : mE.catch((() => lE(EE, "join")))
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5987` → after: `L6828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6828) · [Before (L5987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5987)

```diff
-       load: ee => (0, be.l)(zl, ee),
+       load: EE => (0, Em.m)(mC, EE),
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5990` → after: `L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6831) · [Before (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5990)

```diff
-       markLoaded: he.o
+       markLoaded: eE.r
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5996-L5997` → after: `L6837-L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6837-L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6837-L6838) · [Before (L5996-L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5996-L5997)

```diff
-         const Pe = (0, RM.Qb)(ee);
-         return "greenville" === Pe ? !(0, RM.Jb)(ee) : "classic" !== Pe ? Ft.has(Pe) : !(0, oP.h)(ee) && !St.has((0, RM.Jb)(ee))
+         const mE = (0, Mu.Ab)(EE);
+         return "greenville" === mE ? !(0, Mu.ub)(EE) : "classic" !== mE ? tU.has(mE) : !(0, wm.k)(EE) && !ED.has((0, Mu.ub)(EE))
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6022` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6863) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6022)

```diff
-         await ee.ensure(null !== (Pe = null === (Ne = Ys) || void 0 === Ne ? void 0 : Ne.joinedGlLook()) && void 0 !== Pe ? Pe : "classic")
+         await EE.ensure(null !== (mE = null === (XE = fC) || void 0 === XE ? void 0 : XE.joinedGlLook()) && void 0 !== mE ? mE : "classic")
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6024` → after: `L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6865) · [Before (L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6024)

```diff
-         throw new be.d(Me)
+         throw new Em.b(uE)
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6036` → after: `L6877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6877) · [Before (L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6036)

```diff
-           console.error(`${It} a startup listener threw`, Pe)
+           console.error(`${bq} a startup listener threw`, mE)
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6083` → after: `L6927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6927) · [Before (L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6083)

```diff
-       as = null,
+       zI = null,
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6105` → after: `L6950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6950) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6105)

```diff
-       hQ = ee => (ee[0] !== bY.b.Board && ee[0] !== bY.b.Leaderboard || (mQ = !0), [0, 0]),
+       VI = EE => (EE[0] !== cU.e.Board && EE[0] !== cU.e.Leaderboard || (nI = !0), [0, 0]),
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6121` → after: `L6966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6966) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6121)

```diff
-       console.warn(`${It} chunk cancels from the server this session: ${ee}`)
+       console.warn(`${bq} chunk cancels from the server this session: ${EE}`)
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6146` → after: `L6991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6991) · [Before (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6146)

```diff
-         if (null !== Ne && Ne !== this.join && (this.join = Ne, this.marked = 0), null === this.join || (null === Me ? !qe : Me !== this.join)) return 0;
+         if (null !== XE && XE !== this.join && (this.join = XE, this.marked = 0), null === this.join || (null === uE ? !OE : uE !== this.join)) return 0;
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6155-L6156` → after: `L7000-L7001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7000-L7001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7000-L7001) · [Before (L6155-L6156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6155-L6156)

```diff
-     const oQ = new tq.b(new FM.c),
-       gQ = new lq.b(new FM.c, {
+     const Ac = new AO.c(new hu.e),
+       Pc = new PO.b(new hu.e, {
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6181` → after: `L7026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7026) · [Before (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6181)

```diff
-           const Pe = qM.Y.PlayerBound | qM.Z.PlayerChunk;
+           const mE = lu.eb.PlayerBound | lu.fb.PlayerChunk;
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6185` → after: `L7030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7030) · [Before (L6185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6185)

```diff
-     }(Qq.k);
+     }(JO.i);
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6191-L6192` → after: `L7036-L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7036-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7036-L7037) · [Before (L6191-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6191-L6192)

```diff
-           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GN.k;
-           this.Dx = ee, this.hidden = Pe, this.countdown = null, this.stuckJoins = 0, this.stuck = null, this.restoringShown = !1, this.published = null
+           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX.g;
+           this.DI = EE, this.hidden = mE, this.countdown = null, this.stuckJoins = 0, this.NO = null, this.restoringShown = !1, this.published = null
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6195` → after: `L7040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7040) · [Before (L6195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6195)

```diff
-           this.end(), this.countdown = new GN.d(15e3, (() => {
+           this.end(), this.countdown = new nX.b(15e3, (() => {
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6207` → after: `L7052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7052) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6207)

```diff
-           this.restoringShown = ee, this.show(this.stuck)
+           this.restoringShown = EE, this.show(this.NO)
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6210` → after: `L7055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7055) · [Before (L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6210)

```diff
-           this.stuck = ee;
+           this.NO = EE;
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6212` → after: `L7057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7057) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6212)

```diff
-           Pe !== this.published && (this.published = Pe, this.Dx(Pe))
+           mE !== this.published && (this.published = mE, this.DI(mE))
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6215` → after: `L7060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7060) · [Before (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6215)

```diff
-         le.l.Dx(he.e, ee)
+         DE.n.DI(eE.g, EE)
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6219` → after: `L7064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7064) · [Before (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6219)

```diff
-           this.Dx = ee, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
+           this.DI = EE, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6246` → after: `L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7091) · [Before (L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6246)

```diff
-           ee !== this.shown && (this.shown = ee, this.Dx(ee))
+           EE !== this.shown && (this.shown = EE, this.DI(EE))
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6249` → after: `L7094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7094) · [Before (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6249)

```diff
-         le.l.Dx(he.l, ee), cQ.restoring(ee)
+         DE.n.DI(eE.p, EE), zc.restoring(EE)
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6254` → after: `L7099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7099) · [Before (L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6254)

```diff
-           this.Tx = ee, this.now = Pe, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.AI = EE, this.now = mE, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6271` → after: `L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7116) · [Before (L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6271)

```diff
-           return null !== Pe && ee - Pe.atMs < 3e4 ? Pe : null
+           return null !== mE && EE - mE.atMs < 3e4 ? mE : null
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6281` → after: `L7126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7126) · [Before (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6281)

```diff
-               firstLostAtMs: null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.firstLostAtMs) && void 0 !== Pe ? Pe : ee.lostAtMs,
+               firstLostAtMs: null !== (mE = null === uE || void 0 === uE ? void 0 : uE.firstLostAtMs) && void 0 !== mE ? mE : EE.lostAtMs,
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6285` → after: `L7130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7130) · [Before (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6285)

```diff
-             this.Tx(`webgl_restored_${qe}_${ee.delay}`, `WebGL2 context restored (${qe}, wasm)`)
+             this.AI(`webgl_restored_${OE}_${EE.delay}`, `WebGL2 context restored (${OE}, wasm${(0,jX.h)()})`)
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6293` → after: `L7138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7138) · [Before (L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6293)

```diff
-               Me = null === Ne ? ee.delay : (0, ZN.k)(this.now() - Ne.firstLostAtMs),
+               uE = null === XE ? EE.delay : (0, hX.l)(this.now() - XE.firstLostAtMs),
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6295` → after: `L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7140) · [Before (L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6295)

```diff
-             this.Tx(`webgl_rejoin_${qe}_${Me}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.AI(`webgl_rejoin_${OE}_${uE}`, `WebGL2 context not restored: rejoining (wasm${(0,jX.h)()})`)
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6303` → after: `L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7148) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6303)

```diff
-             delay: (0, ZN.k)(this.now() - ee),
+             delay: (0, hX.l)(this.now() - EE),
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6311` → after: `L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7156) · [Before (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6311)

```diff
-           this.deps = ee, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = EE, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 611. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6346` → after: `L7191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7191) · [Before (L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6346)

```diff
-             Me = () => this.lastLostAtMs + HN.c + 5e3,
+             uE = () => this.lastLostAtMs + oX.b + 5e3,
```

#### 612. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6364` → after: `L7209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7209) · [Before (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6364)

```diff
-           const Pe = (0, kN.i)(this.storage);
+           const mE = (0, sX.h)(this.storage);
```

#### 613. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6382-L6383` → after: `L7227-L7228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7227-L7228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7227-L7228) · [Before (L6382-L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6382-L6383)

```diff
-             } = (0, kN.n)(ee, Pe - Ne);
-             this.deps.Tx(Me, qe)
+             } = (0, sX.j)(EE, mE - XE);
+             this.deps.AI(uE, OE)
```

#### 614. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6393-L6394` → after: `L7238-L7239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7238-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7238-L7239) · [Before (L6393-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6393-L6394)

```diff
-         Tx: BM.reportRenderRecovery,
-         probe: () => DN("rust_webgl1" === (0, kY.Q)()),
+         AI: ku.reportRenderRecovery,
+         probe: () => RX("rust_webgl1" === (0, wl.M)()),
```

#### 615. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6421` → after: `L7266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7266) · [Before (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6421)

```diff
-         renderer: iN.d[Ne]
+         renderer: dX.e[XE]
```

#### 616. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6423` → after: `L7268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7268) · [Before (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6423)

```diff
-       return ee === Pe ? Me : {
+       return EE === mE ? uE : {
```

#### 617. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6432` → after: `L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7277) · [Before (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6432)

```diff
-       return Fl ??= Promise.all([Ne.e(219), Ne.e(110), Ne.e(125), Ne.e(296), Ne.e(315), Ne.e(200), Ne.e(295), Ne.e(132), Ne.e(294), Ne.e(116), Ne.e(61), Ne.e(199), Ne.e(354), Ne.e(353), Ne.e(87)]).then((() => Ne(55020))).then((ee => (Vl = ee, Object.assign(globalThis, {
+       return Zq ??= Promise.all([XE.e(208), XE.e(104), XE.e(119), XE.e(296), XE.e(281), XE.e(189), XE.e(280), XE.e(110), XE.e(279), XE.e(58), XE.e(188), XE.e(340), XE.e(339), XE.e(83)]).then((() => XE(53950))).then((EE => (rq = EE, Object.assign(globalThis, {
```

#### 618. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6440-L6441` → after: `L7285-L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7285-L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7285-L7286) · [Before (L6440-L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6440-L6441)

```diff
-       return dl ??= Ne.e(85).then((() => Ne(56009))).catch((ee => {
-         throw dl = null, new be.d(ee)
+       return kq ??= XE.e(81).then((() => XE(54766))).catch((EE => {
+         throw kq = null, new Em.b(EE)
```

#### 619. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6466-L6467` → after: `L7311-L7312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7311-L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7311-L7312) · [Before (L6466-L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6466-L6467)

```diff
-       Xl || (Xl = !0, HY.f.setHost(new Hx), (0, iM.n)(), xY.e.setFollower(pR), Object.assign(globalThis, {
-         bloxdPreviews: HY.f
+       Yq || (Yq = !0, il.e.setHost(new kc), (0, au.i)(), Hl.g.setFollower(IM), Object.assign(globalThis, {
+         bloxdPreviews: il.e
```

#### 620. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6480` → after: `L7325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7325) · [Before (L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6480)

```diff
-       Hl = !0, Px = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Nx = !Px, console.info(`${It} starting`), Px && !(0, SM.h)(window.location.pathname) || lL(), ul || (ul = !0, (0, he.lb)(new CN(Cx, eR, mx)), (0, Le.n)(new fN), (0, he.kb)(n … [truncated]
+       Vq = !0, sc = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Rc = !sc, console.info(`${bq} starting`), sc && !(0, ju.d)(window.location.pathname) || wM(), nq || (nq = !0, (0, eE.lb)(new kX(HL, RL, nc)), (0, LE.q)(new rX), (0, eE.ib)(n … [truncated]
```

#### 621. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6483` → after: `L7328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7328) · [Before (L6483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6483)

```diff
-         Pe = rt("9u7f287qgs", (() => {
+         mE = oq("cblch87d3f6", (() => {
```

#### 622. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6485-L6486` → after: `L7330-L7331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7330-L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7330-L7331) · [Before (L6485-L6486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6485-L6486)

```diff
-           return null !== (ee = null === (Pe = wl) || void 0 === Pe ? void 0 : Pe.ws) && void 0 !== ee ? ee : null
-         }), ee, "xkfnmhdwet")
+           return null !== (EE = null === (mE = IC) || void 0 === mE ? void 0 : mE.ws) && void 0 !== EE ? EE : null
+         }), EE, "gchlkzoyps")
```

#### 623. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6488` → after: `L7333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7333) · [Before (L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6488)

```diff
-         console.error(`${It} probes`, Me)
+         console.error(`${bq} probes`, uE)
```

#### 624. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6491-L6492` → after: `L7336-L7337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7336-L7337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7336-L7337) · [Before (L6491-L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6491-L6492)

```diff
-         const ee = (0, py.o)(),
-           Pe = (0, py.k)();
+         const EE = (0, Vp.n)(),
+           mE = (0, Vp.i)();
```

#### 625. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6505` → after: `L7350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7350) · [Before (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6505)

```diff
-             lobby: null !== (Pe = Ne.get("lobby")) && void 0 !== Pe ? Pe : null
+             lobby: null !== (mE = XE.get("lobby")) && void 0 !== mE ? mE : null
```

#### 626. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6508` → after: `L7353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7353) · [Before (L6508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6508)

```diff
-         if (ee) return (0, oP.h)(ee.game) && nR().request(), void jx(ee.game, ee.lobby);
+         if (EE) return (0, wm.k)(EE.game) && LM().request(), void mL(EE.game, EE.lobby);
```

#### 627. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6514` → after: `L7359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7359) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6514)

```diff
-               await (0, be.j)(ee), os = yR(new WebSocket(Pe)), null !== os && RY.d.setGame(null), Sx()
+               await (0, Em.h)(EE), eI = WL(new WebSocket(mE)), null !== eI && hl.e.setGame(null), tc()
```

#### 628. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6516` → after: `L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7361) · [Before (L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6516)

```diff
-               console.error(`${It} ?ws=${Pe} did not attach`, Me)
+               console.error(`${bq} ?ws=${mE} did not attach`, uE)
```

#### 629. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6528-L6530` → after: `L7373-L7375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7373-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7373-L7375) · [Before (L6528-L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6528-L6530)

```diff
-         const se = (0, kY.jb)();
-         let Qe = await (0, kY.cb)();
-         if (SR(Qe) && (0, bP.f)(ZR, Date.now(), bP.d)) {
+         const qE = (0, wl.db)();
+         let CE = await (0, wl.Z)();
+         if (mM(CE) && (0, mX.g)(XM, Date.now(), mX.d)) {
```

#### 630. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6538` → after: `L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7383) · [Before (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6538)

```diff
-               console.warn(`${It} ${Ne}: waiting for a WebGL context`);
+               console.warn(`${bq} ${XE}: waiting for a WebGL context`);
```

#### 631. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6543` → after: `L7388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7388) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6543)

```diff
-                     const ee = await (0, kY.nb)();
+                     const EE = await (0, wl.fb)();
```

#### 632. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6545` → after: `L7390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7390) · [Before (L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6545)

```diff
-                       JL: ee
+                       gL: EE
```

#### 633. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6549` → after: `L7394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7394) · [Before (L6549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6549)

```diff
-                     const Ne = (0, pP.k)("blockedAfterLoss" === Pe ? "graphicsLost" : "noContext");
+                     const XE = (0, fm.m)("blockedAfterLoss" === mE ? "graphicsLost" : "noContext");
```

#### 634. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6563` → after: `L7408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7408) · [Before (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6563)

```diff
-                   detail: `${Ne}; ${ee}`,
+                   detail: `${XE}; ${EE}`,
```

#### 635. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6570` → after: `L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7415) · [Before (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6570)

```diff
-                 } : ((0, VP.f)("/"), null)
+                 } : ((0, ym.h)("/"), null)
```

#### 636. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6573` → after: `L7418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7418) · [Before (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6573)

```diff
-                 JL: te
+                 gL: UE
```

#### 637. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6575` → after: `L7420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7420) · [Before (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6575)

```diff
-               if (!(0, HM.z)(te)) {
+               if (!(0, Ju.x)(UE)) {
```

#### 638. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6577` → after: `L7422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7422) · [Before (L6577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6577)

```diff
-                 const ee = null !== (le = null === te || void 0 === te ? void 0 : te.backend) && void 0 !== le ? le : "none";
+                 const EE = null !== (DE = null === UE || void 0 === UE ? void 0 : UE.backend) && void 0 !== DE ? DE : "none";
```

#### 639. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6588` → after: `L7433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7433) · [Before (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6588)

```diff
-                 }), null !== te && (0, kY.gb)(te.backend)
+                 }), null !== UE && (0, wl.bb)(UE.backend)
```

#### 640. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6597` → after: `L7442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7442) · [Before (L6597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6597)

```diff
-           Qe = Pe.JL
+           CE = mE.gL
```

#### 641. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6600` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7445) · [Before (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6600)

```diff
-           const Ne = (0, HM.z)(ee) ? jR(ee, Pe) : null;
+           const XE = (0, Ju.x)(EE) ? uM(EE, mE) : null;
```

#### 642. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6602` → after: `L7447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7447) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6602)

```diff
-           console.warn(`${It} ${Ne.detail}: picking again in ${FR} ms`), await new Promise((ee => {
+           console.warn(`${bq} ${XE.detail}: picking again in ${EM} ms`), await new Promise((EE => {
```

#### 643. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6605-L6606` → after: `L7450-L7451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7450-L7451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7450-L7451) · [Before (L6605-L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6605-L6606)

```diff
-           const Me = await (0, kY.nb)();
-           if (!(0, HM.z)(Me)) {
+           const uE = await (0, wl.fb)();
+           if (!(0, Ju.x)(uE)) {
```

#### 644. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6610-L6611` → after: `L7455-L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7455-L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7455-L7456) · [Before (L6610-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6610-L6611)

```diff
-               backend: null !== (qe = null === Me || void 0 === Me ? void 0 : Me.backend) && void 0 !== qe ? qe : "none"
-             }), null !== Me && (0, kY.gb)(Me.backend)
+               backend: null !== (OE = null === uE || void 0 === uE ? void 0 : uE.backend) && void 0 !== OE ? OE : "none"
+             }), null !== uE && (0, wl.bb)(uE.backend)
```

#### 645. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6615` → after: `L7460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7460) · [Before (L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6615)

```diff
-         if ((0, BM.setCrashBackend)((0, HM.z)(xe) ? "unsupported" : null !== (Pe = null === xe || void 0 === xe ? void 0 : xe.backend) && void 0 !== Pe ? Pe : "none"), (0, HM.z)(xe)) return function(ee) {
+         if ((0, ku.setCrashBackend)((0, Ju.x)(IE) ? "unsupported" : null !== (mE = null === IE || void 0 === IE ? void 0 : IE.backend) && void 0 !== mE ? mE : "none"), (0, Ju.x)(IE)) return function(EE) {
```

#### 646. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6622` → after: `L7467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7467) · [Before (L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6622)

```diff
-           if (qe && (0, aP.n)()) return (0, BM.reportNoBackendRetry)("reload", Pe, Ne, Me), void WR(`${Ne}, again after ${FR} ms`);
+           if (OE && (0, EX.k)()) return (0, ku.reportNoBackendRetry)("reload", mE, XE, uE), void lM(`${XE}, again after ${EM} ms`);
```

#### 647. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6625` → after: `L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7470) · [Before (L6625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6625)

```diff
-             afterReload: String(aP.B)
+             afterReload: String(EX.r)
```

#### 648. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6628` → after: `L7473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7473) · [Before (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6628)

```diff
-         if ((0, Uq.p)("render")) try {
+         if ((0, YO.k)("render")) try {
```

#### 649. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6631` → after: `L7476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7476) · [Before (L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6631)

```diff
-           } = await Promise.all([Ne.e(110), Ne.e(69)]).then((() => Ne(7631)));
+           } = await Promise.all([XE.e(104), XE.e(65)]).then((() => XE(7608)));
```

#### 650. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6636` → after: `L7481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7481) · [Before (L6636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6636)

```diff
-         if ((0, Uq.p)("renderlite")) try {
+         if ((0, YO.k)("renderlite")) try {
```

#### 651. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6639` → after: `L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7484) · [Before (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6639)

```diff
-           } = await Promise.all([Ne.e(351), Ne.e(70)]).then((() => Ne(56021)));
+           } = await Promise.all([XE.e(337), XE.e(66)]).then((() => XE(54777)));
```

#### 652. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6644` → after: `L7489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7489) · [Before (L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6644)

```diff
-         if ((0, Uq.p)("stall")) try {
+         if ((0, YO.k)("stall")) try {
```

#### 653. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6647` → after: `L7492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7492) · [Before (L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6647)

```diff
-           } = await Ne.e(79).then((() => Ne(56030)));
+           } = await XE.e(75).then((() => XE(54780)));
```

#### 654. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6652` → after: `L7497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7497) · [Before (L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6652)

```diff
-         if ((0, Uq.p)("spawn")) try {
+         if ((0, YO.k)("spawn")) try {
```

#### 655. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6655` → after: `L7500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7500) · [Before (L6655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6655)

```diff
-           } = await Ne.e(78).then((() => Ne(56033)));
+           } = await XE.e(74).then((() => XE(54786)));
```

#### 656. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6658` → after: `L7503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7503) · [Before (L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6658)

```diff
-               const Pe = (0, be.i)();
+               const mE = (0, Em.f)();
```

#### 657. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6663` → after: `L7508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7508) · [Before (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6663)

```diff
-               return null !== (Me = null === (qe = (0, be.i)()) || void 0 === qe ? void 0 : qe.chunks.isLoaded(ee, Pe, Ne)) && void 0 !== Me && Me
+               return null !== (uE = null === (OE = (0, Em.f)()) || void 0 === OE ? void 0 : OE.chunks.isLoaded(EE, mE, XE)) && void 0 !== uE && uE
```

#### 658. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6669` → after: `L7514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7514) · [Before (L6669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6669)

```diff
-         if ((0, Uq.p)("playercount")) try {
+         if ((0, YO.k)("playercount")) try {
```

#### 659. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6672` → after: `L7517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7517) · [Before (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6672)

```diff
-           } = await Promise.all([Ne.e(352), Ne.e(67)]).then((() => Ne(56037)));
+           } = await Promise.all([XE.e(338), XE.e(64)]).then((() => XE(54795)));
```

#### 660. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6677` → after: `L7522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7522) · [Before (L6677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6677)

```diff
-         if ((0, Uq.p)("renderprobe")) try {
+         if ((0, YO.k)("renderprobe")) try {
```

#### 661. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6680` → after: `L7525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7525) · [Before (L6680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6680)

```diff
-           } = await Ne.e(71).then((() => Ne(56046)));
+           } = await XE.e(67).then((() => XE(54804)));
```

#### 662. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6685-L6687` → after: `L7530-L7532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7530-L7532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7530-L7532) · [Before (L6685-L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6685-L6687)

```diff
-         if ("webgl" === (null === xe || void 0 === xe ? void 0 : xe.backend) && Px && "address" !== aP.r.reason) {
-           const ee = (0, Dy.e)(xe);
-           null !== ee && (0, eN.i)(ee)
+         if ("webgl" === (null === IE || void 0 === IE ? void 0 : IE.backend) && sc && "address" !== EX.m.reason) {
+           const EE = (0, Gp.c)(IE);
+           null !== EE && (0, XX.h)(EE)
```

#### 663. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6689-L6694` → after: `L7534-L7541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7534-L7541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7534-L7541) · [Before (L6689-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6689-L6694)

```diff
-         const Le = null !== (Me = null === xe || void 0 === xe ? void 0 : xe.backend) && void 0 !== Me ? Me : null;
-         RQ.adapter = null !== (qe = null === xe || void 0 === xe ? void 0 : xe.adapter) && void 0 !== qe ? qe : null, RQ.boundAtMs = null, RQ.indirectHangs = null, RQ.restoresSkipped = null;
-         const me = !(0, HM.Ib)();
-         null === xe || (0, HM.K)(xe.reason) || console.info(`${It} drawing with ${xe.backend}: ${xe.reason}`);
-         const ue = (0, kY.M)();
-         pe("previews"), Al(!0), (0, be.o)((ee => {
+         const cE = null !== (uE = null === IE || void 0 === IE ? void 0 : IE.backend) && void 0 !== uE ? uE : null;
+         wI.adapter = null !== (OE = null === IE || void 0 === IE ? void 0 : IE.adapter) && void 0 !== OE ? OE : null, wI.boundAtMs = null, rC = null, wI.indirectHangs = null, wI.restoresSkipped = null;
+         const LE = !(0, Ju.Pb)();
+         GI = EE => {
+           hM(EE, pu.kd.WEBGPU, SX.d.losses, pu.kd.LOST, LE, cE)
+         }, null === IE || (0, Ju.O)(IE.reason) || console.info(`${bq} drawing with ${IE.backend}: ${IE.reason}`);
+         const ME = (0, wl.J)();
+         BE("previews"), DC(!0), (0, Em.r)((EE => {
```

#### 664. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6698` → after: `L7545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7545) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6698)

```diff
-               hQ = ee.rasterText, Gs = ee.setTextLocalPlayer, ee.setTextLocalPlayer(null !== (Pe = null === (Ne = gs) || void 0 === Ne ? void 0 : Ne.info.playerDbId) && void 0 !== Pe ? Pe : null), uQ = ee.drainTextRerasters, HQ = ee.loadTextIcons, ee.warmText((() => vQ)), ee.text … [truncated]
+               VI = EE.rasterText, PI = EE.setTextLocalPlayer, EE.setTextLocalPlayer(null !== (mE = null === (XE = AI) || void 0 === XE ? void 0 : XE.info.playerDbId) && void 0 !== mE ? mE : null), YI = EE.drainTextRerasters, kI = EE.loadTextIcons, EE.warmText((() => Dc)), EE.text … [truncated]
```

#### 665. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6706` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7553) · [Before (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6706)

```diff
-             }), DQ = ee.watchTouchWalkKeys(be.i))
+             }), lc = EE.watchTouchWalkKeys(Em.f))
```

#### 666. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6708-L6709` → after: `L7555-L7556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7555-L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7555-L7556) · [Before (L6708-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6708-L6709)

```diff
-         })), (0, be.k)(zl).catch((ee => {
-           console.warn(`${It} the game code did not load: a join asks again`, ee)
+         })), (0, Em.l)(mC).catch((EE => {
+           console.warn(`${bq} the game code did not load: a join asks again`, EE)
```

#### 667. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6711` → after: `L7558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7558) · [Before (L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6711)

```diff
-         const He = (0, kY.t)(xe);
+         const AE = (0, wl.r)(IE);
```

#### 668. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6713-L6715` → after: `L7560-L7562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7560-L7562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7560-L7562) · [Before (L6713-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6713-L6715)

```diff
-         const Xe = "webgl" === Le ? (0, fY.k)() : null;
-         null !== Xe && (0, fY.e)(Xe).catch((ee => {
-           console.warn(`${It} WebGL2's ${Xe} look did not download: a join asks again`, ee)
+         const PE = "webgl" === cE ? (0, lU.d)() : null;
+         null !== PE && (0, lU.b)(PE).catch((EE => {
+           console.warn(`${bq} WebGL2's ${PE} look did not download: a join asks again`, EE)
```

#### 669. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6718-L6719` → after: `L7565-L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7565-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7565-L7566) · [Before (L6718-L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6718-L6719)

```diff
-         const Fe = (0, Mq.b)();
-         "loading" === (0, GP.w)() && (ne(), pe("load"));
+         const TE = (0, lO.d)();
+         "loading" === (0, nm.y)() && (KE(), BE("load"));
```

#### 670. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6723-L6727` → after: `L7570-L7574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7570-L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7570-L7574) · [Before (L6723-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6723-L6727)

```diff
-               const Pe = null !== ee && void 0 !== ee ? ee : document.createElement("canvas");
-               Pe.id = "wasm-game-canvas", (0, oY.m)();
-               const Ne = (0, BN.d)(),
-                 Me = (0, BN.g)(Ne);
-               Pe.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, TY.i)(Pe, Me), (0, BN.b)(Pe, Ne), Pe.width = Me.bufferWidth, Pe.height = Me.bufferHeight;
+               const mE = null !== EE && void 0 !== EE ? EE : document.createElement("canvas");
+               mE.id = "wasm-game-canvas", (0, tl.r)();
+               const XE = (0, YX.f)(),
+                 uE = (0, YX.h)(XE);
+               mE.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, al.h)(mE, uE), (0, YX.e)(mE, XE), mE.width = uE.bufferWidth, mE.height = uE.bufferHeight;
```

#### 671. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6730` → after: `L7577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7577) · [Before (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6730)

```diff
-             }(ee), Ve = Iq(de, Fe, "webgl" === Le, null === ee && null === (0, kY.W)()), qx = {
+             }(EE), JE = pp(oE, TE, "webgl" === cE, null === EE && null === (0, wl.Q)()), fc = {
```

#### 672. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6743` → after: `L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7590) · [Before (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6743)

```diff
-                   null === (ee = KQ) || void 0 === ee || ee.glContextLost(Ne, Me, null !== (Pe = null !== (qe = !1 === (null === (ye = Sl) || void 0 === ye ? void 0 : ye.isStopped) ? Sl.addDistanceInUse() : null) && void 0 !== qe ? qe : null === (Ye = JL()) || void 0 === Ye ? voi … [truncated]
+                   null === (EE = Xc) || void 0 === EE || EE.glContextLost(XE, uE, null !== (mE = null !== (OE = !1 === (null === (pE = dq) || void 0 === pE ? void 0 : pE.isStopped) ? dq.addDistanceInUse() : null) && void 0 !== OE ? OE : null === (lE = Ce()) || void 0 === lE ? voi … [truncated]
```

#### 673. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6754` → after: `L7601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7601) · [Before (L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6754)

```diff
-             (0, BM.showUnsupported)((0, pP.s)("fetch"), Vt.h.fetch, `the previews did not load: ${String(rP)}`)
+             (0, ku.showUnsupported)((0, fm.p)("fetch"), aU.c.fetch, `the previews did not load: ${String(Gm)}`)
```

#### 674. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6758` → after: `L7605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7605) · [Before (L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6758)

```diff
-         ne(), pe("loading" === (0, GP.w)() ? "load" : "build");
+         KE(), BE("loading" === (0, nm.y)() ? "load" : "build");
```

#### 675. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6766` → after: `L7613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7613) · [Before (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6766)

```diff
-             (0, BM.showUnsupported)((0, pP.s)("fetch"), Vt.h.fetch, `the ${null!==Le&&void 0!==Le?Le:"client"} build did not load: ${String(rP)}`)
+             (0, ku.showUnsupported)((0, fm.p)("fetch"), aU.c.fetch, `the ${null!==cE&&void 0!==cE?cE:"client"} build did not load: ${String(Gm)}`)
```

#### 676. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6769-L6772` → after: `L7616-L7619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7616-L7619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7616-L7619) · [Before (L6769-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6769-L6772)

```diff
-         const Ke = (0, kY.o)(),
-           ve = !Ke && !0 !== Be.n.getItem(it),
-           Ue = !Ke && "loading" === (0, GP.w)();
-         pe("load"), await (0, DY.c)(Se, {
+         const bE = (0, wl.k)(),
+           jE = !bE && !0 !== nE.j.getItem(Hq),
+           RE = !bE && "loading" === (0, nm.y)();
+         BE("load"), await (0, Gl.b)(yE, {
```

#### 677. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6774` → after: `L7621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7621) · [Before (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6774)

```diff
-         }), Ue && !(0, GP.N)() && await (0, DY.c)(Se, {
+         }), RE && !(0, nm.M)() && await (0, Gl.b)(yE, {
```

#### 678. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6779-L6782` → after: `L7626-L7629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7626-L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7626-L7629) · [Before (L6779-L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6779-L6782)

```diff
-         const oe = (0, GP.p)();
-         if (!(0, GP.N)() && ("compile" === oe || "instantiate" === oe) && (0, GP.H)()) {
-           const ee = (0, GP.i)();
-           console.warn(`${It} the wasm client did not ${oe} here (${ee}): loading it again`);
+         const NE = (0, nm.q)();
+         if (!(0, nm.M)() && ("compile" === NE || "instantiate" === NE) && (0, nm.I)()) {
+           const EE = (0, nm.f)();
+           console.warn(`${bq} the wasm client did not ${NE} here (${EE}): loading it again`);
```

#### 679. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6810-L6812` → after: `L7657-L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7657-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7657-L7659) · [Before (L6810-L6812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6810-L6812)

```diff
-             outOfMemory: () => (0, YM.b)((0, GP.m)()),
-             retryable: GP.H,
-             stepDownMemory: () => "instantiate" !== (0, GP.p)() || !kR() || (0, oM.r)() ? "none" : "halve" === (0, oM.n)() ? "halved" : "spent",
+             outOfMemory: () => (0, Du.e)((0, nm.m)()),
+             retryable: nm.I,
+             stepDownMemory: () => "instantiate" !== (0, nm.q)() || !UM() || (0, vu.s)() ? "none" : "halve" === (0, vu.p)() ? "halved" : "spent",
```

#### 680. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6819` → after: `L7666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7666) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6819)

```diff
-           } = Pe, qe = Me ? ee : (0, GP.i)();
+           } = mE, OE = uE ? EE : (0, nm.f)();
```

#### 681. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6831-L6835` → after: `L7678-L7682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7678-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7678-L7682) · [Before (L6831-L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6831-L6835)

```diff
-         if (!(0, GP.N)()) {
-           (0, GP.J)() && "compile" !== oe && "instantiate" !== oe && Be.n.setItem(it, !0);
-           const ee = (0, GP.p)();
-           if (Ee("instantiate" === ee || null === ee ? `instantiate_${Ae((0,GP.m)())}` : ee), "call" === ee) zL({
-             site: VM.y,
+         if (!(0, nm.M)()) {
+           (0, nm.K)() && "compile" !== NE && "instantiate" !== NE && nE.j.setItem(Hq, !0);
+           const EE = (0, nm.q)();
+           if (xE("instantiate" === EE || null === EE ? `instantiate_${fE((0,nm.m)())}` : EE), "call" === EE) le({
+             site: Hu.q,
```

#### 682. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6840` → after: `L7687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7687) · [Before (L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6840)

```diff
-             const Pe = null !== ee && void 0 !== ee ? ee : "instantiate",
+             const mE = null !== EE && void 0 !== EE ? EE : "instantiate",
```

#### 683. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6842` → after: `L7689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7689) · [Before (L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6842)

```diff
-                 (0, BM.showUnsupported)((0, pP.s)(Pe), Vt.h[Pe], (0, GP.i)())
+                 (0, ku.showUnsupported)((0, fm.p)(mE), aU.c[mE], (0, nm.f)())
```

#### 684. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6844` → after: `L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7691) · [Before (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6844)

```diff
-               Me = "compile" === oe || "instantiate" === oe ? oe : ee;
+               uE = "compile" === NE || "instantiate" === NE ? NE : EE;
```

#### 685. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6846-L6850` → after: `L7693-L7697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7693-L7697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7693-L7697) · [Before (L6846-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6846-L6850)

```diff
-               const ee = we || (0, YM.b)((0, GP.m)());
-               if (Px && (ee && kR() ? !Te && "spent" !== (0, oM.n)(Date.now(), !0) : (0, aP.n)())) {
-                 const Pe = (0, GP.i)();
-                 return (0, BM.reportLoadReload)((0, pP.s)(Me), Vt.h[Me], Pe), WR(`the wasm client ${ee?"ran out of memory to":"did not"} ${Me} here (${Pe})`), null
-               }(0, BM.showUnsupported)(ee ? "memory" : (0, pP.s)(Me), Vt.h[Me], (0, GP.i)())
+               const EE = gE || (0, Du.e)((0, nm.m)());
+               if (sc && (EE && UM() ? !WE && "spent" !== (0, vu.p)(Date.now(), !0) : (0, EX.k)())) {
+                 const mE = (0, nm.f)();
+                 return (0, ku.reportLoadReload)((0, fm.p)(uE), aU.c[uE], mE), lM(`the wasm client ${EE?"ran out of memory to":"did not"} ${uE} here (${mE})`), null
+               }(0, ku.showUnsupported)(EE ? "memory" : (0, fm.p)(uE), aU.c[uE], (0, nm.f)())
```

#### 686. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6852` → after: `L7699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7699) · [Before (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6852)

```diff
-               const ee = [Se.url().href, OP.i.url().href];
+               const EE = [yE.url().href, am.h.url().href];
```

#### 687. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6855` → after: `L7702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7702) · [Before (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6855)

```diff
-                 error: (0, GP.i)(),
+                 error: (0, nm.f)(),
```

#### 688. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6864-L6865` → after: `L7711-L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7711-L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7711-L7712) · [Before (L6864-L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6864-L6865)

```diff
-         0 === Lx && (0, BP.E)(Se.url()) && (0, BM.reportUnstreamedCoreLoad)();
-         const re = (0, GP.A)();
+         0 === vc && (0, Ym.P)(yE.url()) && (0, ku.reportUnstreamedCoreLoad)();
+         const wE = (0, nm.C)();
```

#### 689. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6871` → after: `L7718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7718) · [Before (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6871)

```diff
-             wasm: re.gR()
+             wasm: wE.Hc()
```

#### 690. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6874-L6878` → after: `L7721-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7721-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7721-L7725) · [Before (L6874-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6874-L6878)

```diff
-             sL: ee
-           } = Se.bindings, Pe = ee.mG();
-           if (Pe !== MM.y) return Ee("core_other"), zL({
-             site: VM.d,
-             error: `core ABI ${Pe}, page ABI ${MM.y}`,
+             lL: EE
+           } = yE.bindings, mE = EE.eZ();
+           if (mE !== pu.L) return xE("core_other"), le({
+             site: Hu.b,
+             error: `core ABI ${mE}, page ABI ${pu.L}`,
```

#### 691. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6881` → after: `L7728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7728) · [Before (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6881)

```diff
-           const [Ne, Me] = (0, MM.De)();
+           const [XE, uE] = (0, pu.Be)();
```

#### 692. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6884-L6885` → after: `L7731-L7732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7731-L7732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7731-L7732) · [Before (L6884-L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6884-L6885)

```diff
-           return Ee(`core_${Ae(rP)}`), zL({
-             site: VM.d,
+           return xE(`core_${fE(Gm)}`), le({
+             site: Hu.b,
```

#### 693. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6891` → after: `L7738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7738) · [Before (L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6891)

```diff
-         const Ie = new VM.i(Ce, GP.t, {
+         const YE = new Hu.f(vE, nm.r, {
```

#### 694. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6898-L6899` → after: `L7745-L7746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7745-L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7745-L7746) · [Before (L6898-L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6898-L6899)

```diff
-                   if (ee.site === VM.e && (0, HM.D)(ee.error)) return "frames_refused";
-                   return ee.site === Ot && (0, HM.F)(ee.error) ? "start_failed" : null
+                   if (EE.site === Hu.d && (0, Ju.D)(EE.error)) return "frames_refused";
+                   return EE.site === hq && (0, Ju.E)(EE.error) ? "start_failed" : null
```

#### 695. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6902-L6903` → after: `L7749-L7750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7749-L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7749-L7750) · [Before (L6902-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6902-L6903)

```diff
-                 if (null !== (0, HM.Ab)(qe, Me, (0, dM.b)(ee.error))) return (0, BM.countRenderLost)(qe, ee.error, RQ), !1;
-                 return HN.C.reloaded(null, !1), (0, BM.reportRenderReload)("webgpu", "start_failed" === qe ? 0 : 1, Ne, {
+                 if (null !== (0, Ju.Fb)(OE, uE, (0, yu.e)(EE.error))) return (0, ku.countRenderLost)(OE, EE.error, wI), !1;
+                 return oX.L.reloaded(null, !1), (0, ku.reportRenderReload)("webgpu", "start_failed" === OE ? 0 : 1, XE, {
```

#### 696. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6917-L6923` → after: `L7764-L7796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7764-L7796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7764-L7796) · [Before (L6917-L6923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6917-L6923)

```diff
-             let qe, ye = 0;
-             void 0 !== ee.find((ee => {
-               let {
-                 code: Pe
-               } = ee;
-               return Pe === MM.K.RenderDeviceLost
-             })) && ((0, kY.F)(), (0, XN.h)(), (0, iP.l)((0, HN.h)((0, hN.l)())), aQ.deviceLost(), "webgpu" === Le && ((0, dM.e)(LQ), HN.C.lost(), ye = zN.d.lost(kl) ? zN.d.restored : 0, qe = ye > 0 ? `hiddenRestore${ye}` : void 0)), null === (Ne = KQ) || void 0 === Ne || Ne.coreE … [truncated]
+             let OE, pE, lE = 0;
+             if (void 0 !== EE.find((EE => {
+                 let {
+                   code: mE
+                 } = EE;
+                 return mE === pu.W.RenderDeviceLost
+               })) && ((0, wl.D)(), (0, JX.g)(), (0, dm.n)((0, oX.k)((0, AX.j)())), Qc.deviceLost(), "webgpu" === cE)) {
+               const EE = (0, yu.i)(vI);
+               pE = function(EE) {
+                 const {
+                   lost: mE,
+                   nowMs: XE,
+                   drewAtMs: uE,
+                   visibilityChangedAtMs: OE,
+                   hidden: pE,
+                   animationFrameAtMs: lE
+ ... (17 more added lines; see GitHub link above)
```

#### 697. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6927-L6928` → after: `L7800-L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7800-L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7800-L7801) · [Before (L6927-L6928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6927-L6928)

```diff
-                 return ee === MM.K.EnvUnknownSky ? (0, BM.unknownSkyWords)(PN.b.get("skyBox")) : ee === MM.K.RenderDeviceLost ? (0, BM.deviceLossWords)(Pe, RQ.boundAtMs, performance.now(), ye, (0, iP.h)()) : (0, gN.K)(null === (Ne = LQ) || void 0 === Ne ? void 0 : Ne.uG(ee, Pe),  … [truncated]
-               }), qe)
+                 return EE === pu.W.EnvUnknownSky ? (0, ku.unknownSkyWords)(aE.d.get("skyBox")) : EE === pu.W.RenderDeviceLost ? (0, ku.deviceLossWords)(mE, wI.boundAtMs, performance.now(), lE, (0, dm.j)()) : (0, vX.H)(null === (XE = vI) || void 0 === XE ? void 0 : XE.bZ(EE, mE),  … [truncated]
+               }), OE, pE)
```

#### 698. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6934` → after: `L7807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7807) · [Before (L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6934)

```diff
-               return Pe === MM.K.EnvUnknownSky
+               return mE === pu.W.EnvUnknownSky
```

#### 699. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6938-L6990` → after: `L7811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7811) · [Before (L6938-L6990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6938-L6990)

```diff
-             ! function(ee, Pe, Ne, Me, qe, ye) {
-               var Ye;
-               if ((0, kY.g)()) return;
-               const te = Pe === MM.ed.WEBGPU,
-                 le = Me === MM.ed.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-                 se = Me === MM.ed.RESTORE_LOST,
-                 Qe = (0, dM.h)(LQ),
-                 xe = te && "lost" === le && function(ee) {
-                   let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, HN.h)((0, hN.l)()),
-                     Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
-                   return !("hidden" !== Pe || void 0 === ee || !(0, ZN.r)(ee)) && (0, bP.f)(jN, Ne, KN)
-                 }(null === Qe || void 0 === Qe ? void 0 : Qe.message),
-                 Le = te && (0, HN.j)(RQ.adapter, Ne, "lost" === le, se && !xe);
-               null === (Ye = KQ) || void 0 === Ye || Ye.reload(te, Ne, le, null === Qe || void 0 === Qe ? void 0 : Qe.message);
-               const me = te && !xe ? (0, HM.Ab)(le, qe, Qe) : null;
-               if (null !== me) {
- ... (37 more removed lines; see GitHub link above)
+             hM(YE, EE, mE, XE, LE, cE)
```

#### 700. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6994` → after: `L7815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7815) · [Before (L6994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6994)

```diff
-             ee.kind === MM.Z.SkyImages ? null === (Pe = Ps) || void 0 === Pe || Pe.onEvent(ee.payload) : ee.kind === MM.Z.EnvLighting && (Ns = 1 === ee.payload[0])
+             EE.kind === pu.eb.SkyImages ? null === (mE = SC) || void 0 === mE || mE.onEvent(EE.payload) : EE.kind === pu.eb.EnvLighting && (iC = 1 === EE.payload[0])
```

#### 701. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7016` → after: `L7837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7837) · [Before (L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7016)

```diff
-                   !1 !== Pe || ee.isStopped ? !0 === Pe && console.info(`${It} terrain textures handed over again after the renderer lost them`) : console.warn(`${It} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== mE || EE.isStopped ? !0 === mE && console.info(`${bq} terrain textures handed over again after the renderer lost them`) : console.warn(`${bq} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 702. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7028` → after: `L7849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7849) · [Before (L7028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7028)

```diff
-               if (ee.forEachNetOut(dL), hL(ee), (0, VM.N)(ee, {
+               if (EE.forEachNetOut(tM), rM(EE), (0, Hu.J)(EE, {
```

#### 703. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7040` → after: `L7861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7861) · [Before (L7040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7040)

```diff
-           Ie.setAntiCheatProbes(Tt(GP.t, ee.checks)), ee.watchHeld(gt.CoreFrame, (() => Ie.frame)), ee.watchHeld(gt.GlueFrame, (() => Ce.frame));
+           YE.setAntiCheatProbes(Mq(nm.r, EE.checks)), EE.watchHeld(Aq.CoreFrame, (() => YE.frame)), EE.watchHeld(Aq.GlueFrame, (() => vE.frame));
```

#### 704. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7044-L7046` → after: `L7865-L7867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7865-L7867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7865-L7867) · [Before (L7044-L7046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7044-L7046)

```diff
-             Ne.tR(ee.tR());
-             const qe = (0, Uy.gb)((() => {
-               Ne.tR(ee.tR())
+             XE.KI(EE.KI());
+             const OE = (0, rp.bb)((() => {
+               XE.KI(EE.KI())
```

#### 705. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7048` → after: `L7869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7869) · [Before (L7048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7048)

```diff
-             let ye = 6 * (0, Uy.X)() | 0;
+             let pE = 6 * (0, rp.S)() | 0;
```

#### 706. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7057` → after: `L7878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7878) · [Before (L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7057)

```diff
-             return (0, Jt.g)(te), {
+             return (0, SD.i)(UE), {
```

#### 707. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7064` → after: `L7885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7885) · [Before (L7064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7064)

```diff
-                 Ne.value(MM.h.ProbeUsedProp, ee.usedProp()), 0 !== Me && Ne.setFlags(Me)
+                 XE.value(pu.s.ProbeUsedProp, EE.usedProp()), 0 !== uE && XE.setFlags(uE)
```

#### 708. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7067` → after: `L7888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7888) · [Before (L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7067)

```diff
-                 (0, Uy.kb)(qe), (0, vt.f)(Ye), (0, Jt.f)(te)
+                 (0, rp.eb)(OE), (0, iD.d)(lE), (0, SD.g)(UE)
```

#### 709. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7073` → after: `L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7894) · [Before (L7073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7073)

```diff
-               Me = Ie.rings.input.writeRecord(MM.zb.AntiCheat, ee, Pe, Ne, 0)
+               uE = YE.rings.input.writeRecord(pu.Cb.AntiCheat, EE, mE, XE, 0)
```

#### 710. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7078` → after: `L7899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7899) · [Before (L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7078)

```diff
-         ml = (ee, Pe, Ne) => Ie.rings.cmd.writeCmd(ee, Pe, Ne), hl = ee => Ie.rings.cmd.growForCmd(ee), zs = !1, JR(), (0, be.r)(Ie, {
+         Gq = (EE, mE, XE) => YE.rings.cmd.writeCmd(EE, mE, XE), vq = EE => YE.rings.cmd.growForCmd(EE), uI = !1, qM(), (0, Em.u)(YE, {
```

#### 711. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7080` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7901) · [Before (L7080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7080)

```diff
-           memory: GP.t,
+           memory: nm.r,
```

#### 712. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7092` → after: `L7913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7913) · [Before (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7092)

```diff
-           options: PN.b,
+           options: aE.d,
```

#### 713. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7105` → after: `L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7926) · [Before (L7105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7105)

```diff
-             return null !== (null !== (Pe = null === (Ne = vR()) || void 0 === Ne ? void 0 : Ne.modelUrl(ee)) && void 0 !== Pe ? Pe : null)
+             return null !== (null !== (mE = null === (XE = CM()) || void 0 === XE ? void 0 : XE.modelUrl(EE)) && void 0 !== mE ? mE : null)
```

#### 714. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7113` → after: `L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7934) · [Before (L7113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7113)

```diff
-         }), (0, ae.C)({
+         }), (0, tE.G)({
```

#### 715. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7124` → after: `L7945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7945) · [Before (L7124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7124)

```diff
-             (0, vP.e)()
+             (0, Bm.d)()
```

#### 716. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7130` → after: `L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7951) · [Before (L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7130)

```diff
-         }), cl = (0, ae.w)((() => {
+         }), hC = (0, tE.x)((() => {
```

#### 717. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7132-L7133` → after: `L7953-L7954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7953-L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7953-L7954) · [Before (L7132-L7133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7132-L7133)

```diff
-           const Pe = (0, be.i)();
-           null === (ee = (0, be.n)()) || void 0 === ee || ee.followCursorAim(!0 === (null === Pe || void 0 === Pe ? void 0 : Pe.isSessionLive) ? Pe : null)
+           const mE = (0, Em.f)();
+           null === (EE = (0, Em.q)()) || void 0 === EE || EE.followCursorAim(!0 === (null === mE || void 0 === mE ? void 0 : mE.isSessionLive) ? mE : null)
```

#### 718. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7139` → after: `L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7960) · [Before (L7139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7139)

```diff
-         const Oe = (0, oM.i)(),
+         const rE = (0, vu.l)(),
```

#### 719. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7141` → after: `L7962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7962) · [Before (L7141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7141)

```diff
-         Il = Oe.basis, (0, qq.f)((0, OM.c)(null === ce ? null : (0, TM.t)(ce), (0, OM.h)())), fl = ce;
+         yC = rE.basis, (0, LO.f)((0, tu.d)(null === ZE ? null : (0, Gu.r)(ZE), (0, tu.g)())), TC = ZE;
```

#### 720. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7146-L7147` → after: `L7967-L7968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7967-L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7967-L7968) · [Before (L7146-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7146-L7147)

```diff
-         const qP = new by.d(eP, (() => Ce.vL()), (ee => {
-           Ie.crash(VM.r, ee)
+         const Om = new Il.c(dE, (() => vE.WL()), (EE => {
+           YE.crash(Hu.k, EE)
```

#### 721. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7149` → after: `L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7970) · [Before (L7149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7149)

```diff
-         Bl = qP, Cl = qP, (0, aM.n)(wL), null !== ce && qP.setCeiling(Math.min((0, by.m)(ce), PP, (0, oM.k)()));
+         oC = Om, JC = Om, (0, mO.n)(Ae), null !== ZE && Om.setCeiling(Math.min((0, Il.j)(ZE), mm, (0, vu.o)()));
```

#### 722. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7153` → after: `L7974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7974) · [Before (L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7153)

```diff
-             return null !== Pe && (null === fl || Pe < fl) && (fl = Pe, (0, qq.f)((0, OM.c)((0, TM.t)(Pe), (0, OM.h)()))), Pe
+             return null !== mE && (null === TC || mE < TC) && (TC = mE, (0, LO.f)((0, tu.d)((0, Gu.r)(mE), (0, tu.g)()))), mE
```

#### 723. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7155` → after: `L7976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7976) · [Before (L7155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7155)

```diff
-             1 === Pe ? (0, BM.reportMemoryShed)(ee, Ne, Wl) : console.warn(`${It} wasm memory: shed again (${ee}): shed ${Pe}`, Ne.wasmMemoryShed)
+             1 === mE ? (0, ku.reportMemoryShed)(EE, XE, XC) : console.warn(`${bq} wasm memory: shed again (${EE}): shed ${mE}`, XE.wasmMemoryShed)
```

#### 724. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7157-L7159` → after: `L7978-L7980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7978-L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7978-L7980) · [Before (L7157-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7157-L7159)

```diff
-           const ee = (0, HM.gb)(re),
-             Pe = new et.d(MP, {
-               storedChunks: () => Ce.JG(),
+           const EE = (0, Ju.lb)(wE),
+             mE = new LU.e(um, {
+               storedChunks: () => vE.sZ(),
```

#### 725. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7162` → after: `L7983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7983) · [Before (L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7162)

```diff
-                 return null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.vG()) && void 0 !== Pe ? Pe : 0
+                 return null !== (mE = null === EE || void 0 === EE ? void 0 : EE.wZ()) && void 0 !== mE ? mE : 0
```

#### 726. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7165` → after: `L7986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7986) · [Before (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7165)

```diff
-               jsHeapFloorBytes: (0, et.l)((0, Pq.e)())
+               jsHeapFloorBytes: (0, LU.l)((0, OO.d)())
```

#### 727. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7167` → after: `L7988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7988) · [Before (L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7167)

```diff
-           qP.setFootprint(Pe), st(Pe), (0, hY.i)({
+           Om.setFootprint(mE), bU(mE), (0, Ql.h)({
```

#### 728. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7170` → after: `L7991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7991) · [Before (L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7170)

```diff
-               return null !== (ee = null === (Ne = Pe.last()) || void 0 === Ne ? void 0 : Ne.totalBytes) && void 0 !== ee ? ee : null
+               return null !== (EE = null === (XE = mE.last()) || void 0 === XE ? void 0 : XE.totalBytes) && void 0 !== EE ? EE : null
```

#### 729. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7173` → after: `L7994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7994) · [Before (L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7173)

```diff
-           }), (0, Nq.h)("wasm", qP, jL)
+           }), (0, pO.k)("wasm", Om, Oe)
```

#### 730. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7176-L7178` → after: `L7997-L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R7997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L7997-L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7997-L7999) · [Before (L7176-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7176-L7178)

```diff
-         const [yP, YP] = (0, IM.d)(), tP = (0, hY.c)();
-         JQ = (0, OM.i)((ee => {
-           const Pe = (0, OM.k)(ee, (0, OM.h)());
+         const [pm, lm] = (0, du.g)(), Um = (0, Ql.c)();
+         Uc = (0, tu.h)((EE => {
+           const mE = (0, tu.p)(EE, (0, tu.g)());
```

#### 731. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7180` → after: `L8001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8001) · [Before (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7180)

```diff
-           const Ne = (0, mY.g)(Pe, tP.distanceCeiling());
+           const XE = (0, zl.e)(mE, Um.distanceCeiling());
```

#### 732. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7185-L7190` → after: `L8006-L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8006-L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8006-L8011) · [Before (L7185-L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7185-L7190)

```diff
-         }), Ie.setAmbientOcclusion(!0 !== Be.k.getItem("disableAmbientOcclusion")), Ie.setPoseLod(!0 !== Be.k.getItem(Ge.M)), Ie.setReleaseHiddenDayNight(function(ee, Pe) {
-           return "ios" === ee || "rust_webgl1" === Pe
-         }((0, bM.pageOperatingSystem)(), (0, kY.Q)())), Ie.setDebugLog(MM.R.Look, !0), Ie.setDebugLog(MM.R.CameraSet, !0), (0, mt.startLookDebug)("wasm", {
-           look: () => Ie.takeDebugLog(MM.R.Look),
-           cameraSets: () => Ie.takeDebugLog(MM.R.CameraSet)
-         }), (0, Uq.p)("remesh") && (Ie.setDebugLog(MM.R.Remesh, !0), lP = () => Ie.takeDebugLog(MM.R.Remesh), dt = new Xt((0, ht.l)(), lP));
+         }), YE.setAmbientOcclusion(!0 !== nE.f.getItem("disableAmbientOcclusion")), YE.setPoseLod(!0 !== nE.f.getItem(GE.cb)), YE.setReleaseHiddenDayNight(function(EE, mE, XE) {
+           return null !== XE && void 0 !== XE ? XE : "ios" === EE || "rust_webgl1" === mE
+         }((0, XO.pageOperatingSystem)(), (0, wl.M)(), (0, mD.d)())), YE.setDebugLog(pu.$.Look, !0), YE.setDebugLog(pu.$.CameraSet, !0), (0, QU.startLookDebug)("wasm", {
+           look: () => YE.takeDebugLog(pu.$.Look),
+           cameraSets: () => YE.takeDebugLog(pu.$.CameraSet)
+         }), (0, YO.k)("remesh") && (YE.setDebugLog(pu.$.Remesh, !0), Dm = () => YE.takeDebugLog(pu.$.Remesh), dU = new ZU(YU(), Dm));
```

#### 733. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7194-L7196` → after: `L8015-L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8015-L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8015-L8017) · [Before (L7194-L7196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7194-L7196)

```diff
-             ye = ee => Be.k.getItem(ee);
-           qe.sync(ye, Pe), (0, VN._)();
-           const Ye = (0, le.m)("customBindingsChanged", (() => {
+             pE = EE => nE.f.getItem(EE);
+           OE.sync(pE, mE), (0, yX.W)();
+           const lE = (0, DE.q)("customBindingsChanged", (() => {
```

#### 734. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7199` → after: `L8020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8020) · [Before (L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7199)

```diff
-           (0, Rq.n)(Pe);
+           (0, yO.h)(mE);
```

#### 735. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7201` → after: `L8022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8022) · [Before (L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7201)

```diff
-             se = (0, ae.w)((() => {
+             qE = (0, tE.x)((() => {
```

#### 736. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7203` → after: `L8024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8024) · [Before (L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7203)

```diff
-               te.size > 0 && (0, Lq.m)() && !0 === (null === (ee = (0, be.i)()) || void 0 === ee ? void 0 : ee.localPlayerAlive()) && le.l.Dx("usedKeyboard")
+               UE.size > 0 && (0, bO.r)() && !0 === (null === (EE = (0, Em.f)()) || void 0 === EE ? void 0 : EE.localPlayerAlive()) && DE.n.DI("usedKeyboard")
```

#### 737. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7205` → after: `L8026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8026) · [Before (L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7205)

```diff
-             Qe = xy.b.heldSizer((() => (0, BN.k)(ee))),
+             CE = Hp.c.heldSizer((() => (0, YX.o)(EE))),
```

#### 738. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7207` → after: `L8028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8028) · [Before (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7207)

```diff
-               prevents: ee => qe.prevents(ee) && !(0, Lq.H)(),
+               prevents: EE => OE.prevents(EE) && !(0, bO.K)(),
```

#### 739. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7209` → after: `L8030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8030) · [Before (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7209)

```diff
-                 qe.moves(ee) && (te.add(ee), (0, Lq.m)() ? le.l.Dx("usedKeyboard") : Qq.k && (0, FP.k)(FP.d.get("gameState")) && !(0, Lq.u)() && le.l.Dx(he.U))
+                 OE.moves(EE) && (UE.add(EE), (0, bO.r)() ? DE.n.DI("usedKeyboard") : JO.i && (0, bm.k)(bm.e.get("gameState")) && !(0, bO.y)() && DE.n.DI(eE.R))
```

#### 740. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7218` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8039) · [Before (L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7218)

```diff
-                 Sy.j.measure(ee.getBoundingClientRect()), (0, Ry.n)()
+                 Kp.h.measure(EE.getBoundingClientRect()), (0, hp.p)()
```

#### 741. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7222-L7223` → after: `L8043-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8043-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8043-L8044) · [Before (L7222-L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7222-L7223)

```diff
-                 const Ne = (0, BN.n)(ee, Pe),
-                   Me = xy.b.onRelease(Pe),
+                 const XE = (0, YX.s)(EE, mE),
+                   uE = Hp.c.onRelease(mE),
```

#### 742. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7231` → after: `L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8052) · [Before (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7231)

```diff
-                 Sy.j.measure(ee.getBoundingClientRect())
+                 Kp.h.measure(EE.getBoundingClientRect())
```

#### 743. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7234-L7235` → after: `L8055-L8056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8055-L8056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8055-L8056) · [Before (L7234-L7235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7234-L7235)

```diff
-               touchUiShown: () => FP.d.get("isTouchScreen"),
-               ctrlCombosAreGames: Lq.m,
+               touchUiShown: () => bm.e.get("isTouchScreen"),
+               ctrlCombosAreGames: bO.r,
```

#### 744. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7241` → after: `L8062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8062) · [Before (L7241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7241)

```diff
-             Re = (0, JM.d)(Pe);
+             cE = (0, fu.c)(mE);
```

#### 745. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7243` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8064) · [Before (L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7243)

```diff
-             Ye(), se(), (0, Rq.n)(null), Re(), xe()
+             lE(), qE(), (0, yO.h)(null), cE(), IE()
```

#### 746. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7248` → after: `L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8069) · [Before (L7248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7248)

```diff
-           })), !Fs && (0, ky.d)(ee, qe) && (0, ky.b)((() => {
+           })), !tC && (0, wp.d)(EE, OE) && (0, wp.c)((() => {
```

#### 747. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7259-L7260` → after: `L8080-L8081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8080-L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8080-L8081) · [Before (L7259-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7259-L7260)

```diff
-         Qx = (0, GP.S)((() => {
-           "call" === (0, GP.p)() && Ie.crash(VM.y, (0, GP.m)())
+         Fc = (0, nm.Q)((() => {
+           "call" === (0, nm.q)() && YE.crash(Hu.q, (0, nm.m)())
```

#### 748. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7262` → after: `L8083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8083) · [Before (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7262)

```diff
-         const xP = (0, VM.Q)(Ie.rings.worker, (() => {
+         const Im = (0, Hu.N)(YE.rings.worker, (() => {
```

#### 749. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7274` → after: `L8095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8095) · [Before (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7274)

```diff
-               const Pe = (0, be.n)();
+               const mE = (0, Em.q)();
```

#### 750. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7293` → after: `L8114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8114) · [Before (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7293)

```diff
-                 if (!Me || Pe) return void Ne.Tx(Me);
+                 if (!uE || mE) return void XE.AI(uE);
```

#### 751. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7295` → after: `L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8116) · [Before (L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7295)

```diff
-                   Ne.Tx(!0)
+                   XE.AI(!0)
```

#### 752. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7304-L7305` → after: `L8125-L8126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8125-L8126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8125-L8126) · [Before (L7304-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7304-L7305)

```diff
-                   site: VM.F,
-                   error: new Error(`a world-gen worker's load failed (${ee}): ${ye}`),
+                   site: Hu.z,
+                   error: new Error(`a world-gen worker's load failed (${EE}): ${pE}`),
```

#### 753. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7318` → after: `L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8139) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7318)

```diff
-                 Tx: Pe => {
+                 AI: mE => {
```

#### 754. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7320-L7321` → after: `L8141-L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8141-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8141-L8142) · [Before (L7320-L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7320-L7321)

```diff
-                     build: (0, py.k)(),
-                     ageMs: (0, cM.C)()
+                     build: (0, Vp.i)(),
+                     ageMs: (0, EO.H)()
```

#### 755. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7327` → after: `L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8148) · [Before (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7327)

```diff
-               (0, BM.reportWorkerStartTimeout)(VM.F, ee, Wl)
+               (0, ku.reportWorkerStartTimeout)(Hu.z, EE, XC)
```

#### 756. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7342` → after: `L8163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8163) · [Before (L7342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7342)

```diff
-                 ee.rings.worker.writeWorkerRecord(Ne, Me, qe, 0, ye, Ye) || ee.crash(VM.F, `a world-gen record of kind ${Me} did not fit the worker-in ring`)
+                 EE.rings.worker.writeWorkerRecord(XE, uE, OE, 0, pE, lE) || EE.crash(Hu.z, `a world-gen record of kind ${uE} did not fit the worker-in ring`)
```

#### 757. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7352` → after: `L8173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8173) · [Before (L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7352)

```diff
-               }, Pe] = await Promise.all([Ne.e(60).then((() => Ne(56075))), Promise.resolve().then((() => Ne(99))).then((ee => {
+               }, mE] = await Promise.all([XE.e(57).then((() => XE(54855))), Promise.resolve().then((() => XE(129))).then((EE => {
```

#### 758. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7360-L7361` → after: `L8181-L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8181-L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8181-L8182) · [Before (L7360-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7360-L7361)

```diff
-                 count: (0, RN.d)(Pe),
-                 maxKeptLightStates: Pe || (0, xN.g)() ? 1 : void 0
+                 count: (0, LX.b)(mE),
+                 maxKeptLightStates: mE || (0, cX.l)() ? 1 : void 0
```

#### 759. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7365-L7366` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8186-L8187) · [Before (L7365-L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7365-L7366)

```diff
-               (0, Ry.l)(), oL(ee, (() => {
-                 ee.rings.worker.writeWorkerRecord(Ne, Me, qe, ye, Ye, te) || ee.crash(VM.v, `a meshing record of kind ${Me} did not fit the worker-in ring`)
+               (0, hp.m)(), Je(EE, (() => {
+                 EE.rings.worker.writeWorkerRecord(XE, uE, OE, pE, lE, UE) || EE.crash(Hu.n, `a meshing record of kind ${uE} did not fit the worker-in ring`)
```

#### 760. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7370` → after: `L8191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8191) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7370)

```diff
-               (0, BM.reportWorkerLost)(VM.v, ee, Wl)
+               (0, ku.reportWorkerLost)(Hu.n, EE, XC)
```

#### 761. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7376` → after: `L8197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8197) · [Before (L7376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7376)

```diff
-               (0, BM.reportWorkerStartTimeout)(VM.v, ee, Wl)
+               (0, ku.reportWorkerStartTimeout)(Hu.n, EE, XC)
```

#### 762. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7388` → after: `L8209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8209) · [Before (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7388)

```diff
-                 ee.crash(VM.v, void 0 === Ne ? Pe : new Error(Pe, {
+                 EE.crash(Hu.n, void 0 === XE ? mE : new Error(mE, {
```

#### 763. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7393` → after: `L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8214) · [Before (L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7393)

```diff
-                 site: VM.v,
+                 site: Hu.n,
```

#### 764. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7399` → after: `L8220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8220) · [Before (L7399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7399)

```diff
-         const RP = (0, LY.s)(lN.clientSideServerUrls.staticUrl, {
+         const cm = (0, jl.o)(qX.clientSideServerUrls.staticUrl, {
```

#### 765. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7410` → after: `L8231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8231) · [Before (L7410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7410)

```diff
-               return null !== (Pe = null === (Ne = vR()) || void 0 === Ne ? void 0 : Ne.modelUrl(ee)) && void 0 !== Pe ? Pe : null
+               return null !== (mE = null === (XE = CM()) || void 0 === XE ? void 0 : XE.modelUrl(EE)) && void 0 !== mE ? mE : null
```

#### 766. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7416` → after: `L8237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8237) · [Before (L7416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7416)

```diff
-               return null !== (Me = null === (qe = Pe()) || void 0 === qe ? void 0 : qe.drawnUrl(Ne)) && void 0 !== Me ? Me : ee.url(Ne)
+               return null !== (uE = null === (OE = mE()) || void 0 === OE ? void 0 : OE.drawnUrl(XE)) && void 0 !== uE ? uE : EE.url(XE)
```

#### 767. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7418` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8239) · [Before (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7418)

```diff
-             return (0, xY.h)((0, PY.l)(Me), Ne)
+             return (0, Hl.m)((0, Ll.l)(uE), XE)
```

#### 768. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7421-L7422` → after: `L8242-L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8242-L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8242-L8243) · [Before (L7421-L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7421-L7422)

```diff
-           hP = new PY.g(LP, (ee => {
-             console.warn(`${It} image ${ee.key.kind}:${ee.key.index}:${ee.key.word} failed`, ee.error)
+           em = new Ll.h(Lm, (EE => {
+             console.warn(`${bq} image ${EE.key.kind}:${EE.key.index}:${EE.key.word} failed`, EE.error)
```

#### 769. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7427` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8248) · [Before (L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7427)

```diff
-           void 0 === Pe ? console.warn(`${It} ${ee}`) : AR(ee, Pe)
+           void 0 === mE ? console.warn(`${bq} ${EE}`) : cM(EE, mE)
```

#### 770. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7429` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8250) · [Before (L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7429)

```diff
-         const uP = new QY.h(RP, function(ee, Pe) {
+         const Am = new bl.g(cm, function(EE, mE) {
```

#### 771. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7452` → after: `L8273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8273) · [Before (L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7452)

```diff
-             te = Ne.e(62).then((() => Ne(56078))).then((ee => {
+             UE = XE.e(59).then((() => XE(54857))).then((EE => {
```

#### 772. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7465-L7466` → after: `L8286-L8287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8286-L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8286-L8287) · [Before (L7465-L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7465-L7466)

```diff
-             return null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.build(ee, Pe)) && void 0 !== Me ? Me : (0, uY.r)(ee, "the model workers did not load")
-           })).then((ee => null !== ye && (0, uY.i)(ee) ? ye.then((() => ee)) : ee))
+             return null !== (uE = null === XE || void 0 === XE ? void 0 : XE.build(EE, mE)) && void 0 !== uE ? uE : (0, Sl.u)(EE, "the model workers did not load")
+           })).then((EE => null !== pE && (0, Sl.l)(EE) ? pE.then((() => EE)) : EE))
```

#### 773. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7484` → after: `L8305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8305) · [Before (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7484)

```diff
-             console.warn(`${It} the texture pack's model file ${ee} failed: the shipped one loads`, Pe)
+             console.warn(`${bq} the texture pack's model file ${EE} failed: the shipped one loads`, mE)
```

#### 774. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7488` → after: `L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8309) · [Before (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7488)

```diff
-         const HP = new yY.f(Ie);
+         const Pm = new Pl.h(YE);
```

#### 775. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7497` → after: `L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8318) · [Before (L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7497)

```diff
-             site: VM.E,
+             site: Hu.w,
```

#### 776. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7504` → after: `L8325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8325) · [Before (L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7504)

```diff
-           null !== ee && (ee || Ie.isStopped || console.warn(`${It} the core refused the terrain textures: terrain draws untextured`), Rs(Ie))
+           null !== EE && (EE || YE.isStopped || console.warn(`${bq} the core refused the terrain textures: terrain draws untextured`), FC(YE))
```

#### 777. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7507` → after: `L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8328) · [Before (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7507)

```diff
-           console.warn(`${It} ${ee}`, ...void 0 === Pe ? [] : [Pe])
+           console.warn(`${bq} ${EE}`, ...void 0 === mE ? [] : [mE])
```

#### 778. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7517` → after: `L8338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8338) · [Before (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7517)

```diff
-               Qe = !0, null === (ee = se) || void 0 === ee || ee(), null === (Pe = te) || void 0 === Pe || Pe(), RY.d.setSettled(null), null !== kl && Zx.clear(kl)
+               CE = !0, null === (EE = qE) || void 0 === EE || EE(), null === (mE = UE) || void 0 === mE || mE(), hl.e.setSettled(null), null !== uC && EL.clear(uC)
```

#### 779. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7521` → after: `L8342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8342) · [Before (L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7521)

```diff
-             null !== se && Promise.all([Ne.e(308), Ne.e(65)]).then((() => Ne(56056))).then((Ne => {
+             null !== qE && Promise.all([XE.e(291), XE.e(62)]).then((() => XE(54811))).then((XE => {
```

#### 780. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7535` → after: `L8356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8356) · [Before (L7535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7535)

```diff
-                   (0, xY.g)(qe), Ye.feed((() => async function(ee) {
+                   (0, Hl.i)(OE), lE.feed((() => async function(EE) {
```

#### 781. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7538-L7539` → after: `L8359-L8360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8359-L8360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8359-L8360) · [Before (L7538-L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7538-L7539)

```diff
-                   }(Le.assets))), (0, sY.p)(Le.files()), ye.refresh().then((ee => {
-                     null !== ee && console.info(`${It} texture pack models: ${ee.resent} of ${ee.delivered} files written again, ${ee.refetched} refetched`)
+                   }(LE.assets))), (0, yl.i)(LE.files()), pE.refresh().then((EE => {
+                     null !== EE && console.info(`${bq} texture pack models: ${EE.resent} of ${EE.delivered} files written again, ${EE.refetched} refetched`)
```

#### 782. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7544` → after: `L8365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8365) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7544)

```diff
-                   (RY.d.setSettled({
+                   (hl.e.setSettled({
```

#### 783. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L7550` → after: `L8371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R8371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L8371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L8371) · [Before (L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L7550)

```diff
-                     const qe = (0, rM.g)(Pe.error),
+                     const OE = (0, Yu.f)(mE.error),
```
