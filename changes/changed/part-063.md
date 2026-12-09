# Changed — Bundle Modifications Report (Part 063 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `63 / 133` (**293** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 062](part-062.md) · [Part 064 →](part-064.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (95 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 71. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L602-L643` → after: `L7914-L8004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R7914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L7914-L8004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L7914-L8004) · [Before (L602-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L602-L643)

```diff
-       readEvents(PP) {
-         this.netOffsets.length = 0;
-         const JP = this.headerView(),
-           RP = JP[AP.fb.EventsPtr],
-           fP = JP[AP.fb.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === fP) return dP;
-         const sP = [],
-           SP = this.memory().buffer;
-         if (RP % 4 !== 0 || RP + fP > SP.byteLength) return this.crash(eP, `events of ${fP} bytes at ${RP} outside ${SP.byteLength} bytes of memory`), dP;
-         const GP = new DataView(SP, RP, fP),
-           lP = this.rings.net,
-           wP = (JP, RP) => JP + RP <= PP ? lP.copyWritten(JP, RP) : null;
-         let IP = 0;
-         for (; IP < fP;) {
-           const PP = IP + AP.P,
-             JP = PP <= fP ? GP.getUint32(IP, !0) : -1,
- ... (26 more removed lines; see GitHub link above)
+     }
+     const Wt = tt => {
+         switch (tt) {
+           case "u8":
+           case "u8-planar":
+             return 1;
+           case "s16":
+           case "s16-planar":
+             return 2;
+           case "s32":
+           case "s32-planar":
+           case "f32":
+           case "f32-planar":
+             return 4;
+           default:
+             throw new Error("Unknown AudioSampleFormat")
+ ... (75 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L645-L703` → after: `L8006-L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8006-L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8006-L8034) · [Before (L645-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L645-L703)

```diff
-             null === (gP = (jP = this.handlers).onCoreErrors) || void 0 === gP || gP.call(jP, JP, WP(1 + 2 * PP))
-           } else if (iP === AP.Q.RenderReload) {
-             var vP, yP;
-             if (lP !== AP.Vc.BYTES) return this.crash(eP, `RenderReload at ${IP} of ${lP} bytes`), dP;
-             null === (vP = (yP = this.handlers).onRenderReload) || void 0 === vP || vP.call(yP, WP(0), WP(1), WP(2))
-           } else if (iP === AP.Q.JoinPreloadEnded) {
-             var zP, pP;
-             if (lP !== AP.ub.BYTES) return this.crash(eP, `JoinPreloadEnded at ${IP} of ${lP} bytes`), dP;
-             null === (zP = (pP = this.handlers).onJoinPreloadEnded) || void 0 === zP || zP.call(pP, {
-               chunks: WP(AP.ub.CHUNKS),
-               bytes: WP(AP.ub.BYTES_HELD),
-               asked: WP(AP.ub.ASKED),
-               replaced: WP(AP.ub.REPLACED),
-               dropped: WP(AP.ub.DROPPED)
-             })
-           } else if (iP === AP.Q.Images) {
- ... (43 more removed lines; see GitHub link above)
+             for (let tt = 0; tt < Gt; tt++) {
+               kt(pt, tt * Tt, et(At, tt * mt))
+             }
+           } else {
+             const Rt = new ArrayBuffer(Gt * At * mt),
+               Ot = (0, Lt.sd)(Rt);
+             tt.copyTo(Rt, {
+               planeIndex: 0,
+               frameOffset: Ut,
+               frameCount: Gt,
+               format: ht
+             });
+             for (let tt = 0; tt < Gt; tt++) {
+               kt(pt, tt * Tt, et(Ot, (tt * At + bt) * mt))
+             }
+           }
+ ... (13 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L705` → after: `L8036-L8049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8036-L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8036-L8049) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L705)

```diff
-           IP = PP + (0, AP.ve)(lP)
+         } else {
+           const Rt = new ArrayBuffer(Gt * At * mt),
+             bt = (0, Lt.sd)(Rt);
+           tt.copyTo(Rt, {
+             planeIndex: 0,
+             frameOffset: Ut,
+             frameCount: Gt,
+             format: ht
+           });
+           for (let tt = 0; tt < Gt; tt++)
+             for (let ht = 0; ht < At; ht++) {
+               const Lt = tt * At + ht;
+               kt(pt, Lt * Tt, et(bt, Lt * mt))
+             }
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L707` → after: `L8051-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8051-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8051-L8068) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L707)

```diff
-         return sP
+       },
+       Zt = (tt, pt) => {
+         const ht = tt.allocationSize({
+             format: pt,
+             planeIndex: 0
+           }),
+           Lt = new ArrayBuffer(ht);
+         return tt.copyTo(Lt, {
+           format: pt,
+           planeIndex: 0
+         }), new dt({
+           data: Lt,
+           format: pt,
+           numberOfChannels: tt.numberOfChannels,
+           sampleRate: tt.sampleRate,
+           timestamp: tt.timestamp,
+ ... (2 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L709-L716` → after: `L8070-L8116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8070-L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8070-L8116) · [Before (L709-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L709-L716)

```diff
-       takeSends(PP) {
-         this.atSendsStop = !0;
-         try {
-           PP()
-         } catch (JP) {
-           this.crashOn(OP, JP)
-         } finally {
-           this.atSendsStop = !1
+   },
+   44447: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => bt,
+       g: () => et,
+       j: () => At,
+       m: () => Gt
+     });
+     const Lt = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
+       Rt = /^WEBVTT(.|\n)*?\n{2}/,
+       At = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
+     class bt {
+       constructor(tt) {
+         this.preambleText = null, this.preambleEmitted = !1, this.options = tt
+       }
+       parse(tt) {
+ ... (31 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L720-L724` → after: `L8119-L8131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8119-L8131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8119-L8131) · [Before (L720-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L720-L724)

```diff
-       forEachNetOut(PP) {
-         this.forEachOut(DP, "net-out", AP.fb.NetOutPtr, AP.fb.NetOutLen, AP.Ub, 0, ((JP, RP, fP, sP) => {
-           const SP = (0, AP.ne)(RP);
-           SP === AP.Yb.Frame ? PP((0, AP.ke)(RP), fP) : this.crash(DP, `net-out record at ${sP} is kind ${SP}, not a frame`)
-         }))
+     }
+     const Ut = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
+       Gt = tt => {
+         const pt = Ut.exec(tt);
+         if (!pt) throw new Error("Expected match.");
+         return 36e5 * Number(pt[1] || "0") + 6e4 * Number(pt[2]) + 1e3 * Number(pt[3]) + Number(pt[4])
+       },
+       et = tt => {
+         const pt = Math.floor(tt / 36e5),
+           ht = Math.floor(tt % 36e5 / 6e4),
+           Lt = Math.floor(tt % 6e4 / 1e3),
+           Rt = tt % 1e3;
+         return pt.toString().padStart(2, "0") + ":" + ht.toString().padStart(2, "0") + ":" + Lt.toString().padStart(2, "0") + "." + Rt.toString().padStart(3, "0")
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L726-L731` → after: `L8133-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8133-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8133-L8147) · [Before (L726-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L726-L731)

```diff
-       forEachWorkerOut(PP) {
-         this.forEachOut(TP, "worker-out", AP.fb.WorkerOutPtr, AP.fb.WorkerOutLen, AP.Ed, 4, ((JP, RP, fP, sP) => {
-           const SP = 255 & JP,
-             GP = SP === AP.Ud.Init ? this.initOf(fP, sP) : fP;
-           null !== GP && PP(SP, JP >>> 8 & 16777215, GP)
-         }))
+   },
+   44459: (tt, pt, ht) => {
+     var Lt;
+     ht.d(pt, {
+       b: () => et,
+       d: () => kt,
+       g: () => Tt,
+       j: () => bt
+     });
+     var Rt = ht(44463),
+       At = ht(44394);
+     "undefined" !== typeof(Lt || (Lt = ht.t(Rt, 2))) && (Lt || (Lt = ht.t(Rt, 2)));
+     class bt extends At.l {
+       constructor() {
+         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L733-L785` → after: `L8149-L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8149-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8149-L8150) · [Before (L733-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L733-L785)

```diff
-       initOf(PP, JP) {
-         const RP = this.memory().buffer;
-         if (PP.byteLength !== AP.hb) return this.crash(TP, `worker-out Init record at ${JP} is ${PP.byteLength} bytes, not a view`), null;
-         const fP = new DataView(PP.buffer, PP.byteOffset, AP.hb),
-           sP = fP.getUint32(0, !0),
-           SP = fP.getUint32(4, !0);
-         return sP + SP > RP.byteLength ? (this.crash(TP, `worker-out Init record at ${JP} names ${SP} bytes at ${sP} outside ${RP.byteLength} bytes of memory`), null) : new Uint8Array(RP, sP, SP)
-       }
-       forEachOut(PP, JP, RP, fP, sP, SP, GP) {
-         if (!this.headerReadable()) return;
-         const lP = this.headerView(),
-           wP = lP[RP],
-           IP = lP[fP];
-         if (0 === IP) return;
-         const gP = this.memory().buffer;
-         if (wP % 4 !== 0 || wP + IP > gP.byteLength) return void this.crash(PP, `${JP} of ${IP} bytes at ${wP} outside ${gP.byteLength} bytes of memory`);
- ... (37 more removed lines; see GitHub link above)
+       _setMonotonicity(tt) {
+         !1 !== this._monotonicity && (this._monotonicity = tt)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L787-L788` → after: `L8152-L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8152-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8152-L8156) · [Before (L787-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L787-L788)

```diff
-       headerWord(PP) {
-         return this.headerReadable() ? this.headerView()[PP] : 0
+       _dispatchWrite(tt, pt) {
+         this.onwrite?.(tt, pt), this._emit("write", {
+           start: tt,
+           end: pt
+         })
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L790-L791` → after: `L8158-L8160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8158-L8160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8158-L8160) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L790-L791)

```diff
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
+       slice(tt) {
+         if (!Number.isInteger(tt) || tt < 0) throw new TypeError("offset must be a non-negative integer.");
+         return new mt(this, tt)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L793-L795` → after: `L8162-L8177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8162-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8162-L8177) · [Before (L793-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L793-L795)

```diff
-       readLoadCounts(PP) {
-         const JP = this.loadCountWords();
-         return null !== JP && (PP.chunksReceived = JP[AP.Ib.ChunksReceived], PP.chunksCancelled = this.headerView()[AP.fb.ChunksCancelled], PP.chunksStored = JP[AP.Ib.ChunksStored], PP.jobsSent = JP[AP.Ib.JobsSent], PP.jobsDone = JP[AP.Ib.JobsDone], PP.jobsInFlight = JP[AP.Ib.Job … [truncated]
+     }
+     const Ut = 65536,
+       Gt = 2 ** 32;
+     class et extends bt {
+       constructor() {
+         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (super(), this.buffer = null, this._maxPos = 0, !tt || "object" !== typeof tt) throw new TypeError("BufferTarget options, when provided, must be an object.");
+         if (void 0 !== tt.onFinalize && "function" !== typeof tt.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
+         if (this._options = tt, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
+           this._buffer = new ArrayBuffer(Ut, {
+             maxByteLength: Gt
+           })
+         } catch {
+           this._buffer = new ArrayBuffer(Ut), this._supportsResize = !1
+         } else this._buffer = new ArrayBuffer(Ut);
+         this._bytes = new Uint8Array(this._buffer)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L797-L800` → after: `L8179-L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8179-L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8179-L8190) · [Before (L797-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L797-L800)

```diff
-       readViewQueuedPrograms() {
-         var PP, JP;
-         const RP = null !== (PP = null === (JP = this.loadCountWords()) || void 0 === JP ? void 0 : JP[AP.Ib.ViewQueuedPrograms]) && void 0 !== PP ? PP : 0;
-         return 0 === RP ? null : RP - 1
+       _ensureSize(tt) {
+         let pt = this._buffer.byteLength;
+         for (; pt < tt;) pt *= 2;
+         if (pt !== this._buffer.byteLength) {
+           if (pt > Gt) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
+           if (this._supportsResize) this._buffer.resize(pt);
+           else {
+             const tt = new ArrayBuffer(pt),
+               ht = new Uint8Array(tt);
+             ht.set(this._bytes, 0), this._buffer = tt, this._bytes = ht
+           }
+         }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L802-L804` → after: `L8192-L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8192-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8192-L8194) · [Before (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L802-L804)

```diff
-       readFirstViewWait(PP, JP) {
-         const RP = this.loadCountWords();
-         return null === RP ? null : [RP[AP.Ib.FirstViewLinkMs], RP[AP.Ib.FirstViewTerrainMs], RP[AP.Ib.FirstViewHeldMs], RP[AP.Ib.FirstViewOtherMs], RP[AP.Ib.FirstViewGaps], RP[AP.Ib.FirstViewGapMs], PP, JP]
+       _start() {}
+       _write(tt, pt) {
+         this._ensureSize(pt + tt.byteLength), this._bytes.set(tt, pt), this._maxPos = Math.max(this._maxPos, pt + tt.byteLength), this._dispatchWrite(pt, pt + tt.byteLength)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L806-L811` → after: `L8196-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8196-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8196-L8198) · [Before (L806-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L806-L811)

```diff
-       loadCountWords() {
-         if (this.stopped || null === this.lastHeader) return null;
-         const PP = this.core.wx();
-         if (0 === PP) return null;
-         const JP = this.memory().buffer;
-         return JP !== this.loadCountsBuffer && (this.loadCountsBuffer = JP, this.loadCounts = new Uint32Array(JP, PP, AP.yb)), this.loadCounts
+       async _flush() {}
+       async _finalize() {
+         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L813-L815` → after: `L8200-L8202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8200-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8200-L8202) · [Before (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L813-L815)

```diff
-       headerView() {
-         const PP = this.memory().buffer;
-         return PP !== this.headerBuffer && (this.headerBuffer = PP, this.header = new Uint32Array(PP, this.core.cv(), AP.cb)), this.header
+       async _close() {}
+       _getSlice(tt, pt) {
+         return this._bytes.slice(tt, pt)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L818-L834` → after: `L8205-L8212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8205-L8212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8205-L8212) · [Before (L818-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L818-L834)

```diff
-   },
-   39770: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => SP,
-       e: () => sP
-     });
-     var AP = RP(6693);
-     let fP = null;
- 
-     function sP(PP) {
-       fP = {
-         scanned: !1
-       };
-       try {
-         return PP()
-       } finally {
- ... (1 more removed lines; see GitHub link above)
+     class kt extends bt {
+       _start() {}
+       _write(tt, pt) {
+         this._dispatchWrite(pt, pt + tt.byteLength)
+       }
+       async _flush() {}
+       async _finalize() {
+         this._emit("finalized")
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L837-L842` → after: `L8216-L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8216-L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8216-L8239) · [Before (L837-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L837-L842)

```diff
- 
-     function SP() {
-       const PP = fP;
-       if (null === PP) return (0, AP.e)();
-       const JP = (0, AP.e)(!PP.scanned);
-       return PP.scanned = !0, JP
+     class mt extends bt {
+       constructor(tt, pt) {
+         super(), this._baseTarget = tt, this._offset = pt
+       }
+       _start() {}
+       _write(tt, pt) {
+         this._baseTarget._write(tt, this._offset + pt), this._dispatchWrite(pt, pt + tt.byteLength)
+       }
+       _flush() {
+         return this._baseTarget._flush()
+       }
+       async _finalize() {
+         this._emit("finalized")
+       }
+       async _close() {}
+       _setMonotonicity(tt) {
+ ... (8 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L845` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8242) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L845)

```diff
-   39846: (PP, JP, RP) => {
+   44438: (tt, pt, ht) => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L847` → after: `L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8244) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L847)

```diff
-       d: () => AP
+       c: () => Lt
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L849-L853` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8246) · [Before (L849-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L849-L853)

```diff
-     const AP = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
-     }
+     const Lt = "Mediabunny v1.61.3"
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L855` → after: `L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8248) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L855)

```diff
-   39415: (PP, JP, RP) => {
+   44450: (tt, pt, ht) => {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L857-L860` → after: `L8250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8250) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L857-L860)

```diff
-       d: () => GP,
-       e: () => wP,
-       h: () => SP,
-       j: () => gP
+       d: () => Rt
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L862-L891` → after: `L8252-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8252-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8252-L8256) · [Before (L862-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L862-L891)

```diff
-     var AP = RP(39405),
-       fP = RP(5);
-     const sP = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
-     function SP(PP) {
-       if (PP instanceof WebAssembly.RuntimeError) return !0;
-       const JP = PP instanceof Error ? PP.stack : void 0;
-       return "string" === typeof JP && sP.test(JP)
-     }
- 
-     function GP(PP, JP, RP) {
-       var fP;
-       const SP = PP instanceof Error ? PP.name : "thrown",
-         GP = (PP instanceof Error && null !== (fP = PP.stack) && void 0 !== fP ? fP : "").split("\n").filter((PP => sP.test(PP))).slice(0, 8).map((PP => PP.trim())),
-         lP = null === JP ? "wasm memory unknown" : `wasm memory ${Math.round(JP/2**20)} MB`,
-         wP = null === RP.panic ? "" : `, panic: ${(0,AP.i)(RP.panic)}`,
- ... (14 more removed lines; see GitHub link above)
+     var Lt = ht(44394);
+     class Rt {
+       constructor(tt, pt) {
+         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, tt._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
+         this.target = tt, tt._setMonotonicity(pt), tt._writerAcquired = !0
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L893-L906` → after: `L8258-L8259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8258-L8259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8258-L8259) · [Before (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L893-L906)

```diff
-     }
-     const IP = 500;
- 
-     function gP(PP) {
-       let JP = "[object Object]";
-       try {
-         JP = String(PP)
-       } catch {}
-       if ("[object Object]" !== JP) return JP;
-       try {
-         var RP, AP;
-         return null !== (RP = null === (AP = JSON.stringify(PP)) || void 0 === AP ? void 0 : AP.slice(0, IP)) && void 0 !== RP ? RP : JP
-       } catch {
-         return JP
+       start() {
+         (0, Lt.J)(!this.started), this.target._start(), this.started = !0
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L908-L942` → after: `L8261-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R8261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L8261-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/270.js#L8261-L8302) · [Before (L908-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/270.js#L908-L942)

```diff
-     }
-   },
-   39405: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => AP,
-       g: () => sP,
-       i: () => lP,
-       k: () => SP,
-       o: () => fP
-     });
-     const AP = /^alloc_failed (\d+) bytes$/;
- 
-     function fP(PP, JP) {
-       return sP(PP, JP) ? `trap=alloc_failed ${JP} bytes` : `trap=${PP}`
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       write(tt) {
+         (0, Lt.J)(this.started && !this.finalized), this.maybeTrackWrites(tt), this.target._write(tt, this.pos), this.pos += tt.byteLength
+       }
+       seek(tt) {
+         this.pos = tt
+       }
+       getPos() {
+         return this.pos
+       }
+       async flush() {
+         return (0, Lt.J)(this.started && !this.finalized), this.target._flush()
+       }
+       async finalize() {
+         (0, Lt.J)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+       }
+       maybeTrackWrites(tt) {
+ ... (26 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   39467: (PP, JP, RP) => {
+   45998: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/271.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => GP,
-       ITEM_SPRITES: () => sP,
-       ITEM_SPRITES_WITHOUT_FILE: () => SP,
-       ITEM_SPRITE_RUNS: () => fP,
-       MAX_SPRITE_ITEM_ID: () => AP
+       default: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L12-L16` → after: `L8-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L37) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/271.js#L12-L16)

```diff
-     const AP = 10217,
-       fP = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       sP = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       SP = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       GP = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Lt = ht(39649),
+       Rt = ht.n(Lt);
+ 
+     function At() {
+       return Rt()('/*! For license information please see replayMoments.worker.8ae95132.worker.js.LICENSE.txt */\n(()=>{var tt={17:(tt,pt,ht)=>{var Lt=ht(26),Rt=ht(45);tt.exports={Protocol:Lt.Service,assemble:Lt.assembleProtocol},Rt.copyOwnProperties(Lt,tt.exports)},26:(tt,pt,ht) … [truncated]
+     }
+   },
+   39649: tt => {
+     tt.exports = function(tt, pt, ht, Lt) {
+       var Rt = self || window;
+       try {
+         try {
+           var At;
+           try {
+             At = new Rt.Blob([tt])
+           } catch (et) {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   39469: (PP, JP, RP) => {
+   57686: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6-L11` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L7) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L11)

```diff
-       capturePreviewPicture: () => LP,
-       holdPreviewsLow: () => sP.i,
-       openLiveFigure: () => xP,
-       pageRenderBackend: () => vP.G,
-       rasterNametag: () => jP.rasterNametag,
-       yoursOnly: () => yP
+       loadGlbAsset: () => jp,
+       loadGlbTree: () => Cp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L13-L92` → after: `L9-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L9-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L9-L62) · [Before (L13-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L13-L92)

```diff
-     var AP = RP(37190),
-       fP = RP(37184),
-       sP = RP(39476),
-       SP = RP(39479),
-       GP = RP(4882),
-       lP = RP(5626);
-     var wP = RP(39487),
-       IP = RP(39503),
-       gP = RP(39507),
-       jP = RP(39513),
-       vP = RP(39651);
-     const yP = !1,
-       zP = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: sP.s
- ... (64 more removed lines; see GitHub link above)
+     var Lt = ht(42119),
+       Rt = ht(781),
+       At = ht(1432);
+ 
+     function bt(tt) {
+       return (0, Rt.isThroughDiscordProxy)() ? `https://${At.d.discordDomain}/${tt.href}` : tt.href
+     }
+     const Ut = {
+       scriptUrl: bt(new ht.U(ht(57688))),
+       wasmBinaryUrl: bt(new ht.U(ht(57694)))
+     };
+     var Gt = ht(3050),
+       et = ht(39649),
+       kt = ht.n(et);
+ 
+     function mt() {
+ ... (38 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L94-L101` → after: `L64-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L64-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L64-L78) · [Before (L94-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L94-L101)

```diff
-           JP(gP.c)
-         },
-         hitMask: () => HP,
-         close: () => {
-           var PP;
-           vP = !0, null === (PP = ZP) || void 0 === PP || PP(), jP.close()
-         }
-       }
+           const At = ht.slice().buffer,
+             bt = {
+               id: "init",
+               url: tt,
+               wasmBinary: At
+             };
+           Rt.postMessage(bt, [At])
+         }))
+       }))
+     }
+ 
+     function Mt(tt) {
+       const pt = ot.indexOf(tt); - 1 !== pt && ot.splice(pt, 1);
+       const ht = It.shift();
+       ht && jt(ht)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L105-L111` → after: `L82-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L82-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L82-L105) · [Before (L105-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L105-L111)

```diff
-       return new Promise((RP => {
-         const AP = fP => {
-           (0, sP.e)((() => {
-             if (!JP()) return void RP(null);
-             const sP = PP.isConnected ? (0, wP.g)((0, wP.b)(PP)) : null;
-             null !== sP || fP <= 1 || !PP.isConnected ? RP(sP) : AP(fP - 1)
-           }))
+       tt.busy = !0, tt.releaseTimer && (clearTimeout(tt.releaseTimer), tt.releaseTimer = null);
+       tt.worker.then((ht => {
+         const Lt = Qt++;
+         ht.onmessage = Rt => {
+           let {
+             data: At
+           } = Rt;
+           if (("decoded" === At.id || "decodeError" === At.id) && At.seq === Lt) {
+             if (ht.onmessage = null, ht.onerror = null, "decoded" === At.id) return Yt.decodes++, pt.resolve({
+               indices: At.indices,
+               attributes: At.attributes,
+               totalVertices: At.totalVertices
+             }), void(() => {
+               const pt = It.shift();
+               pt ? Ct(tt, pt) : (tt.busy = !1, tt.releaseTimer = setTimeout((() => {
+                 const pt = ot.indexOf(tt); - 1 !== pt && ot.splice(pt, 1), tt.worker.then((tt => {
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L113` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L107-L116) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L113)

```diff
-         AP(gP.c)
+         const Rt = {
+           id: "decode",
+           seq: Lt,
+           data: pt.data,
+           attributeIds: pt.attributeIds,
+           expected: pt.expected
+         };
+         ht.postMessage(Rt, [pt.data.buffer])
+       }), (ht => {
+         pt.reject(ht instanceof Error ? ht : new Error(String(ht))), Mt(tt)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L116-L123` → after: `L119-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L119-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L119-L137) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L116-L123)

```diff
-   },
-   39479: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => AP,
-       f: () => sP
-     });
-     const AP = 4e5,
-       fP = 2;
+ 
+     function jt(tt) {
+       const pt = ot.find((tt => !tt.busy));
+       if (pt) Ct(pt, tt);
+       else {
+         if (Bt ??= (0, Ot.f)() ? 1 : function(tt, pt) {
+             const ht = tt ? Math.max(1, Math.min(Math.floor(.5 * tt), 4)) : 1;
+             return pt ? Math.min(ht, ft) : ht
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, Tt.isMobile)()), ot.length < Bt) {
+           const pt = {
+             worker: Dt(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return ot.push(pt), Yt.mostWorkers = Math.max(Yt.mostWorkers, ot.length), void Ct(pt, tt)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L126-L128` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L140-L148) · [Before (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L126-L128)

```diff
-       let [sP, SP] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [PP, JP], GP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : AP, lP = Math.min(Number.isFinite(RP) && RP > 0 ? RP : 1, fP);
-       const wP = Math.max(0, sP, PP) * Math.max(0, SP, JP) * lP * lP;
-       return wP > GP && (lP *= Math.sqrt(GP / wP)), [Math.max(1, Math.floor(Math.max(0, PP) * lP)), Math.max(1, Math.floor(Math.max(0, JP) * lP))]
+       return new Promise(((Lt, Rt) => {
+         jt({
+           data: new Int8Array(tt.buffer, tt.byteOffset, tt.byteLength).slice(),
+           attributeIds: pt,
+           expected: ht,
+           resolve: Lt,
+           reject: Rt
+         })
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L130-L131` → after: `L150-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L150-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L150-L161) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L130-L131)

```diff
-   },
-   39837: (PP, JP, RP) => {
+     var Xt = ht(41523),
+       st = ht(41533),
+       dt = ht(37652),
+       Wt = ht(37643);
+     const ut = {
+       index: -1,
+       magFilter: void 0,
+       minFilter: void 0,
+       wrapS: void 0,
+       wrapT: void 0
+     };
+ 
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L133-L145` → after: `L163-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L163-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L163-L429) · [Before (L133-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L133-L145)

```diff
-       return "fetch" === PP || "timeout" === PP || "integrity" === PP ? "download" : "browser"
-     }
-     RP.d(JP, {
-       e: () => fP,
-       g: () => lP,
-       k: () => IP,
-       m: () => GP,
-       p: () => SP,
-       r: () => wP,
-       t: () => AP,
-       u: () => sP
-     });
-     const fP = "https://discord.gg/playbloxd";
+       const pt = (0, Wt.h)(tt.byteLength);
+       if (pt) throw new dt.s(pt);
+       const {
+         json: ht,
+         bin: Lt
+       } = (0, dt.I)(tt), Rt = (0, Wt.f)(ht, Lt);
+       if (Rt) throw new dt.s(Rt);
+       try {
+         return function(tt, pt) {
+           var ht, Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt;
+           const it = new Map,
+             qt = ht => {
+               let Lt = it.get(ht);
+               if (!Lt) {
+                 var Rt;
+                 const At = tt.bufferViews[ht],
+ ... (251 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L148-L171` → after: `L432-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L432-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L432-L512) · [Before (L148-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L148-L171)

```diff
-       return "download" === PP ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === PP || "noContext" === PP || "graphicsLost" === PP ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${PP}Title`,
-         help: `wasmUnsupported:${PP}Help${JP?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (8 more removed lines; see GitHub link above)
+       const ht = pt.attributes.map((tt => {
+         let {
+           kind: pt,
+           data: ht,
+           size: Lt,
+           byteOffset: Rt,
+           byteStride: At,
+           normalized: bt
+         } = tt;
+         return {
+           kind: pt,
+           data: ht,
+           offset: Rt,
+           stride: At,
+           components: Lt,
+           glType: 5120 + Nt.indexOf(ht.constructor),
+ ... (65 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L176-L178` → after: `L517-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L517-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L517-L694) · [Before (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L176-L178)

```diff
-       return {
-         ...sP(PP, JP),
-         help: JP ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${PP}StillHelp`
+       let {
+         translation: ht,
+         rotation: Lt,
+         scale: Rt
+       } = tt;
+       const At = new Float32Array(16);
+       return (0, Xt.e)(Rt, 0, Lt, 0, ht, 0, At), pt && (0, Xt.p)(At, pt, 0, At), At
+     }
+     class Rp {
+       constructor(tt, pt, ht, Lt) {
+         this.model = tt, this.decode = pt, this.fileInfo = ht, this.uniqueRootUrl = Lt, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const Rt = new Set,
+           At = (pt, ht) => {
+             const Lt = tt.nodes[pt];
+             if (this.parents.has(Lt)) throw new dt.o(`/nodes/${pt}: Invalid recursive node hierarchy`);
+             this.parents.set(Lt, ht);
+ ... (162 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L183-L190` → after: `L702-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L702-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L702-L794) · [Before (L183-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L183-L190)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${PP}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       if (null === tt || void 0 === tt || !tt.min || !tt.max) return null;
+       const [pt, ht, Lt] = tt.min, [Rt, At, bt] = tt.max, {
+         BoundingInfo: Ut,
+         ar: Gt
+       } = (0, bp.e)();
+       return new Ut(new Gt(pt, ht, Lt), new Gt(Rt, At, bt))
+     }
+ 
+     function kp(tt) {
+       (0, Up.h)(tt) || (tt.geometry && tt.geometry.useBoundingInfoFromGeometry ? tt._updateBoundingInfo() : tt.refreshBoundingInfo(!0, !0))
+     }
+     class mp {
+       constructor(tt, pt) {
+         this.bK = tt, this.decode = pt, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+       }
+       viewBytes(tt) {
+ ... (77 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L195-L204` → after: `L806-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L806-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L806-L815) · [Before (L195-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L195-L204)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: JP ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: PP.code
-         },
-         discordLink: JP,
-         confirm: "general:reload",
-         cancel: "general:back"
+       tt.metadata = tt.metadata || {};
+       const ht = tt._internalMetadata = tt._internalMetadata || {},
+         Lt = ht.yV = ht.yV || {};
+       (Lt.pointers = Lt.pointers || []).push(pt)
+     }
+ 
+     function Qp(tt, pt) {
+       if (pt && Object.keys(pt).length > 0) {
+         const ht = tt.metadata = tt.metadata || {};
+         (ht.yV = ht.yV || {}).extras = pt
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L208-L216` → after: `L819-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L819-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L819-L1026) · [Before (L208-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L208-L216)

```diff
-     function wP() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+     function Yp(tt, pt) {
+       pt.position = tt.translation ? rp.ar.FromArray(tt.translation) : rp.ar.Zero(), pt.rotationQuaternion = tt.rotation ? rp.Quaternion.FromArray(tt.rotation) : rp.Quaternion.Identity(), pt.sm = tt.scale ? rp.ar.FromArray(tt.scale) : rp.ar.One()
+     }
+     class Bp {
+       constructor(tt, pt) {
+         if (this.bK = tt, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, pt) {
+           const pt = tt.Vr(),
+             ht = tt.iJ.add((() => {
+               this.dispose()
+             })),
+             Lt = pt.Hr.add((() => {
+               for (const tt of [...this.geometries, ...this.meshes, ...this.textures]) tt._rebuild()
+             }));
+           this.release = () => {
+             tt.iJ.remove(ht), pt.Hr.remove(Lt)
+           }
+ ... (192 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L220-L230` → after: `L1030-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L1030-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/272.js#L1030-L1044) · [Before (L220-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/272.js#L220-L230)

```diff
-     function IP(PP, JP, RP) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: RP ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: PP.reason
-         },
-         discordLink: null === PP.name,
-         confirm: JP ? "general:reconnect" : PP.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+     function Mp() {
+       Op.d.dracoDecodes = Yt.decodes, Op.d.dracoWorkersStarted = Yt.workersStarted, Op.d.dracoMostWorkers = Yt.mostWorkers
+     }
+     async function Cp(tt, pt, ht, Rt, At) {
+       try {
+         return await async function(tt, pt, ht, Rt, At, bt) {
+           var Ut;
+           let Gt;
+           const et = null === (Ut = (0, qp.d)()) || void 0 === Ut ? void 0 : Ut.Wm,
+             kt = null !== et && void 0 !== et && et.ff && pt === et.bJ() ? et : null,
+             mt = At && !kt;
+           return await Ap(tt, pt, ht, Rt, Lt.e, (tt => (Gt = new Bp(pt, mt), new Dp(tt, pt, Gt, mt, new mp(pt, Rt), bt, kt).load())), !At), Gt
+         }(tt, pt, ht, lt, Rt, At)
+       } finally {
+         Mp()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/273.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/273.js#L4)

```diff
-   39513: (PP, JP, RP) => {
+   57699: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/273.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/273.js#L6)

```diff
-       rasterNametag: () => SP
+       default: () => At
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L8-L33` → after: `L8-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/273.js#L8-L35) · [Before (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/273.js#L8-L33)

```diff
-     var AP = RP(39520),
-       fP = RP(39524),
-       sP = RP(39608);
-     async function SP(PP) {
-       var JP;
-       await sP.l.load();
-       const RP = {
-           name: PP.name,
-           info: null,
-           colour: null !== (JP = PP.nameColour) && void 0 !== JP ? JP : "default",
-           ranks: PP.ranks,
-           effects: [],
-           health: null,
-           qS: null,
-           hideNameSeed: null,
-           player: !PP.isYou && void 0 === PP.relation
- ... (10 more removed lines; see GitHub link above)
+     var Lt = ht(39649),
+       Rt = ht.n(Lt);
+ 
+     function At() {
+       return Rt()('/*! For license information please see 8wx45.procGen.worker.693743e1.worker.js.LICENSE.txt */\n(()=>{var tt={63:tt=>{const pt="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,ht=()=>pt.now(),Lt=tt=>tt===1/0||(tt=> … [truncated]
+     }
+   },
+   39649: tt => {
+     tt.exports = function(tt, pt, ht, Lt) {
+       var Rt = self || window;
+       try {
+         try {
+           var At;
+           try {
+             At = new Rt.Blob([tt])
+           } catch (et) {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L7)

```diff
-   39649: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => GP,
-       g: () => SP
+   57710: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => At
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L9-L11` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/274.js#L8-L9) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/274.js#L9-L11)

```diff
-     var AP = RP(5448);
-     let fP = null,
-       sP = null;
+     var Lt = ht(39649),
+       Rt = ht.n(Lt);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L14-L644` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/274.js#L12) · [Before (L14-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/274.js#L14-L644)

```diff
-       return sP ??= RP.e(271).then((() => RP(39467))).then((PP => {
-         let {
-           ITEM_SPRITES: JP,
-           ITEM_SPRITES_WITHOUT_FILE: RP,
-           ITEM_FILES_WITHOUT_SPRITE: sP
-         } = PP;
-         fP = function(PP, JP, RP) {
-           const fP = new Set,
-             sP = (0, AP.y)(JP);
-           let SP = 0;
-           for (const [AP, GP] of PP.entries()) AP === sP[SP] ? SP++ : fP.add(GP);
-           if ("" !== RP)
-             for (const GP of RP.split(AP.t)) fP.add(GP);
-           return fP
-         }(JP.split(AP.t), RP, sP)
-       }), (PP => {
- ... (615 more removed lines; see GitHub link above)
+       return Rt()('(()=>{var tt={20:(tt,pt,ht)=>{tt.exports=ht.p+"static/media/bloxd_wasm_bg.4d33b17341ed45975e7b.wasm"},26:(tt,pt,ht)=>{tt.exports=ht.p+"static/media/bloxd_wasm_textures_bg.90ad35b7f6fe7a5f4212.wasm"},11:(tt,pt,ht)=>{tt.exports=ht.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L647-L840` → after: `L15-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/274.js#L15-L18) · [Before (L647-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/274.js#L647-L840)

```diff
-   39608: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => JJ,
-       f: () => GJ,
-       h: () => bP,
-       l: () => EP,
-       n: () => uP,
-       r: () => PJ,
-       s: () => IJ,
-       w: () => VP,
-       y: () => UP
-     });
-     var AP = RP(6105),
-       fP = RP(6131),
-       sP = RP(37124),
-       SP = RP(5441),
- ... (178 more removed lines; see GitHub link above)
+   39649: tt => {
+     tt.exports = function(tt, pt, ht, Lt) {
+       var Rt = self || window;
+       try {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L842-L851` → after: `L20-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L20-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/274.js#L20-L31) · [Before (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/274.js#L842-L851)

```diff
-           return function(PP, JP) {
-             let [RP, AP, fP] = JP;
-             const sP = (0, wP.d)(PP.width, PP.height),
-               {
-                 canvas: SP
-               } = sP;
-             return sP.drawImage(PP, 0, 0), sP.globalCompositeOperation = "multiply", sP.fillStyle = `rgb(${RP}, ${AP}, ${fP})`, sP.fillRect(0, 0, SP.width, SP.height), sP.globalCompositeOperation = "destination-in", sP.drawImage(PP, 0, 0), SP
-           }(AP, RP)
-         } finally {
-           AP.close()
+           var At;
+           try {
+             At = new Rt.Blob([tt])
+           } catch (et) {
+             (At = new(Rt.BlobBuilder || Rt.WebKitBlobBuilder || Rt.MozBlobBuilder || Rt.MSBlobBuilder)).append(tt), At = At.getBlob()
+           }
+           var bt = Rt.URL || Rt.webkitURL,
+             Ut = bt.createObjectURL(At),
+             Gt = new Rt[pt](Ut, ht);
+           return bt.revokeObjectURL(Ut), Gt
+         } catch (et) {
+           return new Rt[pt]("data:application/javascript,".concat(encodeURIComponent(tt)), ht)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L853-L934` → after: `L33-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/274.js#L33-L35) · [Before (L853-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/274.js#L853-L934)

```diff
-       })).then((PP => {
-         RJ.get(fP) === SP && AJ.delete(fP), PP !== SP.image && (SP.image = PP, VP(!1))
-       }), (JP => {
-         console.warn(`[bloxd-wasm-client] text icon ${PP} did not load`, JP), RJ.get(fP) === SP && (RJ.delete(fP), AJ.delete(fP), null !== SP.image && VP(!1))
-       })), SP.image
-     }(0, vP.e)((() => {
-       AJ.clear();
-       for (const [PP, {
-           image: JP
-         }] of RJ) null !== JP && AJ.set(PP, JP);
-       RJ.clear(), VP(!1)
-     }));
-     const sJ = new Set(AP.d),
-       SJ = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
- 
-     function GJ() {
- ... (66 more removed lines; see GitHub link above)
+       } catch (et) {
+         if (!Lt) throw Error("Inline worker is not supported");
+         return new Rt[pt](Lt, ht)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 1. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L4` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/275.js#L4-L12) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/275.js#L4)

```diff
-   39530: (PP, JP, RP) => {
+   40058: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => Ut
+     });
+     const Lt = 1 << 20,
+       Rt = 1 << 21,
+       At = 1024,
+       bt = 2048;
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L6-L9` → after: `L14-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L14-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/275.js#L14-L223) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/275.js#L6-L9)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(PP, JP).getContext("2d", RP);
-       const AP = document.createElement("canvas");
-       return AP.width = PP, AP.height = JP, AP.getContext("2d", RP)
-     }
+       const Ut = tt + Lt,
+         Gt = pt + At,
+         et = ht + Lt;
+       return Ut < 0 || Ut >= Rt || et < 0 || et >= Rt || Gt < 0 || Gt >= bt ? -1 : (Ut * Rt + et) * bt + Gt
+     }
+   },
+   40052: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt,
+       f: () => bt,
+       i: () => Rt,
+       k: () => At,
+       l: () => kt,
+       m: () => et,
+       q: () => Gt,
+       u: () => Ut
+ ... (194 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L12-L13` → after: `L226-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L226-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/275.js#L226-L819) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/275.js#L12-L13)

```diff
-       return PP.getContext("2d", JP)
-     }
+       tt.forEachWorkerOut(((ht, Rt, At) => {
+         if ((0, Lt.ce)(ht)) try {
+           var bt;
+           null === (bt = pt.worldgen) || void 0 === bt || bt.take(ht, At)
+         } catch (Gt) {
+           tt.crash(Dt, Gt)
+         } else try {
+           var Ut;
+           null === (Ut = pt.mesh) || void 0 === Ut || Ut.take(ht, Rt, At)
+         } catch (Gt) {
+           tt.crash(ut, Gt)
+         }
+       }))
+     }
+     const gt = 1048576;
+ 
+ ... (578 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L17` → after: `L823-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L823-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/275.js#L823-L843) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/275.js#L17)

```diff
-     })
+     });
+     var Lt = ht(6975);
+     let Rt = null;
+ 
+     function At(tt) {
+       Rt = {
+         scanned: !1
+       };
+       try {
+         return tt()
+       } finally {
+         Rt = null
+       }
+     }
+ 
+     function bt() {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L19-L26` → after: `L845-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L845-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/275.js#L845-L864) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/275.js#L19-L26)

```diff
-   39624: (PP, JP, RP) => {
-     function AP() {
-       return RP(39632)
-     }
- 
-     function fP() {
-       return RP(39636)
-     }
+   40178: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     const Lt = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+   39677: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       c: () => et,
+       f: () => bt,
+       i: () => mt
+ ... (4 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L29-L30` → after: `L867-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L867-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/275.js#L867-L910) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/275.js#L29-L30)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(PP)
-     }
+       if (tt instanceof WebAssembly.RuntimeError) return !0;
+       const pt = tt instanceof Error ? tt.stack : void 0;
+       return "string" === typeof pt && At.test(pt)
+     }
+ 
+     function Ut(tt, pt, ht) {
+       var Rt;
+       const bt = tt instanceof Error ? tt.name : "thrown",
+         Ut = (tt instanceof Error && null !== (Rt = tt.stack) && void 0 !== Rt ? Rt : "").split("\n").filter((tt => At.test(tt))).slice(0, 8).map((tt => tt.trim())),
+         Gt = null === pt ? "wasm memory unknown" : `wasm memory ${Math.round(pt/2**20)} MB`,
+         et = null === ht.panic ? "" : `, panic: ${(0,Lt.l)(ht.panic)}`,
+         kt = `${bt}: ${tt instanceof Error?tt.message:String(tt)}`;
+       return `${(0,Lt.q)(ht.kind,ht.refusedBytes)} ${kt} (${Gt})${et}${Ut.length>0?` | ${Ut.join(" < ")}`:""}`
+     }
+     const Gt = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;
+ 
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L33-L37` → after: `L913-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L913-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/275.js#L913-L946) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/275.js#L33-L37)

```diff
-       e: () => AP,
-       g: () => fP
-     })
-   },
-   39837: (PP, JP, RP) => {
+       h: () => At,
+       l: () => Gt,
+       o: () => bt,
+       q: () => Rt
+     });
+     const Lt = /^alloc_failed (\d+) bytes$/;
+ 
+     function Rt(tt, pt) {
+       return At(tt, pt) ? `trap=alloc_failed ${pt} bytes` : `trap=${tt}`
+     }
+ 
+     function At(tt, pt) {
+       return "unreachable" === tt && pt > 0
+     }
+ 
+     function bt(tt, pt, ht) {
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L39-L144` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/275.js#L948-L949) · [Before (L39-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/275.js#L39-L144)

```diff
-       return "fetch" === PP || "timeout" === PP || "integrity" === PP ? "download" : "browser"
-     }
-     RP.d(JP, {
-       e: () => fP,
-       g: () => lP,
-       k: () => IP,
-       m: () => GP,
-       p: () => SP,
-       r: () => wP,
-       t: () => AP,
-       u: () => sP
-     });
-     const fP = "https://discord.gg/playbloxd";
- 
-     function sP(PP, JP) {
-       return "download" === PP ? {
- ... (90 more removed lines; see GitHub link above)
+       return tt.replace(/\s*\n\s*/g, " / ").slice(0, Ut)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4-L889` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L16) · [Before (L4-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/276.js#L4-L889)

```diff
-   43926: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => AP,
-       e: () => fP
-     });
-     const AP = "The world isn't loaded, so no blocks can be seen.",
-       fP = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43161: (PP, JP, RP) => {
-     function AP(PP) {
-       return !(!PP.lobbyLeaderboardInfo && !PP.lobbyManage)
-     }
-     RP.d(JP, {
-       d: () => AP
-     })
-   },
- ... (870 more removed lines; see GitHub link above)
+   39743: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       ITEM_FILES_WITHOUT_SPRITE: () => Ut,
+       ITEM_SPRITES: () => At,
+       ITEM_SPRITES_WITHOUT_FILE: () => bt,
+       ITEM_SPRITE_RUNS: () => Rt,
+       MAX_SPRITE_ITEM_ID: () => Lt
+     });
+     const Lt = 10217,
+       Rt = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       At = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       bt = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       Ut = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277];
+ export const ids = [277, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L4)

```diff
-   57659: (PP, JP, RP) => {
+   39781: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L6-L9` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L6-L7) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L6-L9)

```diff
-       b: () => pP,
-       f: () => GP,
-       i: () => SP,
-       j: () => wP
+       e: () => et,
+       g: () => Gt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L11-L34` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L13) · [Before (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L11-L34)

```diff
-     var AP = RP(41084),
-       fP = RP(42743),
-       sP = RP(42735);
- 
-     function SP(PP, JP, RP, AP) {
-       const fP = sP.v;
-       JP.fill(0), PP.gravity.toArray(JP, fP.gravity), PP.colorDead.toArray(JP, fP.colorDead), RP[fP.ramp] = PP.useRampGradients ? 1 : 0;
-       const SP = PP.getColorGradients(),
-         GP = jP(PP, SP, "colour", AP);
-       RP[fP.colorCount] = GP;
-       for (let sP = 0; sP < GP; sP++) {
-         var lP;
-         const PP = SP[vP(SP, sP)];
-         JP[fP.colorPositions + sP] = PP.gradient, PP.color1.toArray(JP, fP.color1 + 4 * sP), (null !== (lP = PP.color2) && void 0 !== lP ? lP : PP.color1).toArray(JP, fP.color2 + 4 * sP)
-       }
-       const wP = PP.getVelocityGradients(),
- ... (8 more removed lines; see GitHub link above)
+     var Lt = ht(39771),
+       Rt = ht(39763);
+     const At = 16,
+       bt = 40;
+     let Ut = null;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L36` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L15-L23) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L36)

```diff
-     function GP() {
+     function Gt(tt) {
+       const pt = kt({
+         canvas: tt,
+         x: 0,
+         width: tt.width
+       }, bt);
+       if (null === pt || !(0, Lt.b)(pt.pixels)) return null;
+       const ht = new Uint8Array(pt.cols * pt.rows);
+       for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt] = 0 !== pt.pixels[4 * Lt + 3] ? 1 : 0;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L38-L39` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L25-L27) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L38-L39)

```diff
-         key: [],
-         texels: new Uint8Array(4 * sP.n)
+         cols: pt.cols,
+         rows: pt.rows,
+         drawn: ht
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L44-L49` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L31-L33) · [Before (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L44-L49)

```diff
-     function wP(PP, JP) {
-       return IP(PP, lP), !xP(lP, JP.key) && (JP.key.length = 0, JP.key.push(...lP), JP.key.length > 0 && function(PP, JP) {
-         for (let RP = 0; RP < sP.n; RP++) fP.k.GetCurrentGradient(RP / sP.n, PP, ((PP, JP, RP) => {
-           AP.Color3.LerpToRef(PP.color, JP.color, RP, gP)
-         })), JP[4 * RP] = 255 * gP.r, JP[4 * RP + 1] = 255 * gP.g, JP[4 * RP + 2] = 255 * gP.b, JP[4 * RP + 3] = 255
-       }(PP.getRampGradients(), JP.texels), !0)
+     function et(tt) {
+       const pt = kt((0, Rt.b)(tt), At);
+       return null !== pt && (0, Lt.b)(pt.pixels)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L53-L57` → after: `L37-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L37-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L37-L52) · [Before (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L53-L57)

```diff
-       JP.length = 0;
-       const RP = PP.useRampGradients ? PP.getRampGradients() : null;
-       if (null !== RP && void 0 !== RP && RP.length) {
-         JP.push(RP.length);
-         for (const PP of RP) JP.push(PP.gradient, PP.color.r, PP.color.g, PP.color.b)
+       let {
+         canvas: ht,
+         x: Lt,
+         width: Rt
+       } = tt;
+       if (0 === Rt || 0 === ht.height) return null;
+       if (Ut ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === Ut) return null;
+       const At = Ut.canvas;
+       At.height = Math.min(ht.height, pt), At.width = Math.max(1, Math.round(Rt * At.height / ht.height));
+       const bt = Ut;
+       return bt.imageSmoothingQuality = "high", bt.drawImage(ht, Lt, 0, Rt, ht.height, 0, 0, At.width, At.height), {
+         cols: At.width,
+         rows: At.height,
+         pixels: bt.getImageData(0, 0, At.width, At.height).data
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L88-L112` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L56) · [Before (L88-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L88-L112)

```diff
-   45669: (PP, JP, RP) => {
-     function AP(PP, JP, RP) {
-       const AP = JP * JP * 4,
-         fP = PP[0].layers,
-         sP = fP * (PP.length - 1) + PP[PP.length - 1].layers,
-         SP = new Uint8Array(sP * AP);
-       PP.forEach(((JP, RP) => {
-         const sP = RP + 1 < PP.length ? Math.min(JP.layers, fP) : JP.layers;
-         SP.set(new Uint8Array(JP.pixels.buffer, JP.pixels.byteOffset, sP * AP), RP * fP * AP)
-       }));
-       const GP = Math.max(1, Math.min(sP, RP || sP));
-       if (GP === sP) return [{
-         pixels: SP,
-         layers: sP
-       }];
-       const lP = [];
- ... (9 more removed lines; see GitHub link above)
+   39785: (tt, pt, ht) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L114` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L58) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L114)

```diff
-       e: () => AP,
+       d: () => At,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L117` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L61-L64) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L117)

```diff
-     const fP = new WeakMap;
+     var Lt = ht(752),
+       Rt = ht(4218);
+     const At = 30,
+       bt = 1e4;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L120-L141` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L67-L69) · [Before (L120-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L120-L141)

```diff
-       var AP, sP;
-       const SP = null !== (AP = fP.get(PP)) && void 0 !== AP ? AP : new Map;
-       fP.set(PP, SP);
-       const GP = null !== (sP = SP.get(JP[0])) && void 0 !== sP ? sP : [];
-       SP.set(JP[0], GP);
-       const lP = GP.find((PP => PP.urls.length === JP.length && PP.urls.every(((PP, RP) => PP === JP[RP]))));
-       if (lP) return lP.built;
-       const wP = {
-         urls: [...JP],
-         built: RP()
-       };
-       return GP.push(wP), wP.built.catch((() => {
-         GP.splice(GP.indexOf(wP), 1)
-       })), wP.built
-     }
-   },
- ... (6 more removed lines; see GitHub link above)
+       for (const bt of Lt.y) {
+         var At;
+         tt.setCosmetic(bt, null !== (At = pt.cosmetics[bt]) && void 0 !== At ? At : (0, Rt.d)(bt))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L148-L152` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L82-L84) · [Before (L148-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L148-L152)

```diff
-   57699: (PP, JP, RP) => {
-     RP.d(JP, {
-       createLiteRendererAsync: () => bI,
-       liteBabylonBackend: () => qP,
-       setPipelineFailureHook: () => GJ
+   39787: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       rasterNametag: () => bt
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L154-L355` → after: `L86-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L86-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L86-L111) · [Before (L154-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L154-L355)

```diff
-     var AP = RP(41084),
-       fP = RP(41418),
-       sP = RP(41827),
-       SP = RP(41137),
-       GP = RP(41842);
-     class lP extends GP.d {
-       constructor() {
-         for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
-         super(...JP), this.color = new AP.Color3(1, 1, 1), this.alpha = 1, this.material = {
-           name: "colorShader",
-           uniqueId: JP[0].YM().getUniqueId(),
-           shaderPath: "color",
-           fillMode: 4,
-           sideOrientation: null,
-           alphaMode: 2,
-           forceDepthWrite: !1,
- ... (186 more removed lines; see GitHub link above)
+     var Lt = ht(39795),
+       Rt = ht(39801),
+       At = ht(39902);
+     async function bt(tt) {
+       var pt;
+       await At.i.load();
+       const ht = {
+           name: tt.name,
+           info: null,
+           colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
+           ranks: tt.ranks,
+           effects: [],
+           health: null,
+           ub: null,
+           hideNameSeed: null,
+           player: !tt.isYou && void 0 === tt.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L358-L372` → after: `L114-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L114-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L114-L139) · [Before (L358-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L358-L372)

```diff
- 
-     function kP() {
-       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
-     }
-     const qP = {
-       ASP: kP,
-       eIP: (PP, JP) => {
-         const RP = new FP(PP.engine, AP.c.FromArray(JP.clearColor), AP.Color3.FromArray(JP.ambientColor));
-         (0, SP.b)(oP, RP), PP.Rp = RP,
-           function(PP, JP) {
-             const RP = Object.assign((0, NP.j)(PP, "camera"), {
-               layerMask: 268435455
-             });
-             PP.model.nodes.setWorldSource(RP.row, PP.model.view.worldMatrix), PP.camera = JP.activeCamera = RP
-           }(PP, RP), (0, fP.k)(PP, ((PP, JP, RP) => (0, sP.j)(PP, JP, RP, GP.d)))
+   },
+   39745: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       capturePreviewPicture: () => qt,
+       holdPreviewsLow: () => At.g,
+       openLiveFigure: () => it,
+       pageRenderBackend: () => Ot.A,
+       rasterNametag: () => Tt.rasterNametag,
+       yoursOnly: () => rt
+     });
+     var Lt = ht(37510),
+       Rt = ht(37499),
+       At = ht(39749),
+       bt = ht(39756),
+       Ut = ht(5092),
+       Gt = ht(5860);
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L374-L417` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L141) · [Before (L374-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L374-L417)

```diff
-       cIP: () => {},
-       setBabylonFog: () => {},
-       KIP: kP,
-       MIP: () => {},
-       linesFromArrays: (PP, JP, RP) => (0, sP.j)(PP, JP, RP, lP),
-       Ap: () => {},
-       CIP: kP
-     };
-     var eP = RP(57761),
-       dP = RP(57770),
-       KP = RP(57777);
-     class BP {
-       constructor(PP) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const JP = new Promise((PP => {
-           this.refused = PP
- ... (28 more removed lines; see GitHub link above)
+       Kt = bt.e * Gt.f / Gt.e;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L420-L456` → after: `L144-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L144-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L144-L150) · [Before (L420-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L420-L456)

```diff
-       const fP = PP.createBuffer({
-         label: AP,
-         size: MP(JP.byteLength),
-         usage: RP,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(fP.getMappedRange(), 0, JP.byteLength).set(new Uint8Array(JP.buffer, JP.byteOffset, JP.byteLength)), fP.unmap(), fP
-     }
- 
-     function tP(PP, JP) {
-       return Math.floor(Math.log2(Math.max(PP, JP))) + 1
-     }
- 
-     function bP(PP, JP, RP, AP, fP, sP) {
-       const SP = PP.createTexture({
-           label: sP,
- ... (21 more removed lines; see GitHub link above)
+       const Tt = Rt.j.openCharacter(tt, "player");
+       let Ot = !1,
+         rt = !1,
+         it = null,
+         qt = {
+           alpha: Lt.e.player.yaw,
+           beta: Lt.e.player.pitch
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L458-L478` → after: `L152-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L152-L167) · [Before (L458-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L458-L478)

```diff
-       GP(JP, 0, RP, AP);
-       let lP = 1;
-       for (const wP of function*(PP, JP, RP, AP) {
-           let fP = PP,
-             sP = JP,
-             SP = RP;
-           for (; sP > 1 || SP > 1;) {
-             const PP = Math.max(1, sP >> 1),
-               JP = Math.max(1, SP >> 1),
-               RP = new Uint8Array(PP * JP * AP * 4),
-               GP = 4 * sP;
-             let lP = 0;
-             for (let wP = 0; wP < AP; wP++) {
-               const AP = wP * GP * SP;
-               for (let wP = 0; wP < JP; wP++) {
-                 const JP = AP + Math.min(2 * wP, SP - 1) * GP,
- ... (5 more removed lines; see GitHub link above)
+       let ot = null,
+         It = null;
+       const Qt = async () => {
+         const tt = Tt.dev.canvas(),
+           pt = await (Lt = () => tt.isConnected && (0, kt.e)(tt), Rt = At.d, bt = () => !Ot && Tt.isReady(), Ut = ft, new Promise((tt => {
+             let pt = Number.NEGATIVE_INFINITY;
+             const ht = () => {
+               Rt((() => {
+                 try {
+                   if (!bt()) return void tt(!1);
+                   if (Ut.skip()) return void tt(!0);
+                   const Rt = Ut.now();
+                   if (Rt - pt >= Ut.minGapMs && (pt = Rt, Lt())) return void tt(!0);
+                   ht()
+                 } catch (Rt) {
+                   console.warn("[loading-character] couldn't read a figure's frame", Rt), tt(!1)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L480-L686` → after: `L169-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L169-L172) · [Before (L480-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L480-L686)

```diff
-               }
-             }
-             yield {
-               data: RP,
-               width: PP,
-               height: JP
-             }, fP = RP, sP = PP, SP = JP
-           }
-         }(JP, RP, AP, fP)) GP(wP.data, lP++, wP.width, wP.height);
-       return SP
-     }
-     const VP = {
-       premultiplyAlpha: "none",
-       colorSpaceConversion: "none"
-     };
- 
- ... (191 more removed lines; see GitHub link above)
+               }))
+             };
+             ht()
+           })));
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L688-L759` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L174) · [Before (L688-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L688-L759)

```diff
-         super(PP), this.layout = void 0, this.offsets = void 0, this.rowStride = void 0, this.matrices = new Float32Array(512), this.attributes = void 0, this.frame = -1, this.count = 0, this.packedSource = null, this.packedBatch = null, this.layout = null !== (AP = null === RP | … [truncated]
-           this.inputs[PP] = new yJ(this.attributesKey, 4 * this.offsets[JP], 4 * this.rowStride, RP.strides[PP])
-         })), this.attributes = this.rowStride > 0 ? new Float32Array(32 * this.rowStride) : null, this.bind(this.matrices, this.attributes), PP.batchUploads.set(JP, this), JP.PU.addOnce((() => {
-           this.release()
-         }))
-       }
-       rebind() {
-         this.bind(this.matrices, this.attributes)
-       }
-       get packedMatrices() {
-         return this.matrices
-       }
-       packedRowMesh(PP) {
-         const JP = this.packedBatch;
-         return JP.renderSelf ? 0 === PP ? this.packedSource : JP.instances[PP - 1] : JP.instances[PP]
-       }
- ... (56 more removed lines; see GitHub link above)
+         return !pt || Ot || rt || (rt = !0, ht(!0)), pt
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L761-L782` → after: `L176-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L176-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L176-L205) · [Before (L761-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L761-L782)

```diff
- 
-     function LJ(PP, JP, RP) {
-       var AP;
-       let fP = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-         sP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xJ;
-       const SP = null !== (AP = JP._colorFormat) && void 0 !== AP ? AP : "bgra8unorm",
-         GP = fP ? 15 : 0;
-       return RP ? {
-         ...PP,
-         targets: [{
-           format: SP,
-           blend: {
-             color: RP,
-             alpha: sP
-           },
-           writeMask: GP
- ... (6 more removed lines; see GitHub link above)
+       return Tt.ready.then((() => !Ot && (0, mt.g)(Tt, pt, At.d))).then((async tt => {
+         if (!Ot && Tt.isReady() && await Qt() && tt) return (0, et.e)(Tt.dev.canvas(), (() => !Ot && Tt.isReady()), Gt, mt.d)
+       })).catch((tt => {
+         console.warn("[loading-character] a figure couldn't draw", tt)
+       })), {
+         resize: (tt, pt) => {
+           const Lt = (0, bt.i)(tt, pt, window.devicePixelRatio, void 0, Kt),
+             Rt = null !== it && (it[0] !== Lt[0] || it[1] !== Lt[1]);
+           it = Lt, Tt.resize(tt, pt, Kt), Rt && rt && (rt = !1, ht(!1), Qt())
+         },
+         turn: (tt, pt) => {
+           !Ot && Tt.isReady() && ((tt, pt) => {
+             qt = (0, Ut.i)(qt, tt, pt), Tt.setOrbit({
+               yaw: qt.alpha,
+               pitch: qt.beta
+             })
+ ... (14 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L784-L787` → after: `L207-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L207-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L207-L211) · [Before (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L784-L787)

```diff
-         targets: [{
-           format: SP,
-           writeMask: GP
-         }]
+         hitMask: () => ot,
+         close: () => {
+           var tt;
+           Ot = !0, null === (tt = It) || void 0 === tt || tt(), Tt.close()
+         }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L792-L801` → after: `L216-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L216-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L216-L225) · [Before (L792-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L792-L801)

```diff
-       PP._renderables.push(JP)
-     }
- 
-     function ZJ(PP) {
-       return PP._device
-     }
- 
-     function nJ(PP) {
-       var JP, RP;
-       return null !== (JP = null === (RP = PP._frameGraph) || void 0 === RP ? void 0 : RP._tasks) && void 0 !== JP ? JP : []
+       return new Promise((ht => {
+         const Lt = Rt => {
+           (0, At.d)((() => {
+             if (!pt()) return void ht(null);
+             const At = tt.isConnected ? (0, et.h)((0, et.b)(tt)) : null;
+             null !== At || Rt <= 1 || !tt.isConnected ? ht(At) : Lt(Rt - 1)
+           }))
+         };
+         Lt(mt.d)
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L804-L805` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L236-L239) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L804-L805)

```diff
-     function DJ(PP) {
-       return PP._currentEncoder
+     function At(tt, pt, ht) {
+       let [At, bt] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [tt, pt], Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Lt, Gt = Math.min(Number.isFinite(ht) && ht > 0 ? ht : 1, Rt);
+       const et = Math.max(0, At, tt) * Math.max(0, bt, pt) * Gt * Gt;
+       return et > Ut && (Gt *= Math.sqrt(Ut / et)), [Math.max(1, Math.floor(Math.max(0, tt) * Gt)), Math.max(1, Math.floor(Math.max(0, pt) * Gt))]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L807` → after: `L241-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L241-L242) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L807)

```diff
- 
+   },
+   40175: (tt, pt, ht) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L809-L824` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L244) · [Before (L809-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L809-L824)

```diff
-       return PP.createBindGroupLayout({
-         label: "lite-scene-equivalent",
-         entries: [{
-           binding: 0,
-           visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }, {
-           binding: 1,
-           visibility: GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
-           }
-         }]
-       })
+       return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L826-L829` → after: `L246-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L246-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L246-L256) · [Before (L826-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L826-L829)

```diff
-     const hJ = "greater-equal",
-       aJ = 2e5,
-       YJ = 1e5,
-       iJ = new WeakMap;
+     ht.d(pt, {
+       e: () => Rt,
+       i: () => Gt,
+       k: () => kt,
+       l: () => Ut,
+       n: () => bt,
+       p: () => et,
+       q: () => Lt,
+       t: () => At
+     });
+     const Rt = "https://discord.gg/playbloxd";
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L832-L874` → after: `L259-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L259-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L259-L282) · [Before (L832-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L832-L874)

```diff
-       let RP = iJ.get(PP);
-       if (!RP) {
-         RP = {
-           module: PP.createShaderModule({
-             label: "placeholder",
-             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
-           }),
-           pipelines: new Map
-         }, iJ.set(PP, RP)
-       }
-       const AP = `${JP._colorFormat}|${JP._depthStencilFormat}|${JP._sampleCount}`;
-       let fP = RP.pipelines.get(AP);
-       if (!fP) {
-         var sP;
-         const {
-           module: SP
- ... (27 more removed lines; see GitHub link above)
+       return "download" === tt ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === tt || "noContext" === tt || "graphicsLost" === tt ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${tt}Title`,
+         help: `wasmUnsupported:${tt}Help${pt?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L879-L915` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L286-L289) · [Before (L879-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L879-L915)

```diff
-     function mJ(PP, JP, RP) {
-       const AP = JP.eye,
-         fP = JP.viewMatrix;
-       PP[0] = AP[0] + fP[2] * RP, PP[1] = AP[1] + fP[6] * RP, PP[2] = AP[2] + fP[10] * RP
-     }
-     var OJ = RP(41899),
-       rJ = RP(57654),
-       XJ = RP(41113),
-       oJ = RP(39813),
-       NJ = RP(42799);
-     const cJ = Math.PI,
-       FJ = cJ / 1.95,
-       kJ = [5e-4 / 94, 125e-7, 5e-4 / 18],
-       qJ = [
-         [68e-8, .686],
-         [55e-8, .678],
- ... (21 more removed lines; see GitHub link above)
+     function bt(tt, pt) {
+       return {
+         ...At(tt, pt),
+         help: pt ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${tt}StillHelp`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L939-L940` → after: `L293-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L293-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L293-L302) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L939-L940)

```diff
-     function BJ(PP, JP, RP) {
-       return Math.min(Math.max(PP, JP), RP)
+     function Ut(tt) {
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${tt}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L947-L951` → after: `L306-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L306-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L306-L316) · [Before (L947-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L947-L951)

```diff
-       return JP ? `${JP}${PP[0].toUpperCase()}${PP.slice(1)}` : PP
-     }
- 
-     function tJ(PP) {
-       return CJ.replace(new RegExp(`\\b(${MJ.join("|")})\\b`, "g"), (JP => UJ(JP, PP)))
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: pt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: tt.code
+         },
+         discordLink: pt,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L954` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L319) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L954)

```diff
-     function bJ(PP, JP, RP) {
+     function et() {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L956-L961` → after: `L321-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L321-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L321-L327) · [Before (L956-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L956-L961)

```diff
-         position: JP,
-         exposure: `${PP}.exposure`,
-         turbidity: `${PP}.turbidity`,
-         rayleigh: `${PP}.rayleigh`,
-         zenithOffset: `${PP}.zenithOffset`,
-         tint: RP
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L1050-L1053` → after: `L333-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L333-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/277.js#L333-L341) · [Before (L1050-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/277.js#L1050-L1053)

```diff
-         slots: RP,
-         floats: Math.max(4, 4 * Math.ceil(AP / 4)),
-         wgsl: `${sP.join("\n")}\nstruct ${PP} {\n${fP.join("\n")}\n}\n`,
-         stridedArrays: SP
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: ht ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: tt.reason
+         },
+         discordLink: null === tt.name,
+         confirm: pt ? "general:reconnect" : tt.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278];
+ export const ids = [278, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L115) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   39854: (PP, JP, RP) => {
+   39781: (tt, pt, ht) => {
+     ht.d(pt, {
+       e: () => et,
+       g: () => Gt
+     });
+     var Lt = ht(39771),
+       Rt = ht(39763);
+     const At = 16,
+       bt = 40;
+     let Ut = null;
+ 
+     function Gt(tt) {
+       const pt = kt({
+         canvas: tt,
+         x: 0,
+         width: tt.width
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L13-L20` → after: `L124-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L124-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L124-L131) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L13-L20)

```diff
-     var AP = RP(37190),
-       fP = RP(37184),
-       sP = RP(4882),
-       SP = RP(5640),
-       GP = RP(39487),
-       lP = RP(39503),
-       wP = RP(39507),
-       IP = RP(39513);
+     var Lt = ht(37510),
+       Rt = ht(37499),
+       At = ht(5092),
+       bt = ht(5873),
+       Ut = ht(39763),
+       Gt = ht(39781),
+       et = ht(39785),
+       kt = ht(39787);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L49` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L160) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L49)

```diff
-         gP = fP.i.openCharacter(PP, "player")
+         mt = Rt.j.openCharacter(tt, "player")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L55-L56` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L166-L167) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L55-L56)

```diff
-           alpha: AP.d.player.yaw,
-           beta: AP.d.player.pitch
+           alpha: Lt.e.player.yaw,
+           beta: Lt.e.player.pitch
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L62` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L173) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L62)

```diff
-       return gP.ready.then((() => !jP && (gP.playEmote(null), (0, wP.d)(gP, JP, (PP => {
+       return mt.ready.then((() => !Tt && (mt.playEmote(null), (0, et.g)(mt, pt, (tt => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L69` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L180) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L69)

```diff
-             if (RP.isConnected && (0, lP.d)(RP)) return !0
+             if (ht.isConnected && (0, Gt.e)(ht)) return !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L72-L73` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L183-L184) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L72-L73)

```diff
-         }(HP, LP, wP.c) && (RP(!0), PP && await async function(PP, JP, RP) {
-           for (let AP = wP.c; AP > 0; AP--) {
+         }(ot, qt, et.d) && (ht(!0), tt && await async function(tt, pt, ht) {
+           for (let Lt = et.d; Lt > 0; Lt--) {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L76` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L187) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L76)

```diff
-               fP = (0, GP.j)(AP);
+               Rt = (0, Ut.k)(Lt);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L78-L80` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L189-L191) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L78-L80)

```diff
-             if ("jg" === RP.wanted(fP.height)) return void RP.jg();
-             const sP = (0, SP.q)(),
-               lP = (0, GP.g)(AP);
+             if ("km" === ht.wanted(Rt.height)) return void ht.km();
+             const At = (0, bt.o)(),
+               Gt = (0, Ut.h)(Lt);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L92` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L203) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L92)

```diff
-           LP() && (vP = (0, sP.g)(vP, PP, JP), gP.setOrbit({
+           qt() && (Ot = (0, At.i)(Ot, tt, pt), mt.setOrbit({
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L100` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L211) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L100)

```diff
-             for (let JP = wP.c; JP > 0; JP--) {
+             for (let pt = et.d; pt > 0; pt--) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L103` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L214) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L103)

```diff
-                 RP = JP.isConnected ? (0, lP.h)(JP) : null;
+                 ht = pt.isConnected ? (0, Gt.g)(pt) : null;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L116` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L227) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L116)

```diff
-       for (let RP = wP.c; RP > 0; RP--) {
+       for (let ht = et.d; ht > 0; ht--) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L118` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/278.js#L229) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/278.js#L118)

```diff
-         const RP = (0, GP.g)((0, GP.b)(PP));
+         const ht = (0, Ut.h)((0, Ut.b)(tt));
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   39870: (PP, JP, RP) => {
+   39787: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/279.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/279.js#L6)

```diff
-       CreateCustomLobby: () => mP
+       rasterNametag: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L46` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L13) · [Before (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L46)

```diff
-     RP(39876);
-     var AP = RP(6269),
-       fP = RP(71),
-       sP = RP(2078),
-       SP = RP(1337),
-       GP = RP.n(SP),
-       lP = RP(5275),
-       wP = RP(1364),
-       IP = RP(1453),
-       gP = RP(6233),
-       jP = RP(1784),
-       vP = RP(39881),
-       yP = RP(1442),
-       zP = RP(134),
-       pP = RP(1857),
-       xP = RP(16),
- ... (23 more removed lines; see GitHub link above)
+     var Lt = ht(39795),
+       Rt = ht(39801),
+       At = ht(39902);
+     async function bt(tt) {
+       var pt;
+       await At.i.load();
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L48-L51` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/279.js#L15-L23) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/279.js#L48-L51)

```diff
-         baseOptions: {
-           gameNameWithVariation: dP ? "classic" : OP,
-           name: "",
-           visibility: "unlisted"
+           name: tt.name,
+           info: null,
+           colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
+           ranks: tt.ranks,
+           effects: [],
+           health: null,
+           ub: null,
+           hideNameSeed: null,
+           player: !tt.isYou && void 0 === tt.relation
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L53-L80` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/279.js#L25-L27) · [Before (L53-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/279.js#L53-L80)

```diff
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
-           mapType: "classic_creativeFlat" === OP ? "flat" : "default",
-           schematicIdList: []
-         },
-         worldOptions: null
-       };
-       dP && (CP.worldOptions = {
-         defaultGamemode: XP,
-         disableProtectors: !1,
-         spawnProtection: !0,
-         disableTpRequests: !1,
- ... (12 more removed lines; see GitHub link above)
+         bt = document.createElement("canvas");
+       bt.getContext("2d", {
+         willReadFrequently: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L82-L91` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/279.js#L29-L33) · [Before (L82-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/279.js#L82-L91)

```diff
-       const [MP, UP] = (0, fP.useState)(CP), [tP, bP] = (0, fP.useState)(null);
- 
-       function VP(PP, JP) {
-         UP({
-           ...MP,
-           baseOptions: {
-             ...MP.baseOptions,
-             [PP]: JP
-           }
-         })
+       const [Ut, Gt] = (0, Rt.b)((0, Rt.f)(Lt.d.Nametag, ht), bt, !0);
+       return 0 === Ut || 0 === Gt ? null : {
+         src: bt.toDataURL("image/png"),
+         width: Ut,
+         height: Gt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L488-L716` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/279.js#L36) · [Before (L488-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/279.js#L488-L716)

```diff
-   },
-   39887: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => lP
-     });
-     var AP = RP(1337),
-       fP = RP.n(AP),
-       sP = RP(71),
-       SP = RP(6228),
-       GP = RP(1536);
- 
-     function lP(PP) {
-       let {
-         locked: JP,
-         children: RP
-       } = PP;
- ... (213 more removed lines; see GitHub link above)
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L4)

```diff
-   39881: (PP, JP, RP) => {
+   39932: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L7)

```diff
-       c: () => IP,
-       f: () => jP
+       b: () => Ut,
+       d: () => bt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L9-L15` → after: `L9-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L9-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L9-L32) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L9-L15)

```diff
-     var AP = RP(71),
-       fP = RP(1658),
-       sP = RP(1442),
-       SP = RP(1797),
-       GP = RP(5686),
-       lP = RP(6981),
-       wP = RP(1536);
+     var Lt = ht(5683);
+     let Rt = null,
+       At = null;
+ 
+     function bt() {
+       return At ??= ht.e(276).then((() => ht(39743))).then((tt => {
+         let {
+           ITEM_SPRITES: pt,
+           ITEM_SPRITES_WITHOUT_FILE: ht,
+           ITEM_FILES_WITHOUT_SPRITE: At
+         } = tt;
+         Rt = function(tt, pt, ht) {
+           const Rt = new Set,
+             At = (0, Lt.p)(pt);
+           let bt = 0;
+           for (const [Lt, Ut] of tt.entries()) Lt === At[bt] ? bt++ : Rt.add(Ut);
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L18-L51` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L35-L36) · [Before (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L18-L51)

```diff
-       let {
-         loading: JP,
-         schematics: RP,
-         onSchematicPicked: AP,
-         selectedSchematicIdList: fP = [],
-         disableAutoExport: lP
-       } = PP;
-       const {
-         t: IP
-       } = (0, sP.A)();
-       return (0, wP.jsxs)("div", {
-         className: "SchematicList",
-         children: [JP && (0, wP.jsx)(SP.b, {}), !JP && 0 === RP.length && (0, wP.jsx)("div", {
-           className: "NoSchematicsText",
-           children: IP("worldBuilder:noSavedSchematic")
-         }), !JP && RP.map((PP => (0, wP.jsx)(GP.e, {
- ... (18 more removed lines; see GitHub link above)
+       var pt, ht;
+       return null !== (pt = null === (ht = Rt) || void 0 === ht ? void 0 : ht.has(tt)) && void 0 !== pt && pt
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L55-L92` → after: `L101-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L101-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L101-L115) · [Before (L55-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L55-L92)

```diff
-       let {
-         ownedSchematics: JP,
-         currentWorldSchematicId: RP,
-         onClose: fP
-       } = PP;
-       const {
-         t: SP
-       } = (0, sP.A)(), [GP, gP] = (0, AP.useState)(null);
-       return (0, wP.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === GP && (0, wP.jsxs)(wP.Fragment, {
-           children: [(0, wP.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: SP("worldBuilder:schematicList")
-           }), (0, wP.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
- ... (22 more removed lines; see GitHub link above)
+       return `team-${tt.iconName}`
+     }
+     const Dt = new Map;
+     for (const [st, dt] of Object.entries(Qt)) {
+       const tt = Bt(dt),
+         pt = It.I[st];
+       pt && Dt.set(pt.toLowerCase(), {
+         icon: tt,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+         },
+         visible: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L97-L111` → after: `L122-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L122-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L122-L136) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L97-L111)

```diff
-       let {
-         ownedSchematics: JP,
-         currentWorldSchematicId: RP,
-         onClose: AP
-       } = PP;
-       fP.NotificationProvider.showCustomPopup({
-         body: PP => (0, wP.jsx)(gP, {
-           ownedSchematics: JP,
-           currentWorldSchematicId: RP,
-           onClose: PP
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: AP,
-         unlockPointerKey: "schematicListPopup"
-       })
+       if (tt !== Mt) {
+         Mt = tt;
+         for (const tt of Ct) tt()
+       }
+     }
+ 
+     function lt(tt) {
+       var pt;
+       return "string" === typeof tt && Mt && null !== (pt = Dt.get(tt.toLowerCase())) && void 0 !== pt ? pt : null
+     }
+ 
+     function Xt(tt) {
+       return Ct.add(tt), () => {
+         Ct.delete(tt)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L114-L116` → after: `L139-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L139-L142) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L114-L116)

```diff
-   57548: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       runClientGameMessage: () => mP
+   39821: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       d: () => bt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L118-L131` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L144) · [Before (L118-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L118-L131)

```diff
-     var AP = RP(3082),
-       fP = RP(3127),
-       sP = RP(1637),
-       SP = RP(39881),
-       GP = RP(7038),
-       lP = RP(1337),
-       wP = RP.n(lP),
-       IP = RP(71),
-       gP = RP(1658),
-       jP = RP(1784),
-       vP = RP(457),
-       yP = RP(1442),
-       zP = RP(1706),
-       pP = RP(1536);
+     var Lt = ht(10481);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L134-L194` → after: `L147-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L147-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L147-L152) · [Before (L134-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L134-L194)

```diff
-       let {
-         onFilePicked: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, yP.A)(), [AP, fP] = (0, IP.useState)(null), {
-         getRootProps: sP,
-         getInputProps: SP,
-         isDragActive: lP
-       } = (0, GP.b)({
-         onDrop: PP => {
-           PP.length > 0 && fP(PP[0])
-         },
-         useFsAccessApi: !1
-       }), gP = AP && AP.size > 1024 * vP.Gd;
-       return (0, pP.jsxs)("div", {
- ... (45 more removed lines; see GitHub link above)
+       const [pt, ht, , , Lt] = tt.icon;
+       return {
+         width: pt,
+         height: ht,
+         path: "string" === typeof Lt ? Lt : Lt.join(" ")
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L198-L234` → after: `L159-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L159-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L159-L360) · [Before (L198-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L198-L234)

```diff
-       let {
-         ownedSchematics: JP,
-         onClose: RP,
-         onChosenPreset: AP,
-         onChosenFile: fP
-       } = PP;
-       const {
-         t: sP
-       } = (0, yP.A)();
-       return (0, pP.jsxs)(pP.Fragment, {
-         children: [(0, pP.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: sP("worldBuilder:loadSchematic")
-         }), (0, pP.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: sP("worldBuilder:chooseOneOfYourSchematics")
- ... (21 more removed lines; see GitHub link above)
+       var pt;
+       return null !== (pt = At.get(tt)) && void 0 !== pt ? pt : null
+     }
+   },
+   39905: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => kt,
+       g: () => Gt,
+       j: () => Ut,
+       l: () => et
+     });
+     var Lt = ht(2403);
+     let Rt = null,
+       At = 0;
+     const bt = new Set;
+ 
+ ... (186 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L237-L238` → after: `L363-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L363-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L363-L408) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L237-L238)

```diff
-         })]
-       })
+           if (nt) {
+             const pt = [];
+             ot(nt, "nametag") && pt.push({
+               x: Lp,
+               y: Rp,
+               width: hp,
+               height: yt.height + (ut ? Nt.height : 0)
+             }), Lt && ot(nt, "healthbar") && pt.push(Lt), pt.length > 0 && function(tt, pt, ht) {
+               const Lt = qt(pt),
+                 Rt = Lt / 2,
+                 At = tt => tt.width > 0 && tt.height > 0,
+                 bt = ht.map((tt => ({
+                   x: tt.x + Rt,
+                   y: tt.y + Rt,
+                   width: tt.width - Lt,
+                   height: tt.height - Lt
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L240-L243` → after: `L410-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L410-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L410-L435) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L240-L243)

```diff
-     var HP = RP(6981),
-       ZP = RP(2078),
-       nP = RP(5937),
-       DP = RP(433);
+   },
+   39814: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Ut,
+       f: () => It,
+       h: () => ft,
+       k: () => Bt,
+       l: () => Yt,
+       n: () => Qt,
+       o: () => mt,
+       q: () => Ot
+     });
+     var Lt = ht(702),
+       Rt = ht(424),
+       At = ht(2525),
+       bt = ht(39821);
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L246-L305` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L438) · [Before (L246-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L246-L305)

```diff
-       var JP;
-       let {
-         ownedSchematics: RP,
-         onClose: AP,
-         onChosenEdit: fP,
-         onChosenNew: sP,
-         onChosenDownload: GP
-       } = PP;
-       const {
-         t: lP
-       } = (0, yP.A)(), [wP, gP] = (0, IP.useState)("choose"), [vP, zP] = (0, IP.useState)(null), [xP, LP] = (0, IP.useState)(null);
-       return (0, pP.jsxs)(pP.Fragment, {
-         children: [(0, pP.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: lP("worldBuilder:saveSchematic")
-         }), "choose" === wP && (0, pP.jsxs)(pP.Fragment, {
- ... (44 more removed lines; see GitHub link above)
+       return `bolder ${tt}px 'Jetbrains Mono'`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L309-L389` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L442) · [Before (L309-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L309-L389)

```diff
-       let {
-         type: JP,
-         prepopName: RP,
-         ownedSchematics: AP,
-         onSubmit: fP,
-         onBack: sP
-       } = PP;
-       const {
-         t: SP
-       } = (0, yP.A)(), [GP, lP] = (0, IP.useState)(""), [gP, vP] = (0, IP.useState)(""), [zP, xP] = (0, IP.useState)(null), [LP, HP] = (0, IP.useState)(!0), TP = PP => {
-         var fP;
-         PP = null !== (fP = PP) && void 0 !== fP ? fP : GP;
-         const sP = (0, DP.Gb)(PP, "new" === JP || "existing" === JP && PP !== RP);
-         return sP ? (xP(SP(sP.translationKey, sP.params)), !1) : "new" === JP && AP.find((JP => JP.name === PP)) ? (xP(SP("worldBuilder:schematicAlreadyExists")), !1) : (xP(null), !0)
-       };
-       return (0, pP.jsxs)("div", {
- ... (65 more removed lines; see GitHub link above)
+       return "object" === typeof tt && null !== tt
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L397-L472` → after: `L446-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L446-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L446-L511) · [Before (L397-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L397-L472)

```diff
-       if ("devDownloadJson" !== PP) ! function(PP, JP) {
-         const RP = aP.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, sP.c)().websocketUrl);
-         let GP = !1;
-         const lP = async (PP, JP) => {
-           if (GP) return;
-           GP = !0;
-           const {
-             gameNameWithVariation: AP,
-             lobbyName: SP
-           } = (0, sP.c)(), lP = {
-             gameNameWithVariation: AP,
-             lobbyName: SP
-           };
-           return await (0, WP.postJsonWithMetricsCookiesAndJsonResponse)(`${RP}/schematic/${PP}`, fP.A[PP].toBuffer({
-             ...lP,
-             ...JP
- ... (60 more removed lines; see GitHub link above)
+       const ht = "number" === typeof tt ? tt : "string" === typeof tt ? Number(tt.replace("px", "")) : NaN;
+       return Number.isFinite(ht) && ht > 0 ? ht : pt
+     }
+ 
+     function Tt(tt) {
+       return kt(tt) ? tt : void 0
+     }
+ 
+     function Ot(tt) {
+       const pt = "number" === typeof tt ? Lt.z[tt] : tt;
+       return "string" === typeof pt && Object.hasOwn(Lt.j, pt) ? Lt.j[pt] : void 0
+     }
+ 
+     function rt(tt, pt) {
+       return "string" === typeof tt ? tt : kt(tt) ? "string" === typeof tt.translationKey ? pt.translate(tt.translationKey, tt.params).map((tt => "string" === typeof tt ? tt : tt.icon)).join("") : "string" === typeof tt.entityName ? pt.shownPlayerName(tt.entityName) : "" : void 0 … [truncated]
+     }
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L474-L480` → after: `L513-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L513-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L513-L599) · [Before (L474-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L474-L480)

```diff
-         });
-         else if ("Plugin|WorldBuilder|LoadSchematic" === PP) ! function(PP) {
-           let {
-             ownedSchematics: JP,
-             onChosenFile: RP,
-             onChosenPreset: AP,
-             onClose: fP
+         }
+         At.push({
+           kind: "text",
+           text: rt(tt, ht),
+           size: ft,
+           colour: Kt
+         })
+       }
+       return At
+     }
+ 
+     function Kt(tt) {
+       return void 0 !== tt && "rank" !== tt.kind
+     }
+ 
+     function it(tt, pt) {
+ ... (71 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L482-L496` → after: `L601-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L601-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L601-L844) · [Before (L482-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L482-L496)

```diff
-           gP.NotificationProvider.showCustomPopup({
-             body: PP => (0, pP.jsx)(LP, {
-               ownedSchematics: JP,
-               onChosenFile: RP,
-               onChosenPreset: AP,
-               onClose: PP
-             }),
-             middleScreenPopupClassName: "SchematicPopup",
-             onClose: fP,
-             unlockPointerKey: "schematicLoaderPopup"
-           })
-         }({
-           ownedSchematics: JP,
-           onChosenFile: async PP => {
-             const JP = AP.Ig.from(await PP.arrayBuffer()),
+           if (Tt.icon === Lt.m) return void(0, At.h)(Ut, pt, ht, Rt, bt, ((tt, pt, ht, Lt, Rt, At) => {
+             Dt(Ut, tt, pt, ht, Lt, Rt, At)
+           }));
+           Ut.fillStyle = Tt.mainRGB, Ut.fillRect(pt, ht, Rt, bt);
+           const Ot = et.rankIcon(Tt.icon);
+           if (!Ot) return;
+           const rt = Gt / Ot.height,
+             ft = pt + (Rt - Ot.width * rt) / 2,
+             Kt = ht + (bt - Gt) / 2;
+           Dt(Ut, new Path2D(Ot.path), ft, Kt, rt, (null === (kt = Tt.nameTag) || void 0 === kt ? void 0 : kt.iconRGB) || "white", (null === (mt = Tt.nameTag) || void 0 === mt ? void 0 : mt.iconShadowRGB) || "black")
+         }(tt, pt, ht, bt, Rt, kt, mt), bt
+       }
+       if (0 === tt.text.length) return 0;
+       const Kt = et(tt.size);
+       kt.font = Kt;
+       const it = null !== Ot && void 0 !== Ot ? Ot : kt.measureText(tt.text).width;
+ ... (228 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L498-L542` → after: `L846-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L846-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/280.js#L846-L934) · [Before (L498-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/280.js#L498-L542)

```diff
-                 gameNameWithVariation: SP,
-                 lobbyName: GP
-               } = (0, sP.c)();
-             await (0, WP.postBinaryWithMetricsCookiesAndCustomResponse)(`${RP}/schematic/upload-schematic`, fP.A["upload-schematic"].toBuffer({
-               gameNameWithVariation: SP,
-               lobbyName: GP,
-               schematic: JP
-             }), {
-               retries: 1
-             }, WP.HttpPayloadType.json)
-           },
-           onChosenPreset: PP => {
-             lP("load-from-profile", {
-               schematicId: PP
-             })
-           },
- ... (29 more removed lines; see GitHub link above)
+                 canvas: bt
+               } = At;
+             return At.drawImage(tt, 0, 0), At.globalCompositeOperation = "multiply", At.fillStyle = `rgb(${ht}, ${Lt}, ${Rt})`, At.fillRect(0, 0, bt.width, bt.height), At.globalCompositeOperation = "destination-in", At.drawImage(tt, 0, 0), bt
+           }(Lt, ht)
+         } finally {
+           Lt.close()
+         }
+       })).then((tt => {
+         Lp.get(Rt) === bt && Rp.delete(Rt), tt !== bt.image && (bt.image = tt, St(!1))
+       }), (pt => {
+         console.warn(`[bloxd-wasm-client] text icon ${tt} did not load`, pt), Lp.get(Rt) === bt && (Lp.delete(Rt), Rp.delete(Rt), null !== bt.image && St(!1))
+       })), bt.image
+     }(0, Ot.c)((() => {
+       Rp.clear();
+       for (const [tt, {
+           image: pt
+ ... (73 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [66, 281];
+ export const ids = [281];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L8347` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L8) · [Before (L4-L8347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L8347)

```diff
-   42539: (PP, JP, RP) => {
-     var AP = {
-       "./combat_1.png": 42548,
-       "./dungeon_crumbling_crypt.png": 42554,
-       "./dungeon_frozen_hollow.png": 42560,
-       "./dungeon_wildwood_grove.png": 42568,
-       "./dungeons.png": 42571,
-       "./farming_1.png": 42579,
-       "./fishing_1.png": 42586,
-       "./hub.png": 42591,
-       "./island.png": 42593,
-       "./mining_1.png": 42599,
-       "./mining_1_bridge.png": 42605,
-       "./mining_1_gallery.png": 42613,
-       "./mining_1_hollow.png": 42621,
-       "./mining_1_village.png": 42623
- ... (8328 more removed lines; see GitHub link above)
+   39804: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, pt).getContext("2d", ht);
+       const Lt = document.createElement("canvas");
+       return Lt.width = tt, Lt.height = pt, Lt.getContext("2d", ht)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8351-L8368` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L11-L12) · [Before (L8351-L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8351-L8368)

```diff
-     function mS(PP) {
-       let {
-         conversation: JP,
-         completedLabel: RP
-       } = PP;
-       return (0, jf.jsxs)("article", {
-         className: "SkyblockDialogueConversation",
-         children: [(0, jf.jsxs)("header", {
-           children: [(0, jf.jsx)("h3", {
-             children: JP.questName
-           }), JP.completed && (0, jf.jsx)("span", {
-             className: "SkyblockDialogueCompleted",
-             children: RP
-           })]
-         }), JP.lines.map((PP => (0, jf.jsx)(WS.e, {
-           display: PP.display
- ... (2 more removed lines; see GitHub link above)
+     function Rt(tt, pt) {
+       return tt.getContext("2d", pt)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8370-L8442` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L14-L21) · [Before (L8370-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8370-L8442)

```diff
- 
-     function OS(PP) {
-       let {
-         controller: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, If.A)(), AP = (0, gf.l)(BA, JP.getSnapshot()), fP = Tf();
-       if (!AP.enabled) return null;
-       const sP = !AP.loading && 0 === AP.conversations.length;
-       return (0, jf.jsx)(Zf.e, {
-         show: AP.open,
-         close: JP.dismiss,
-         togglePointerLock: !1,
-         className: "SkyblockSkillsOverlay",
-         children: (0, jf.jsxs)("section", {
- ... (57 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       b: () => Rt,
+       d: () => Lt
+     })
+   },
+   39913: (tt, pt, ht) => {
+     function Lt() {
+       return ht(39921)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8445-L8535` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L24-L25) · [Before (L8445-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8445-L8535)

```diff
-     function rS(PP) {
-       let {
-         controller: JP
-       } = PP;
-       const RP = (0, gf.l)(tA, JP.getSnapshot()),
-         {
-           t: AP
-         } = (0, If.A)(),
-         fP = Tf();
-       return RP.enabled ? (0, jf.jsx)(Zf.e, {
-         show: RP.open,
-         close: JP.dismiss,
-         togglePointerLock: !1,
-         className: "SkyblockSkillsOverlay",
-         children: (0, jf.jsxs)("section", {
-           className: "SkyblockSkillsPanel SkyblockAutographsPanel",
- ... (75 more removed lines; see GitHub link above)
+     function Rt() {
+       return ht(39923)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8572` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L29) · [Before (L8572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8572)

```diff
-       return "next" === PP.phase ? "\u2192" : oS[PP.kind]
+       return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8574-L8640` → after: `L31-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L31-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L31-L37) · [Before (L8574-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8574-L8640)

```diff
-     const cS = (0, hP.memo)((function(PP) {
-       let {
-         controller: JP,
-         display: RP
-       } = PP;
-       const AP = (0, gf.l)(UJ, JP.getNotificationSnapshot()),
-         [fP, sP] = (0, hP.useState)(!1);
-       return (0, gf.h)("qteStateUpdated", (PP => {
-         sP(PP.isActive)
-       })), (0, jf.jsxs)("div", {
-         className: "SkyblockQuestNotificationAnchor" + (fP ? " UnderQte" : ""),
-         role: "status",
-         "aria-live": "polite",
-         "aria-atomic": "true",
-         children: [AP && (0, jf.jsxs)("div", {
-           className: `SkyblockQuestNotification ${AP.kind} ${AP.phase}`,
- ... (51 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       e: () => At,
+       g: () => Lt,
+       i: () => Rt
+     })
+   },
+   40175: (tt, pt, ht) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8642-L8643` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L39) · [Before (L8642-L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8642-L8643)

```diff
-       const JP = parseInt(PP.replace("#", ""), 16);
-       return `${JP>>16&255}, ${JP>>8&255}, ${255&JP}`
+       return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8645-L8695` → after: `L41-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L41-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L41-L69) · [Before (L8645-L8695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8645-L8695)

```diff
-     const kS = (0, hP.memo)((function(PP) {
-       let {
-         controller: JP
-       } = PP;
-       const {
-         t: RP
-       } = (0, If.A)(), AP = (0, gf.l)(ZR, JP.getSnapshot());
-       if (!AP) return null;
-       const fP = "arrival" === AP.phase;
-       return (0, jf.jsxs)("div", {
-         className: Af()("SkyblockPortalTransit", {
-           Departure: !fP,
-           Arrival: fP
-         }),
-         style: {
-           "--portal-rgb": FS(AP.colour),
- ... (35 more removed lines; see GitHub link above)
+     ht.d(pt, {
+       e: () => Rt,
+       i: () => Gt,
+       k: () => kt,
+       l: () => Ut,
+       n: () => bt,
+       p: () => et,
+       q: () => Lt,
+       t: () => At
+     });
+     const Rt = "https://discord.gg/playbloxd";
+ 
+     function At(tt, pt) {
+       return "download" === tt ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8697-L8698` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L71-L77) · [Before (L8697-L8698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8697-L8698)

```diff
-         x: window.innerWidth - 48,
-         y: 48
+         icon: "face-dizzy",
+         title: pt ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
+         help: pt ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === tt ? "noWebAssemblyHelp" : "help"),
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8751-L8781` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L83-L84) · [Before (L8751-L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8751-L8781)

```diff
-         x: Math.cos(RP) * AP,
-         y: Math.sin(RP) * AP * .7
-       }
-     }
- 
-     function QS(PP) {
-       let {
-         origin: JP,
-         target: RP,
-         count: AP
-       } = PP;
-       const fP = [];
-       for (let sP = 0; sP < AP; sP++) {
-         const PP = BS(sP, AP);
-         fP.push((0, jf.jsx)("span", {
-           className: "SkyblockDailyRewardCoin",
- ... (15 more removed lines; see GitHub link above)
+         ...At(tt, pt),
+         help: pt ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${tt}StillHelp`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L8965-L8966` → after: `L90-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L90-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L90-L96) · [Before (L8965-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L8965-L8966)

```diff
-         "--letter-delay": `${VS(PP)}ms`,
-         "--letter-land": `${VS(PP)+300}ms`
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${tt}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10461-L10552` → after: `L102-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L102-L110) · [Before (L10461-L10552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L10461-L10552)

```diff
-         rotation: lP,
-         transform: `rotate(${lP}rad) translate(-${SP}%, -${GP}%)`
-       }
-     }
-   },
-   42481: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => BP
-     });
-     var AP = RP(940),
-       fP = RP(115),
-       sP = RP(3587),
-       SP = RP(41715),
-       GP = RP(42490),
-       lP = RP(898),
-       wP = RP(40004),
- ... (76 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: pt ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: tt.code
+         },
+         discordLink: pt,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10657-L10737` → after: `L116-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L116-L122) · [Before (L10657-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L10657-L10737)

```diff
-         xs: new Int32Array(TP),
-         ys: new Int32Array(TP),
-         zs: new Int32Array(TP),
-         blockIds: new Uint16Array(TP),
-         surfaceYs: new Float32Array(TP)
-       }
-     }
-     class dP {
-       constructor(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = PP, this.sounds = JP, this.lava = new Uint8Array(65536), this.fluidColumn = (0, SP.v)(), this.embers = new GP.i(aP, NP, mP), this.pops = new GP.i(YP, cP, OP), this.popSmoke = new GP.i(iP, FP, rP), this.smoke = new GP.i(WP, kP, XP), this.live = eP(), t … [truncated]
-         for (const RP of (0, SP.p)("lava")) this.lava[RP] = 1
-       }
-       get sourceCount() {
-         return this.count
-       }
- ... (65 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10760-L10762` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L126) · [Before (L10760-L10762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L10760-L10762)

```diff
-     function BP(PP, JP) {
-       let RP;
-       const sP = new dP(PP, new yP(PP, JP));
+     function kt(tt, pt, ht) {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10764-L10769` → after: `L128-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L128-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L128-L132) · [Before (L10764-L10769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L10764-L10769)

```diff
-         onCreate(PP) {
-           RP = PP,
-             function() {
-               return "undefined" !== typeof window && (PP = (0, fP.isMobile)(), JP = (0, AP.b)(), PP && null !== JP && QP.has(JP));
-               var PP, JP
-             }() && sP.drawNoParticles()
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: ht ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: tt.reason
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10771-L10776` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L134-L136) · [Before (L10771-L10776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L10771-L10776)

```diff
-         onAfterRender(PP) {
-           sP.onAfterRender(RP, PP)
-         },
-         onClose() {
-           sP.dispose()
-         }
+         discordLink: null === tt.name,
+         confirm: pt ? "general:reconnect" : tt.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10825-L10826` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L140-L141) · [Before (L10825-L10826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L10825-L10826)

```diff
-   42621: (PP, JP, RP) => {
-     PP.exports = RP.p + "static/media/mining_1_hollow.82ed2e9c753519918230.png"
+   39921: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L10828-L10829` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/281.js#L143-L144) · [Before (L10828-L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/281.js#L10828-L10829)

```diff
-   42623: (PP, JP, RP) => {
-     PP.exports = RP.p + "static/media/mining_1_village.855cb5fdab046ca65e04.png"
+   39923: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L26` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L112) · [Before (L4-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L26)

```diff
-   39896: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       default: () => hP
-     });
-     var AP = RP(1337),
-       fP = RP.n(AP),
-       sP = RP(1871),
-       SP = RP(1334),
-       GP = RP(143),
-       lP = RP(1442),
-       wP = RP(1784),
-       IP = RP(1857),
-       gP = RP(5743),
-       jP = RP(1706),
-       vP = RP(5686),
-       yP = RP(4197),
- ... (7 more removed lines; see GitHub link above)
+   44228: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt,
+       f: () => Rt
+     });
+     const Lt = "The world isn't loaded, so no blocks can be seen.",
+       Rt = "The world isn't loaded, so nothing in it can be seen."
+   },
+   43441: (tt, pt, ht) => {
+     function Lt(tt) {
+       return !(!tt.lobbyLeaderboardInfo && !tt.lobbyManage)
+     }
+     ht.d(pt, {
+       c: () => Lt
+     })
+   },
+ ... (93 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L28-L95` → after: `L114-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L114-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/282.js#L114-L143) · [Before (L28-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/282.js#L28-L95)

```diff
-         type: "preview",
-         preview: PP.preview
-       }
-     }
- 
-     function LP(PP) {
-       let {
-         game: JP,
-         disabled: RP,
-         showPlaceholder: AP
-       } = PP;
-       return null !== JP ? (0, zP.jsx)(vP.e, {
-         source: xP(JP),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: RP,
- ... (52 more removed lines; see GitHub link above)
+         ownerDbId: ht,
+         cachedPasskey: Lt
+       }
+     }(0, et.m)(bt.e, (tt => {
+       const pt = (0, Gt.h)(bt.e, tt);
+       if (!(0, Gt.e)(pt) || pt.RR) return;
+       if (rt++, !pt.JL || null === pt.hR) return void(Ot = null);
+       const ht = mt(pt.hR);
+       Ot = {
+         key: ht,
+         type: pt.pR
+       }, null !== pt.LR && Tt.set(ht, {
+         ie: [...pt.LR],
+         lastOpened: Date.now()
+       })
+     })), (0, et.f)((() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L97-L160` → after: `L145-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L145-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/282.js#L145-L215) · [Before (L97-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/282.js#L97-L160)

```diff
-         })]
-       })
-     }
-     const ZP = {
-       parkourPlace: PP => (0, zP.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, zP.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, zP.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, zP.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [PP(0), PP(2)]
-             }), PP(1)]
-           }), PP(4)]
-         }), (0, zP.jsxs)("div", {
- ... (48 more removed lines; see GitHub link above)
+         },
+         ironChestOpenRequested: {
+           watch: tt => (0, Lt.o)("OpenIronChest", (pt => {
+             let {
+               pos: ht
+             } = pt;
+             tt(function(tt) {
+               return {
+                 pos: tt,
+                 ...it(tt)
+               }
+             }(ht))
+           }))
+         }
+       },
+       ot = {
+ ... (55 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L165-L176` → after: `L615-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L615-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/282.js#L615-L720) · [Before (L165-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/282.js#L165-L176)

```diff
-         t: JP
-       } = (0, lP.A)(), RP = (0, sP.A)(), AP = (0, TP.o)(), jP = (0, gP.e)({
-         refresh: !0
-       }), vP = RP.customGamePlace;
-       if (!(0, SP.i)(vP)) return (0, zP.jsx)(IP.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const yP = GP.e[vP],
-         pP = SP.b[vP],
-         xP = null !== (PP = null === jP || void 0 === jP ? void 0 : jP[vP]) && void 0 !== PP ? PP : null,
-         LP = DP[vP],
-         ZP = pP.map(((PP, RP) => {
+         rootName: At
+       } = ht.getMetaInfo(tt);
+       At !== tt && (Lt.rootName = At);
+       const bt = ht.getItemStat(tt, "armourReduction");
+       return void 0 !== bt && null !== bt && (Lt.armourReduction = bt), Lt
+     }(0, kt.v)((tt => {
+       Kt = tt
+     }));
+     const It = (0, bt.e)("DisplayName", "Description");
+ 
+     function Qt() {
+       return Boolean(At.d.get("useInventory") && At.d.get("useFullInventory"))
+     }
+     let Yt = null;
+     const Bt = {
+         inventory: function() {
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L178-L215` → after: `L722-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L722-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/282.js#L722-L888) · [Before (L178-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/282.js#L178-L215)

```diff
-           return {
-             id: PP.id,
-             category: PP.category,
-             title: JP(PP.displayTranslationKey),
-             tintColour: PP.tintColour,
-             layout: LP[RP],
-             gameCount: PP.maxGames,
-             games: null !== (AP = null === xP || void 0 === xP ? void 0 : xP[PP.id]) && void 0 !== AP ? AP : null
-           }
-         }));
-       return (0, zP.jsxs)("div", {
-         className: fP()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === vP
-         }),
-         children: [(0, zP.jsx)("div", {
-           className: "BackgroundImage",
- ... (22 more removed lines; see GitHub link above)
+           let {
+             pos: ht,
+             ie: Lt
+           } = tt;
+           null === (pt = (0, kt.k)()) || void 0 === pt || pt.send(Ot.c.ChangeIronChestPasskey, (0, Ot.i)({
+             hR: ht,
+             ie: Lt
+           }))
+         },
+         openIronChest(tt) {
+           var pt;
+           let {
+             pos: ht,
+             ie: Lt
+           } = tt;
+           null === (pt = (0, kt.k)()) || void 0 === pt || pt.send(Ot.c.OpenIronChest, (0, Ot.C)({
+ ... (151 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   39917: (PP, JP, RP) => {
+   57772: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L6)

```diff
-       b: () => xP
+       d: () => Kt,
+       g: () => Ut,
+       i: () => bt,
+       m: () => et
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L19` → after: `L11-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L11-L13) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L19)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
-       sP = RP.n(fP),
-       SP = RP(39921),
-       GP = RP(4063),
-       lP = RP(4067);
-     const wP = new Map([
-       [lP.nb, () => RP.e(351).then((() => RP(55260))).then((PP => PP.default))]
-     ]);
-     var IP = RP(1706),
-       gP = RP(1536);
-     const jP = new Map;
+     var Lt = ht(41327),
+       Rt = ht(43006),
+       At = ht(43e3);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L21-L40` → after: `L15-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L15-L33) · [Before (L21-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L21-L40)

```diff
-     function vP(PP) {
-       var JP;
-       const [RP, fP] = (0, AP.useState)(null);
-       return (0, AP.useEffect)((() => {
-         if (null === PP || jP.has(PP) || ! function(PP) {
-             return wP.has(PP)
-           }(PP)) return;
-         let JP = !0;
-         return async function(PP) {
-           const JP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wP).get(PP);
-           return JP ? JP().catch((JP => (console.error(`Failed to load achievement art for ${PP}`, JP), null))) : null
-         }(PP).then((RP => {
-           null !== RP && (jP.set(PP, RP), JP && fP({
-             scope: PP,
-             art: RP
-           }))
- ... (4 more removed lines; see GitHub link above)
+     function bt(tt, pt, ht, Lt) {
+       const Rt = At.w;
+       pt.fill(0), tt.gravity.toArray(pt, Rt.gravity), tt.colorDead.toArray(pt, Rt.colorDead), ht[Rt.ramp] = tt.useRampGradients ? 1 : 0;
+       const bt = tt.getColorGradients(),
+         Ut = Tt(tt, bt, "colour", Lt);
+       ht[Rt.colorCount] = Ut;
+       for (let At = 0; At < Ut; At++) {
+         var Gt;
+         const tt = bt[Ot(bt, At)];
+         pt[Rt.colorPositions + At] = tt.gradient, tt.color1.toArray(pt, Rt.color1 + 4 * At), (null !== (Gt = tt.color2) && void 0 !== Gt ? Gt : tt.color1).toArray(pt, Rt.color2 + 4 * At)
+       }
+       const et = tt.getVelocityGradients(),
+         kt = Tt(tt, et, "sK", Lt);
+       ht[Rt.velocityCount] = kt;
+       for (let At = 0; At < kt; At++) qt(pt, Rt.sK + 4 * At, et[Ot(et, At)]);
+       const mt = tt.useRampGradients ? tt.getColorRemapGradients() : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L45-L101` → after: `L36-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L36-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L36-L40) · [Before (L45-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L45-L101)

```diff
-     function pP(PP) {
-       let {
-         src: JP,
-         silhouette: RP
-       } = PP;
-       const [fP] = (0, AP.useState)((() => zP++)), [sP, SP] = (0, AP.useState)(!1);
-       if (sP) return null;
-       const GP = `AchievementArtOutline${fP}${RP?"Silhouette":""}`;
-       return (0, gP.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gP.jsxs)("filter", {
-           id: GP,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gP.jsx)("feComponentTransfer", {
-             in: RP ? "SourceAlpha" : "SourceGraphic",
- ... (41 more removed lines; see GitHub link above)
+     function Ut() {
+       return {
+         key: [],
+         texels: new Uint8Array(4 * At.m)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L103-L163` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L42) · [Before (L103-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L103-L163)

```diff
-     const xP = (0, AP.memo)((function(PP) {
-       let {
-         scope: JP,
-         id: RP,
-         locked: AP,
-         hidden: fP = !1,
-         lockBadge: lP = !0,
-         className: wP
-       } = PP;
-       const jP = vP(fP ? null : JP),
-         yP = jP && Object.hasOwn(jP, RP) ? jP[RP] : null,
-         zP = fP ? null : function(PP, JP) {
-           var RP, AP;
-           return null !== (RP = null === (AP = SP.g.getDefinition((0, GP.d)(PP, JP))) || void 0 === AP ? void 0 : AP.category) && void 0 !== RP ? RP : null
-         }(JP, RP);
-       return (0, gP.jsxs)("span", {
- ... (45 more removed lines; see GitHub link above)
+     const Gt = [];
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L166` → after: `L45-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L45-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L45-L49) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L166)

```diff
-       return PP(`achievements:set_${JP}`)
+       return kt(tt, Gt), !it(Gt, pt.key) && (pt.key.length = 0, pt.key.push(...Gt), pt.key.length > 0 && function(tt, pt) {
+         for (let ht = 0; ht < At.m; ht++) Rt.i.GetCurrentGradient(ht / At.m, tt, ((tt, pt, ht) => {
+           Lt.Color3.LerpToRef(tt.color, pt.color, ht, mt)
+         })), pt[4 * ht] = 255 * mt.r, pt[4 * ht + 1] = 255 * mt.g, pt[4 * ht + 2] = 255 * mt.b, pt[4 * ht + 3] = 255
+       }(tt.getRampGradients(), pt.texels), !0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L178-L187` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L52-L58) · [Before (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L178-L187)

```diff
-     function lP(PP, JP, RP) {
-       let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const sP = PP(GP[JP], {
-         game: SP(PP, RP),
-         minutes: fP.n
-       });
-       return null === AP ? sP : PP("achievements:countsInWithMaxPerMinute", {
-         where: sP,
-         max: AP
-       })
+     function kt(tt, pt) {
+       pt.length = 0;
+       const ht = tt.useRampGradients ? tt.getRampGradients() : null;
+       if (null !== ht && void 0 !== ht && ht.length) {
+         pt.push(ht.length);
+         for (const tt of ht) pt.push(tt.gradient, tt.color.r, tt.color.g, tt.color.b)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L191-L204` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L63) · [Before (L191-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L191-L204)

```diff
-       const GP = AP.filter((PP => {
-         var JP;
-         return (null === (JP = (0, sP.i)(PP)) || void 0 === JP ? void 0 : JP.scope) === RP
-       })).length;
-       if (RP === fP.nb) return 1 === GP ? PP("achievements:toastBackfillAccountOne") : PP("achievements:toastBackfillAccountMany", {
-         count: GP.toLocaleString(JP)
-       });
-       const lP = SP(PP, RP);
-       return 1 === GP ? PP("achievements:toastBackfillOne", {
-         game: lP
-       }) : PP("achievements:toastBackfillMany", {
-         count: GP.toLocaleString(JP),
-         game: lP
-       })
+       return pt ? pt.length > At.d ? (Lt(`particleStops:${ht}`, `GPU particles use the first 2 and last ${At.d-2} of more than ${At.d} ${ht} gradient stops (${tt.name})`), At.d) : pt.length : 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L207-L213` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L66-L67) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L207-L213)

```diff
-     function IP(PP, JP, RP) {
-       const AP = RP.amount.toLocaleString(JP);
-       return 1 === RP.amount ? PP(`achievements:reward_${RP.currency}_one`, {
-         count: AP
-       }) : PP(`achievements:reward_${RP.currency}_many`, {
-         count: AP
-       })
+     function Ot(tt, pt) {
+       return pt < 2 || tt.length <= At.d ? pt : tt.length - At.d + pt
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L217-L220` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L73) · [Before (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L217-L220)

```diff
-       let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return RP <= 0 || null === (0, AP.h)(fP) ? null : PP("achievements:seasonPassXp", {
-         xp: RP.toLocaleString(JP)
-       })
+       return bt(tt, rt, ft, ht), pt && it(ft, pt) ? null : ft.slice()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L223-L226` → after: `L76-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L76-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L76-L110) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L223-L226)

```diff
-     function jP(PP, JP, RP, AP) {
-       const fP = gP(PP, JP, RP),
-         sP = null === fP ? [] : [fP];
-       for (const SP of AP) sP.push(IP(PP, JP, SP));
+     function it(tt, pt) {
+       if (tt.length !== pt.length) return !1;
+       for (let ht = 0; ht < tt.length; ht++)
+         if (tt[ht] !== pt[ht]) return !1;
+       return !0
+     }
+ 
+     function qt(tt, pt, ht) {
+       var Lt;
+       tt[pt] = ht.gradient, tt[pt + 1] = ht.factor1, tt[pt + 2] = null !== (Lt = ht.factor2) && void 0 !== Lt ? Lt : ht.factor1
+     }
+   },
+   45962: (tt, pt, ht) => {
+     function Lt(tt, pt, ht) {
+       const Lt = pt * pt * 4,
+         Rt = tt[0].layers,
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L230-L240` → after: `L119-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L119-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L119-L185) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L230-L240)

```diff
-     function vP(PP, JP, RP, AP, fP) {
-       const sP = jP(PP, JP, RP, AP);
-       if (0 === sP.length) return null;
-       const GP = 1 === sP.length ? sP[0] : PP("achievements:claimAnd", {
-         first: sP.slice(0, -1).join(", "),
-         last: sP.at(-1)
-       });
-       return null === fP ? GP : PP("achievements:toastClaimIn", {
-         what: GP,
-         game: SP(PP, fP)
-       })
+     function At(tt, pt, ht) {
+       var Lt, At;
+       const bt = null !== (Lt = Rt.get(tt)) && void 0 !== Lt ? Lt : new Map;
+       Rt.set(tt, bt);
+       const Ut = null !== (At = bt.get(pt[0])) && void 0 !== At ? At : [];
+       bt.set(pt[0], Ut);
+       const Gt = Ut.find((tt => tt.urls.length === pt.length && tt.urls.every(((tt, ht) => tt === pt[ht]))));
+       if (Gt) return Gt.built;
+       const et = {
+         urls: [...pt],
+         built: ht()
+       };
+       return Ut.push(et), et.built.catch((() => {
+         Ut.splice(Ut.indexOf(et), 1)
+       })), et.built
+     }
+ ... (51 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L243-L244` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L196-L198) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L243-L244)

```diff
-     function yP(PP, JP) {
-       return PP(`achievements:difficulty_${JP}`)
+     function it(tt, pt, ht, Lt) {
+       let Rt = 0;
+       return tt.isVerticesDataPresent("color") && (Rt |= mt), "none" !== pt && (Rt |= Tt), "thin" === pt && (Rt |= Ot, tt.isVerticesDataPresent("instanceColor") && (Rt |= rt)), Lt.fogEnabled && tt.applyFog && 0 !== Lt.fogMode && (Rt |= ft), ht >= 1 && (Rt |= Kt), Rt
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L248` → after: `L202-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L202-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L202-L253) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L248)

```diff
-       return JP.hidden ? PP("achievements:secretTitle") : JP.definition.title
+       tt.updateColor4("color", pt.color, pt.alpha)
+     }
+     var ot = ht(42038),
+       It = ht(41478);
+     var Qt = ht(41398),
+       Yt = ht(41342),
+       Bt = ht(42024),
+       Dt = ht(42033),
+       Mt = ht(41376),
+       Ct = ht(41378),
+       jt = ht(41388);
+     const lt = Yt.c.GLSL;
+     class Xt {
+       constructor(tt, pt) {
+         this.name = tt, this.bK = pt, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.iJ = {
+           addOnce: tt => {
+ ... (36 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L251-L254` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L257-L258) · [Before (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L251-L254)

```diff
-     function pP(PP, JP) {
-       return PP("achievements:tier", {
-         tier: `${JP.index}/${JP.count}`
-       })
+     function dt(tt) {
+       return st.has(tt)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L257-L260` → after: `L261-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L261-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L261-L356) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L257-L260)

```diff
-     function xP(PP, JP) {
-       return JP.hidden ? JP.definition.hint ? PP("achievements:secretHint", {
-         hint: JP.definition.hint
-       }) : "" : JP.definition.description
+     function Wt(tt) {
+       st.add(tt)
+     }
+     const ut = {
+       create: (tt, pt) => ((0, Qt.m)(tt, new Xt(tt.name, pt)), Ct.d.defines()),
+       write: () => {},
+       addFeature: (tt, pt) => {
+         const ht = tt.mirror;
+         pt.feature === Dt.i && pt.state.dirLightCount > 0 && (tt.disableLighting = !0, (0, Mt.Z)(tt)), "BLOXD_LIGHTING" in pt.defines && (0, It.j)(ht), pt.feature === Bt.e && ((0, ot.j)(pt.state, lt), function(tt, pt) {
+           const ht = tt.bJ().Vr();
+           setTimeout((() => {
+             ht.atlasArrays(pt.sources).then((ht => {
+               (0, ot.d)(tt, pt, ht.map((tt => ({
+                 atlas: tt,
+                 layers: tt.layers
+               }))), ht[0].layerWidth, lt)
+ ... (80 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L263-L264` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L359-L360) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L263-L264)

```diff
-     function LP(PP, JP) {
-       return null !== JP.unlockedAt || JP.hidden || null === JP.progressLimit ? null : PP(`achievements:progressLimit_${JP.progressLimit}`)
+     function nt() {
+       throw new Error("Lite has no WebGL engine, Babylon particles or Babylon picks")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L267-L270` → after: `L415-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L415-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L415-L424) · [Before (L267-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L267-L270)

```diff
-     function HP(PP, JP, RP) {
-       const AP = PP(`achievements:rarity_${RP.tier}`);
-       if (RP.percent > 0 && RP.percent < .1) return PP("achievements:rarityUnderTenth", {
-         tier: AP
+     function Vt(tt) {
+       return Math.max(4, 4 * Math.ceil(tt / 4))
+     }
+ 
+     function ct(tt, pt, ht, Lt) {
+       const Rt = tt.createBuffer({
+         label: Lt,
+         size: Vt(pt.byteLength),
+         usage: ht,
+         mappedAtCreation: !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L272-L278` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L426) · [Before (L272-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L272-L278)

```diff
-       const fP = RP.percent < 1 ? 1 : 0;
-       return PP("achievements:rarityLine", {
-         tier: AP,
-         percent: (Math.floor(RP.percent * 10 ** fP) / 10 ** fP).toLocaleString(JP, {
-           maximumFractionDigits: fP
-         })
-       })
+       return new Uint8Array(Rt.getMappedRange(), 0, pt.byteLength).set(new Uint8Array(pt.buffer, pt.byteOffset, pt.byteLength)), Rt.unmap(), Rt
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L282-L286` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L430) · [Before (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L282-L286)

```diff
-       return new Date(1e3 * JP).toLocaleDateString(PP, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
+       return Math.floor(Math.log2(Math.max(tt, pt))) + 1
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L289-L294` → after: `L433-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L433-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L433-L489) · [Before (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L289-L294)

```diff
-     function nP(PP, JP) {
-       return new Date(JP).toLocaleDateString(PP, {
-         month: "short",
-         year: "numeric",
-         timeZone: "UTC"
-       })
+     function Et(tt, pt, ht, Lt, Rt, At) {
+       const bt = tt.createTexture({
+           label: At,
+           size: {
+             width: ht,
+             height: Lt,
+             depthOrArrayLayers: Rt
+           },
+           format: "rgba8unorm",
+           mipLevelCount: zt(ht, Lt),
+           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
+         }),
+         Ut = (pt, ht, Lt, At) => {
+           tt.queue.writeTexture({
+             texture: bt,
+             mipLevel: ht
+ ... (41 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L297-L300` → after: `L496-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L496-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L496-L523) · [Before (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L297-L300)

```diff
-     function DP(PP, JP, RP) {
-       return PP(`achievements:timeLeft_${RP.unit}`, {
-         count: RP.count.toLocaleString(JP)
-       })
+     function Jt(tt) {
+       if (tt.startsWith("data:")) {
+         const pt = tt.search(/[;,]/);
+         return `data:${pt>5?tt.slice(5,pt):""} URL of ${tt.length} characters`
+       }
+       return tt.length > 80 ? `${tt.slice(0,80)}...` : tt
+     }
+     async function tp(tt) {
+       const pt = await fetch(tt);
+       if (!pt.ok) throw new Error(`${Jt(tt)}: ${pt.status} ${pt.statusText}`);
+       return createImageBitmap(await pt.blob(), St)
+     }
+     async function pp(tt) {
+       const pt = await tp(tt),
+         ht = new OffscreenCanvas(pt.width, pt.height),
+         Lt = ht.getContext("2d", {
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L303-L306` → after: `L526-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L526-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L526-L558) · [Before (L303-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L303-L306)

```diff
-     function TP(PP, JP, RP) {
-       return PP("achievements:endsIn", {
-         time: DP(PP, JP, RP)
-       })
+     function hp(tt, pt) {
+       return (0, xt.f)(tt, pt.urls, (async () => {
+         const ht = await Promise.all(pt.urls.map((async (tt, ht) => {
+             var Lt, Rt, At, bt, Ut;
+             return null !== (bt = null !== (Rt = null === (At = pt.pixels) || void 0 === At ? void 0 : At[ht]) && void 0 !== Rt ? Rt : null, Ut = pt.layerWidth, Lt = null !== bt && void 0 !== bt && bt.byteLength && Ut && bt.byteLength % (Ut * Ut * 4) === 0 ? {
+               pixels: bt,
+               layerWidth: Ut,
+               layers: bt.byteLength / (Ut * Ut * 4)
+             } : null) && void 0 !== Lt ? Lt : await async function(tt) {
+               const {
+                 pixels: pt,
+                 width: ht
+               } = await pp(tt);
+               return {
+                 pixels: pt,
+                 layerWidth: ht,
+ ... (17 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L309-L314` → after: `L591-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L591-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L591-L594) · [Before (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L309-L314)

```diff
-     function hP(PP, JP, RP) {
-       return PP("achievements:levelProgress", {
-         value: RP.xpIntoLevel.toLocaleString(JP),
-         target: RP.xpForNextLevel.toLocaleString(JP),
-         next: (RP.level + 1).toLocaleString(JP)
-       })
+     function Ap(tt) {
+       for (const pt of (0, Ht.i)(tt))
+         if (!Rp.has((0, Ht.f)(pt))) return !1;
+       return !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L343-L345` → after: `L597-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L597-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L597-L605) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L343-L345)

```diff
-     function zP() {
-       vP.clear();
-       for (const PP of yP) PP()
+     function bp(tt) {
+       const pt = Rp.get(tt);
+       if (!pt) return null;
+       const [ht, Lt, Rt] = pt;
+       return {
+         srcFactor: Lp.get(ht),
+         dstFactor: Lp.get(Lt),
+         operation: Rt
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L349-L350` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L610) · [Before (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L349-L350)

```diff
-       var JP, RP, AP;
-       return `${null!==(JP=PP.playerUrlId)&&void 0!==JP?JP:""}|${null!==(RP=PP.playerLowerCaseName)&&void 0!==RP?RP:""}|${null!==(AP=PP.achScope)&&void 0!==AP?AP:""}|${!0===PP.achAll}`
+       Up = tt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L352-L354` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L612) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L352-L354)

```diff
-     const xP = new Set([420, 435]),
-       LP = new WeakSet;
-     const HP = 1500;
+     const ep = new WeakSet;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L356-L363` → after: `L614-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L614-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L614-L729) · [Before (L356-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L356-L363)

```diff
-     function ZP(PP, JP) {
-       const RP = pP(JP),
-         AP = vP.get(RP);
-       if ((null === AP || void 0 === AP ? void 0 : AP.userContext) === PP) return AP.response;
-       const fP = async function(PP, JP) {
-         try {
-           return await PP()
-         } catch (AP) {
+     function kp(tt) {
+       return ep.has(tt)
+     }
+ 
+     function mp(tt, pt, ht, Lt) {
+       let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       var At;
+       kp(tt) || (null === (At = Up) || void 0 === At || At(pt, ht, Lt, Rt))
+     }
+     class Tp {
+       constructor(tt) {
+         this.resources = tt, this.matrixKey = {
+           capacity: 0
+         }, this.attributesKey = {
+           capacity: 0
+         }, this.inputs = Object.create(null);
+ ... (100 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L365-L367` → after: `L731-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L731-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L731-L733) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L365-L367)

```diff
-           if (!(AP instanceof SP.d) || 429 !== AP.httpCode) throw AP;
-           if (await (0, GP.P)((0, IP.i)(Math.max(HP, null !== (RP = AP.retryAfterMs) && void 0 !== RP ? RP : 0))), !JP()) throw LP.add(AP), AP;
-           return PP()
+           const pt = null !== (Gt = bt[Ut[et]]) && void 0 !== Gt ? Gt : 0,
+             ht = tt * this.rowStride + this.offsets[et];
+           pt.toArray ? pt.toArray(At, ht) : pt.copyToArray ? pt.copyToArray(At, ht) : At[ht] = pt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L369-L388` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L735) · [Before (L369-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L369-L388)

```diff
-       }((() => wP.e.makeSocialApiRequest("/social/get-player-achievements", PP, JP)), (() => {
-         var PP;
-         return (null === (PP = vP.get(RP)) || void 0 === PP ? void 0 : PP.response) === fP
-       })).then((PP => function(PP) {
-         var JP, RP;
-         return null === PP.achView ? PP : {
-           ...PP,
-           achReleasedScopes: null !== (JP = PP.achReleasedScopes) && void 0 !== JP ? JP : [],
-           achOwnAll: null !== (RP = PP.achOwnAll) && void 0 !== RP ? RP : null
-         }
-       }(PP)));
-       return vP.set(RP, {
-         userContext: PP,
-         response: fP
-       }), fP.catch((PP => {
-         var JP;
- ... (4 more removed lines; see GitHub link above)
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L391-L393` → after: `L762-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L762-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L762-L777) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L391-L393)

```diff
-     function nP(PP) {
-       return PP.urlId ? {
-         playerUrlId: PP.urlId
+     function op(tt, pt, ht) {
+       var Lt;
+       let Rt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
+         At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qp;
+       const bt = null !== (Lt = pt._colorFormat) && void 0 !== Lt ? Lt : "bgra8unorm",
+         Ut = Rt ? 15 : 0;
+       return ht ? {
+         ...tt,
+         targets: [{
+           format: bt,
+           blend: {
+             color: ht,
+             alpha: At
+           },
+           writeMask: Ut
+         }]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L395` → after: `L779-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L779-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L779-L787) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L395)

```diff
-         playerLowerCaseName: PP.name.toLowerCase()
+         ...tt,
+         constants: {
+           ...tt.constants,
+           [Kp]: 1
+         },
+         targets: [{
+           format: bt,
+           writeMask: Ut
+         }]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L401-L452` → after: `L903-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L903-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/283.js#L903-L915) · [Before (L401-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/283.js#L401-L452)

```diff
-         userContext: JP,
-         isUserContextUpdating: RP
-       } = (0, jP.e)(), fP = null === PP || void 0 === PP ? void 0 : PP.playerUrlId, sP = null === PP || void 0 === PP ? void 0 : PP.playerLowerCaseName, SP = null === PP || void 0 === PP ? void 0 : PP.achScope, GP = null === PP || void 0 === PP ? void 0 : PP.achAll, lP = PP && pP … [truncated]
-         key: null,
-         userContext: null,
-         state: {
-           status: "loading"
-         }
-       }), [gP, vP] = (0, AP.useState)(0);
-       return (0, AP.useEffect)((() => {
-         const PP = () => {
-           vP((PP => PP + 1))
-         };
-         return yP.add(PP), () => {
-           yP.delete(PP)
-         }
- ... (36 more removed lines; see GitHub link above)
+         up: Lt,
+         mieDirectionalG: Rt
+       } = tt, At = 1 - Hp(1 - Math.exp(pt[1] / 45e4), 0, 1), bt = tt.rayleigh - (1 - At), Ut = Math.hypot(pt[0], pt[1], pt[2]), Gt = Ut > 0 ? 1 / Ut : 0, et = ht.sunDir;
+       for (let Ot = 0; Ot < 3; Ot++) et[Ot] = pt[Ot] * Gt;
+       const kt = et[0] * Lt[0] + et[1] * Lt[1] + et[2] * Lt[2],
+         mt = 1e3 * Math.max(0, 1 - Math.exp(-(vp - Math.acos(Hp(kt, -1, 1))) / 1.5));
+       ht.sunE = mt;
+       const Tt = .2 * tt.turbidity * 1e-17 * tt.mieCoefficient;
+       for (let Ot = 0; Ot < 3; Ot++) {
+         const tt = Zp[Ot] * bt,
+           pt = yp[Ot] * Tt,
+           Lt = mt / (tt + pt);
+         ht.inScatterR[Ot] = tt * Lt, ht.inScatterM[Ot] = pt * Lt, ht.extinctionBeta[Ot] = 8400 * tt + 1250 * pt
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [66, 284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   39927: (PP, JP, RP) => {
+   42823: (tt, pt, ht) => {
+     var Lt = {
+       "./combat_1.png": 42826,
+       "./dungeon_crumbling_crypt.png": 42835,
+       "./dungeon_frozen_hollow.png": 42843,
+       "./dungeon_wildwood_grove.png": 42852,
+       "./dungeons.png": 42859,
+       "./farming_1.png": 42863,
+       "./fishing_1.png": 42872,
+       "./hub.png": 42877,
+       "./island.png": 42882,
+       "./mining_1.png": 42884,
+       "./mining_1_bridge.png": 42891,
+       "./mining_1_gallery.png": 42893,
+       "./mining_1_hollow.png": 42899,
+       "./mining_1_village.png": 42901
+ ... (19 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L8` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L40-L41) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L6-L8)

```diff
-       e: () => IP,
-       g: () => jP,
-       h: () => gP
+       c: () => Rt,
+       d: () => At
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L10` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L43-L47) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L10)

```diff
-     var AP = RP(4067);
+     const Lt = new WeakMap;
+ 
+     function Rt(tt, pt) {
+       return Lt.set(tt, pt), tt
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L13` → after: `L50-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L50-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L50-L86) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L13)

```diff
-       return Number.isInteger(PP) && PP > 0 && PP <= AP.t
+       var pt;
+       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
+     }
+   },
+   42763: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt
+     });
+     class Lt {
+       constructor(tt, pt, ht) {
+         this.bm = tt, this.beforeOpen = pt, this.afterClose = ht, this.open = !1, this.Wr = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
+           this.isEnabled() && !this.Wr && (this.open = !0, this.beforeOpen(this), this.emit())
+         }, this.close = () => {
+           this.closePanel(!1)
+         }, this.dismiss = () => {
+           this.closePanel(!0)
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L16-L18` → after: `L98-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L98-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L98-L1095) · [Before (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L16-L18)

```diff
-     function sP(PP, JP, RP, sP) {
-       const lP = (0, AP.vb)(JP);
-       return void 0 === JP.reward || sP && fP(JP.reward) || lP.push(`reward must be an integer 1-${AP.t}, in a set with a reward`), (0, AP.sb)(PP) || lP.push(`id must match ${AP.j} and not be a prototype key`), JP.progress && (Object.hasOwn(RP, JP.progress.counter) || lP.push(`pr … [truncated]
+     function bt(tt, pt) {
+       if (tt.metaInfo === Lt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
+       if ("Pig" === tt.type) return "sitting" === tt.pose;
+       if ("Person" !== tt.meshKind || void 0 === tt.meshOpts) return !1;
+       let ht = null === pt || void 0 === pt ? void 0 : pt.get(tt.meshOpts);
+       if (void 0 === ht) {
+         var At, bt;
+         const Lt = (0, Rt.l)(tt);
+         ht = !1, "pig_napoleon" === (null === Lt || void 0 === Lt || null === (At = Lt.opts.textures) || void 0 === At ? void 0 : At.head) ? ht = !0 : "npc_pig_head" === (null === Lt || void 0 === Lt || null === (bt = Lt.opts.textures) || void 0 === bt ? void 0 : bt.head) && (ht  … [truncated]
+       }
+       return "sitting" === ht ? "sitting" === tt.pose : ht
+     }(0, At.e)("skyblock", ((tt, pt) => {
+       pt.setFacingTolerance(bt(tt) ? 0 : null)
+     }));
+     class Ut {
+       constructor(tt) {
+ ... (982 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L23` → after: `L1099-L9856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L1099-L9856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L1099-L9856) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L23)

```diff
-       return void 0 === PP || /(Z|[+-]\d\d:\d\d)$/.test(PP) && !Number.isNaN(Date.parse(PP))
+       let {
+         radius: pt,
+         squareness: ht,
+         wobbles: Lt,
+         samples: Rt
+       } = tt;
+       const At = [];
+       for (let bt = 0; bt < Rt; bt++) {
+         const tt = 2 * Math.PI * bt / Rt,
+           Ut = Math.cos(tt),
+           Gt = Math.sin(tt),
+           et = pt * (Math.abs(Ut) ** ht + Math.abs(Gt) ** ht) ** (-1 / ht) * Lt.reduce(((pt, ht) => {
+             let {
+               lobes: Lt,
+               amount: Rt,
+               phase: At
+ ... (8742 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L25-L29` → after: `L9858-L9919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R9858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L9858-L9919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L9858-L9919) · [Before (L25-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L25-L29)

```diff
- 
-     function lP(PP, JP) {
-       return void 0 === JP || void 0 !== PP.retiresAt && Date.parse(PP.retiresAt) <= Date.parse(JP) ? PP : {
-         ...PP,
-         retiresAt: JP
+     var MU = ht(2504),
+       CU = ht(42935);
+     const jU = {
+       "Grey Portal": "Gray"
+     };
+     for (const PU of Tt.Tc) jU[`${PU} Portal`] = PU;
+     const lU = Object.keys(jU),
+       XU = Object.fromEntries(lU.map((tt => [tt, (0, Tt.V)(Tt.I[`${(0,Tt.Ue)(jU[tt])}Team`])])));
+     Object.fromEntries(lU.map((tt => [tt, Tt.I[`${(0,Tt.Ue)(jU[tt])}UiText`]])));
+     class sU {
+       constructor(tt, pt) {
+         this.presentation = tt, this.portal = pt, this.unlocked = void 0
+       }
+       dm(tt) {
+         const pt = !1 === this.unlocked && tt;
+         this.unlocked = tt, this.Pm();
+ ... (46 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L32-L40` → after: `L9922-L10068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R9922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L9922-L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L9922-L10068) · [Before (L32-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L32-L40)

```diff
-     const wP = function(PP) {
-         var JP, RP, wP, IP, gP;
-         const jP = null !== (JP = PP.counters) && void 0 !== JP ? JP : {},
-           vP = function(PP) {
-             const JP = [],
-               RP = PP.scope === AP.nb;
-             (0, AP.sb)(PP.scope) || JP.push(`scope must match ${AP.j} and not be a prototype key`), RP !== (PP.games === AP.B) ? JP.push(`games is "${AP.B}" exactly for the ${AP.nb} set`) : 0 === PP.games.length && JP.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: fP = null
+     var dU = ht(42810);
+     ht(42792);
+     const WU = {
+         farming_1: {
+           raises: tt => "NPC" === tt.type && "chef" === tt.variation,
+           rise: .4
+         },
+         fishing_1: {
+           raises: tt => "Draugr Warper" === tt.type,
+           rise: .4
+         }
+       },
+       uU = (tt, pt, ht, Lt) => {
+         let {
+           localPlayerId: At
+         } = Lt;
+ ... (131 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L42-L166` → after: `L10070-L10074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10070-L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10070-L10074) · [Before (L42-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L42-L166)

```diff
-             null === fP || Number.isInteger(fP) && fP > 0 || JP.push("seedVersion must be a positive integer");
-             for (const sP in PP.counters) {
-               (0, AP.sb)(sP) || JP.push(`counter ${sP} must match ${AP.j} and not be a prototype key`);
-               const {
-                 kind: fP = "sum",
-                 mirrorsStat: SP,
-                 mirrorsMatch: GP,
-                 maxPerMinute: lP,
-                 counts: wP,
-                 skipsCreative: IP,
-                 showsMaxPerMinute: gP
-               } = PP.counters[sP];
-               IP && !RP && JP.push(`counter ${sP}: only the ${AP.nb} set's counters skip creative (achievementsPlugin)`), "derived" !== fP || RP && AP.E.includes(sP) || JP.push(`counter ${sP}: only the ${AP.nb} set has derived counters, named ${AP.E.join(", ")}`), void 0 === SP | … [truncated]
-             }
-             return JP
-           }(PP),
- ... (109 more removed lines; see GitHub link above)
+             st.sendMessageToServer("skyblockForgeSword", {
+               forgeBlade: pt,
+               forgeGuard: ht,
+               forgeHandle: Lt
+             })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L168-L205` → after: `L10076-L10077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10076-L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10076-L10077) · [Before (L168-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L168-L205)

```diff
-           games_25: {
-             title: "Back for More",
-             description: "Play 25 games",
-             category: "general",
-             progress: {
-               counter: "games_played",
-               target: 25
-             },
-             addedAt: "2026-12-04"
-           },
-           games_100: {
-             title: "Seasoned Player",
-             description: "Play 100 games",
-             category: "general",
-             progress: {
-               counter: "games_played",
- ... (22 more removed lines; see GitHub link above)
+           requestDialogue: () => {
+             st.sendMessageToServer("skyblockQuestDialogue", null)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L207-L234` → after: `L10079-L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10079-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10079-L10083) · [Before (L207-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L207-L234)

```diff
-           play_3_hours: {
-             title: "Getting Comfy",
-             description: "Play for 3 hours in total",
-             category: "general",
-             progress: {
-               counter: "play_minutes",
-               target: 180
-             },
-             addedAt: "2026-12-04"
-           },
-           play_10_hours: {
-             title: "Time Flies",
-             description: "Play for 10 hours in total",
-             category: "general",
-             progress: {
-               counter: "play_minutes",
- ... (12 more removed lines; see GitHub link above)
+           requestSmuggle: (tt, pt) => {
+             st.sendMessageToServer("skyblockSmugglerBuy", {
+               smugglerDay: tt,
+               smugglerSlot: pt
+             })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L236-L252` → after: `L10085-L10108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10085-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10085-L10108) · [Before (L236-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L236-L252)

```diff
-           wins_25: {
-             title: "On a Roll",
-             description: "Win 25 games",
-             category: "mastery",
-             progress: {
-               counter: "wins",
-               target: 25
-             },
-             difficulty: "medium"
-           },
-           wins_250: {
-             title: "Champion",
-             description: "Win 250 games",
-             category: "mastery",
-             progress: {
-               counter: "wins",
- ... (1 more removed lines; see GitHub link above)
+           requestKeepersChairAim: tt => {
+             st.sendMessageToServer("skyblockKeepersChairAim", {
+               keepersChairAimIsland: tt
+             })
+           },
+           requestReachLogOpen: () => {
+             st.sendMessageToServer("skyblockReachLogOpen", null)
+           },
+           requestLampLight: tt => {
+             st.sendMessageToServer("skyblockLampLightCommand", tt)
+           },
+           requestTravel: tt => {
+             st.sendMessageToServer("skyblockMapTravel", tt)
+           }
+         });
+         let Ut, Gt, et, mt, Ot, rt, ot, It, Qt, Yt, Mt, jt, Xt, st, dt = null;
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L254-L262` → after: `L10110-L10111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10110-L10111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10110-L10111) · [Before (L254-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L254-L262)

```diff
-             difficulty: "hard"
-           },
-           try_again: {
-             title: "Try, Try Again",
-             description: "Play on through 10 lost matches. Every loss is practice!",
-             category: "general",
-             progress: {
-               counter: "losses",
-               target: 10
+             playParticles: tt => {
+               st.playParticleEffect(tt)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L264-L274` → after: `L10113-L10114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10113-L10114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10113-L10114) · [Before (L264-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L264-L274)

```diff
-             secret: !0,
-             hint: "Keep going, even when it doesn't go your way",
-             addedAt: "2026-11-12"
-           },
-           losses_100: {
-             title: "Never Give Up",
-             description: "Play on through 100 lost matches",
-             category: "general",
-             progress: {
-               counter: "losses",
-               target: 100
+             vibrate: tt => {
+               zt.g.play("fishBite", tt)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L276-L287` → after: `L10116-L10123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10116-L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10116-L10123) · [Before (L276-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L276-L287)

```diff
-             difficulty: "medium",
-             secret: !0,
-             hint: "Get back up, again and again",
-             addedAt: "2026-12-04"
-           },
-           losses_1000: {
-             title: "Unbreakable",
-             description: "Play on through 1,000 lost matches",
-             category: "general",
-             progress: {
-               counter: "losses",
-               target: 1e3
+             now: () => performance.now()
+           }),
+           Nt = new OU({
+             getLineOwner: tt => st.checkValid(tt) ? st.getLineOwner(tt) : null,
+             isLocalPlayer: tt => st.isLocalPlayer(tt),
+             getHookPosition: tt => {
+               const [pt, , ht] = st.EY(tt);
+               return [pt, ht]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L289-L309` → after: `L10125-L10127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10125-L10127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10125-L10127) · [Before (L289-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L289-L309)

```diff
-             difficulty: "hard",
-             secret: !0,
-             hint: "Nothing keeps you down for long",
-             addedAt: "2026-12-04"
-           },
-           blocks_placed_100: {
-             title: "Builder",
-             description: "Place 100 blocks",
-             category: "building",
-             progress: {
-               counter: "blocks_placed",
-               target: 100
-             }
-           },
-           blocks_placed_10000: {
-             title: "Master Builder",
- ... (5 more removed lines; see GitHub link above)
+             isHushWaiting: () => {
+               var tt;
+               return "waiting" === (null === (tt = bt.hushWait.getSnapshot()) || void 0 === tt ? void 0 : tt.phase)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L311-L319` → after: `L10129-L10130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10129-L10130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10129-L10130) · [Before (L311-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L311-L319)

```diff
-             difficulty: "medium"
-           },
-           blocks_placed_100000: {
-             title: "Grand Architect",
-             description: "Place 100,000 blocks",
-             category: "building",
-             progress: {
-               counter: "blocks_placed",
-               target: 1e5
+             onCastLanded: (tt, pt) => {
+               bt.tideCharts.castLanded(tt, pt)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L321-L339` → after: `L10132-L10133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10132-L10133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10132-L10133) · [Before (L321-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L321-L339)

```diff
-             difficulty: "hard",
-             addedAt: "2026-12-04"
-           },
-           blocks_broken_100: {
-             title: "Breaking Ground",
-             description: "Break 100 blocks",
-             category: "building",
-             progress: {
-               counter: "blocks_broken",
-               target: 100
-             }
-           },
-           blocks_broken_10000: {
-             title: "Demolition Expert",
-             description: "Break 10,000 blocks",
-             category: "building",
- ... (3 more removed lines; see GitHub link above)
+             onLocalHookSettled: () => {
+               yt.onLocalHookSettled()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L341-L349` → after: `L10135-L10136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10135-L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10135-L10136) · [Before (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L341-L349)

```diff
-             difficulty: "medium"
-           },
-           blocks_broken_100000: {
-             title: "Wrecking Ball",
-             description: "Break 100,000 blocks",
-             category: "building",
-             progress: {
-               counter: "blocks_broken",
-               target: 1e5
+             onLocalWaitEnded: tt => {
+               yt.onLocalWaitEnded(tt)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L351-L361` → after: `L10138-L10153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10138-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10138-L10153) · [Before (L351-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L351-L361)

```diff
-             difficulty: "hard",
-             addedAt: "2026-12-04"
-           },
-           items_crafted_50: {
-             title: "Crafty",
-             description: "Craft 50 times",
-             category: "building",
-             progress: {
-               counter: "items_crafted",
-               target: 50
-             }
+             now: () => performance.now()
+           }),
+           Et = new DU({
+             now: () => performance.now(),
+             playerPosition: () => st.checkValid(At) ? st.EY(At) : null,
+             play: (tt, pt, ht, Lt, Rt, bt) => st.playSound(At, tt, pt, 1, {
+               gA: ht,
+               maxHearDist: Lt,
+               refDistance: Rt
+             }, bt)
+           }),
+           St = new Map;
+         let Jt;
+         return {
+           plugins: {
+             lavaParticles: (0, Ht.e)(At, (() => !Et.listsLava))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L363-L391` → after: `L10155-L10170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10155-L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10155-L10170) · [Before (L363-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L363-L391)

```diff
-           items_crafted_1000: {
-             title: "Artisan",
-             description: "Craft 1,000 times",
-             category: "building",
-             progress: {
-               counter: "items_crafted",
-               target: 1e3
-             },
-             difficulty: "medium",
-             addedAt: "2026-12-04"
-           },
-           items_crafted_10000: {
-             title: "Crafting Legend",
-             description: "Craft 10,000 times",
-             category: "building",
-             progress: {
- ... (13 more removed lines; see GitHub link above)
+           onCreate: tt => {
+             st = tt, dt = new CU.SkyblockEntityFacing(tt, ut ? nt : null), bt.portalTransit.resumeArrival(null !== ht && void 0 !== ht ? ht : null), (null !== ht && void 0 !== ht ? ht : Rt) === Rt && (Jt = ct.m.subscribe("toggleMenu", (tt => {
+               "inventory|Workbench" === tt && "cross_to_hub" === bt.quests.getTrackedQuestId() && st.sendMessageToServer("skyblockWorkbenchOpened", null)
+             })));
+             for (const [Lt, Rt] of Object.entries(null !== (pt = Pt[null !== ht && void 0 !== ht ? ht : ""]) && void 0 !== pt ? pt : {})) {
+               var pt;
+               St.set(Lt, new sU({
+                 hasChunk: (pt, ht, Lt) => tt.isBlockInLoadedChunk(pt, ht, Lt),
+                 FQ: (pt, ht, Lt) => tt.blockIdToBlockName(tt.getBlockId(pt, ht, Lt)),
+                 Li: (pt, ht, Lt, Rt) => {
+                   tt.Li(pt, ht, Lt, Rt)
+                 },
+                 playParticles: pt => {
+                   tt.playParticleEffect(pt)
+                 }
+               }, Rt))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L394-L452` → after: `L10204-L10220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10204-L10220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10204-L10220) · [Before (L394-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L394-L452)

```diff
-           player_kills_50: {
-             title: "Contender",
-             description: "Defeat 50 players",
-             category: "combat",
-             progress: {
-               counter: "player_kills",
-               target: 50
-             },
-             difficulty: "medium",
-             addedAt: "2026-12-04"
-           },
-           player_kills_500: {
-             title: "Battle Hardened",
-             description: "Defeat 500 players",
-             category: "combat",
-             progress: {
- ... (43 more removed lines; see GitHub link above)
+           onAfterRender: (tt, pt) => {
+             const ht = st.checkValid(At) ? st.EY(At) : null;
+             bt.navigation.afterRender(ht, performance.now(), pt), bt.glowtide.afterRender(ht, pt.cameraHeading), bt.tideCharts.afterRender(ht), Nt.afterRender()
+           },
+           onClose: () => {
+             var tt, pt, ht, Lt, Rt, At, kt, Tt, rt, ft, Kt, it, qt, Bt, Dt;
+             Jt && ct.m.unsubscribe(Jt), null === (tt = Xt) || void 0 === tt || tt(), Et.dispose(), null === (pt = dt) || void 0 === pt || pt.dispose(), Nt.dispose(), bt.dispose(), null === (ht = Ut) || void 0 === ht || ht(), null === (Lt = Gt) || void 0 === Lt || Lt(), null === ( … [truncated]
+           },
+           onPlayerChangeBlock: (tt, pt, Lt, Rt, Ut, Gt) => {
+             if (tt === At && "Air" === Gt) {
+               const tt = st.getClientOption(At, "creative");
+               bt.skills.predictBlock([pt, Lt, Rt], Ut, tt);
+               const Gt = function(tt, pt) {
+                   if ("hub" === pt || "farming_1" === pt || "mining_1" === pt) return !vt.has(tt) || "hub" !== pt && "mining_1" !== pt ? Object.hasOwn(Ft, tt) ? Ft[tt] : void 0 : gt
+                 }(Ut, ht),
+                 et = ("hub" === ht || "mining_1" === ht) && (Tt.Od.some((tt => tt === Ut)) || Object.hasOwn(Zt, Ut) || "mining_1" === ht && "Block of Coal" === Ut);
+ ... (1 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L455-L520` → after: `L10223-L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10223-L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10223-L10308) · [Before (L455-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L455-L520)

```diff
-           fish_100: {
-             title: "Catch of the Day",
-             description: "Catch 100 fish",
-             category: "exploration",
-             progress: {
-               counter: "fish_caught",
-               target: 100
-             },
-             difficulty: "medium",
-             addedAt: "2026-12-04"
-           },
-           fish_1000: {
-             title: "Master Angler",
-             description: "Catch 1,000 fish",
-             category: "exploration",
-             progress: {
- ... (50 more removed lines; see GitHub link above)
+           onPlayerAttackEntity: (tt, pt) => {
+             if (tt !== At || "Player" !== st.getEntityType(pt)) return;
+             const [ht, Lt, Rt] = st.EY(pt);
+             st.burstParticlePreset("critical", [ht, Lt + 1, Rt], 10)
+           },
+           onChangeBlockFail: tt => {
+             for (const {
+                 AA: pt
+               }
+               of tt) bt.skills.rejectBlock(pt)
+           },
+           onReceivedMessageFromServer: (tt, pt) => {
+             if ("skyblockGatedPortal" === tt) {
+               var ht;
+               const [tt, Lt] = pt;
+               return void(null === (ht = St.get(tt)) || void 0 === ht || ht.dm(Lt))
+ ... (70 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L523-L682` → after: `L10418-L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10418-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10418-L10421) · [Before (L523-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L523-L682)

```diff
-           jumps_25000: {
-             title: "Spring Loaded",
-             description: "Jump 25,000 times",
-             category: "exploration",
-             progress: {
-               counter: "jumps",
-               target: 25e3
-             },
-             difficulty: "medium",
-             addedAt: "2026-12-04"
-           },
-           jumps_250000: {
-             title: "Defying Gravity",
-             description: "Jump 250,000 times",
-             category: "exploration",
-             progress: {
- ... (144 more removed lines; see GitHub link above)
+           Pm: () => {
+             var tt;
+             for (const pt of St.values()) pt.Pm();
+             Et.Pm(), null === (tt = dt) || void 0 === tt || tt.Pm(), bt.skills.Pm(), bt.quests.Pm(), bt.dailyReward.Pm(), bt.mailbox.Pm(), bt.map.Pm()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L685` → after: `L10424-L10432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10424-L10432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10424-L10432) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L685)

```diff
-       }),
+       }
+   },
+   42756: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At,
+       g: () => Rt
+     });
+     var Lt = ht(432);
+     const Rt = (0, Lt.Mb)([0, 0, -1]),
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L687-L694` → after: `L10434-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10434-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10434-L10452) · [Before (L687-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L687-L694)

```diff
-         set: wP
-       }],
-       gP = IP.map((PP => {
-         let {
-           set: JP
-         } = PP;
-         return JP.scope
-       }));
+         name: "S",
+         bearing: (0, Lt.Mb)([0, 0, 1])
+       }, {
+         name: "E",
+         bearing: (0, Lt.Mb)([-1, 0, 0])
+       }, {
+         name: "N",
+         bearing: Rt
+       }, {
+         name: "W",
+         bearing: (0, Lt.Mb)([1, 0, 0])
+       }]
+   },
+   42748: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L696-L700` → after: `L10454-L10463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10454-L10463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10454-L10463) · [Before (L696-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L696-L700)

```diff
-     function jP(PP, JP) {
-       var RP;
-       let AP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
-       const fP = null === (RP = IP.find((JP => JP.set.scope === PP))) || void 0 === RP ? void 0 : RP.set;
-       return void 0 !== fP && Object.hasOwn("achievement" === AP ? fP.achievements : fP.counters, JP)
+     function Rt(tt, pt, ht) {
+       return [100 * (ht.mapMaxX - tt) / (ht.mapMaxX - ht.mapMinX), 100 * (pt - ht.mapMinZ) / (ht.mapMaxZ - ht.mapMinZ)]
+     }
+ 
+     function At(tt, pt, ht, At) {
+       const [bt, Ut] = Rt(tt, pt, At), Gt = Lt.g - ht;
+       return {
+         rotation: Gt,
+         transform: `rotate(${Gt}rad) translate(-${bt}%, -${Ut}%)`
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L703` → after: `L10466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10466) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L703)

```diff
-   39953: (PP, JP, RP) => {
+   42771: (tt, pt, ht) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L705-L707` → after: `L10468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10468) · [Before (L705-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L705-L707)

```diff
-       d: () => fP,
-       h: () => yP,
-       l: () => gP
+       e: () => wt
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L709-L720` → after: `L10470-L10558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10470-L10558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10470-L10558) · [Before (L709-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L709-L720)

```diff
-     var AP = RP(37218);
-     const fP = !1,
-       sP = 12e3,
-       SP = 101,
-       GP = AP.e,
-       lP = (() => {
-         const PP = (sP / 1e3) ** (1 / (SP - 2)),
-           JP = 1e3 / GP,
-           RP = [0, 0];
-         for (let AP = 2; AP <= SP; AP++) RP.push(RP[AP - 1] + Math.round(JP * PP ** (AP - 2)) * GP);
-         return RP
-       })();
+     var Lt = ht(900),
+       Rt = ht(97),
+       At = ht(3658),
+       bt = ht(41982),
+       Ut = ht(42776),
+       Gt = ht(864),
+       et = ht(40308),
+       kt = ht(26);
+     const mt = [.5, .75],
+       Tt = [.9, 1.1],
+       Ot = Gt.e.Di * Gt.e.playerEyeToHeightRatio;
+     class rt {
+       constructor(tt) {
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kt;
+         this.localPlayerId = tt, this.ambientLoops = pt, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
+           [0, 0, 0],
+ ... (73 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L722-L723` → after: `L10560-L10561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10560-L10561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10560-L10561) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L722-L723)

```diff
-     function wP(PP) {
-       return PP < SP ? lP[PP + 1] - lP[PP] : sP
+     function Kt() {
+       return !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L726-L727` → after: `L10564-L10565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10564-L10565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10564-L10565) · [Before (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L726-L727)

```diff
-     function IP(PP) {
-       return PP <= SP ? lP[Math.max(PP, 1)] : lP[SP] + (PP - SP) * sP
+     function it(tt, pt, ht, Lt) {
+       return (tt - Lt[0]) ** 2 + (pt - Lt[1]) ** 2 + (ht - Lt[2]) ** 2
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L730-L760` → after: `L10568-L10574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10568-L10574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10568-L10574) · [Before (L730-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L730-L760)

```diff
-     function gP(PP) {
-       let JP;
-       if (PP >= lP[SP]) JP = SP + Math.floor((PP - lP[SP]) / sP);
-       else
-         for (JP = 1; lP[JP + 1] <= PP;) JP++;
-       return {
-         level: JP,
-         xpIntoLevel: PP - IP(JP),
-         xpForNextLevel: wP(JP)
-       }
-     }
-     const jP = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
- ... (15 more removed lines; see GitHub link above)
+     function qt(tt, pt) {
+       tt[0] = pt[0], tt[1] = pt[1], tt[2] = pt[2]
+     }
+ 
+     function ot(tt, pt, ht, Lt) {
+       tt[0] = pt, tt[1] = ht, tt[2] = Lt
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L763-L769` → after: `L10577-L10578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10577-L10578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10577-L10578) · [Before (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L763-L769)

```diff
-       return vP[function(PP) {
-         var JP;
-         return (null !== (JP = jP.findLast((JP => {
-           let [, RP] = JP;
-           return PP >= RP
-         }))) && void 0 !== JP ? JP : jP[0])[0]
-       }(PP)]
+       let [pt, ht] = tt;
+       return pt + Math.random() * (ht - pt)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L771-L786` → after: `L10580-L10581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10580-L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10580-L10581) · [Before (L771-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L771-L786)

```diff
-   },
-   39937: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => lP,
-       d: () => GP,
-       g: () => jP,
-       j: () => wP,
-       m: () => vP
-     });
-     var AP = RP(151),
-       fP = RP(4063),
-       sP = RP(4067),
-       SP = RP(4056);
-     const GP = 3,
-       lP = 64,
-       wP = 20,
+     const Qt = 17,
+       Yt = Math.ceil(4.25),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L788-L789` → after: `L10583-L10653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10583-L10653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10583-L10653) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L788-L789)

```diff
-       gP = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
+       Dt = 6 - .3 * Math.SQRT2,
+       Mt = {
+         colours: [
+           [255, 205, 95],
+           [255, 120, 35]
+         ],
+         alpha: 1,
+         size: [.05, .09],
+         life: [1.2, 2.2],
+         power: [.5, 1],
+         lift: -.1,
+         spread: .3,
+         count: 1,
+         blendMode: At.h.Add,
+         soft: !1
+       },
+ ... (55 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L793-L804` → after: `L10657-L10661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10657-L10661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10657-L10661) · [Before (L793-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L793-L804)

```diff
-         unlocks: (0, AP.h)(),
-         claims: (0, AP.h)(),
-         counters: (0, AP.h)(),
-         modesPlayed: [],
-         showcase: [],
-         showcaseChosenAt: 0,
-         creatorGames: [],
-         seeds: (0, AP.h)(),
-         companions: (0, AP.h)(),
-         announcedOutOfGame: [],
-         schema: gP,
-         unknownFields: (0, AP.h)()
+         xs: new Int32Array(Bt),
+         ys: new Int32Array(Bt),
+         zs: new Int32Array(Bt),
+         blockIds: new Uint16Array(Bt),
+         surfaceYs: new Float32Array(Bt)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L827-L840` → after: `L10666-L10687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10666-L10687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10666-L10687) · [Before (L827-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L827-L840)

```diff
-         this.sets = PP, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const JP = PP.filter((PP => PP.games === fP.B));
-         if (1 !== JP.length) throw new Error(`Expected one global achievement set, got ${JP.length}`);
-         this.globalSet = JP[0];
-         for (const RP of PP) this.add(RP);
-         for (const RP of this.setsByGame.values()) RP.sort(((PP, JP) => PP.games.length - JP.games.length))
-       }
-       add(PP) {
-         if (this.setByScope.has(PP.scope) || (0, AP.g)(PP.scope)) throw new Error(`Achievement set scope ${PP.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(PP.scope, PP), PP.games !== fP.B)
-           for (const RP of PP.games) {
-             var JP;
-             const AP = null !== (JP = this.setsByGame.get(RP)) && void 0 !== JP ? JP : [];
-             AP.push(PP), this.setsByGame.set(RP, AP)
+         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = tt, this.sounds = pt, this.lava = new Uint8Array(65536), this.fluidColumn = (0, bt.q)(), this.embers = new Ut.f(Mt, Pt, Xt), this.pops = new Ut.f(Ct, gt, st), this.popSmoke = new Ut.f(jt, Ft, dt), this.smoke = new Ut.f(lt, nt, Wt), this.live = Zt(), t … [truncated]
+         for (const ht of (0, bt.i)("lava")) this.lava[ht] = 1
+       }
+       get sourceCount() {
+         return this.count
+       }
+       drawNoParticles() {
+         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
+       }
+       onAfterRender(tt, pt) {
+         this.frame++;
+         const ht = tt.particlesEnabled();
+         if (ht || this.sounds) {
+           if (this.band < 4) this.sweepBand(tt);
+           else {
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L843-L845` → after: `L10692-L10693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10692-L10693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10692-L10693) · [Before (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L843-L845)

```diff
-       getAchievementSet(PP) {
-         var JP;
-         return null !== (JP = this.setByScope.get(PP)) && void 0 !== JP ? JP : null
+       dispose() {
+         this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L847` → after: `L10695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10695) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L847)

```diff
-       getAchievementSetsForGame(PP) {
+       reset() {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L849` → after: `L10697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10697) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L849)

```diff
-         return null !== (JP = this.setsByGame.get(PP)) && void 0 !== JP ? JP : []
+         this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (tt = this.sounds) || void 0 === tt || tt.stop()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L851-L858` → after: `L10699-L10701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10699-L10701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10699-L10701) · [Before (L851-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L851-L858)

```diff
-       getModeKey(PP) {
-         var JP, RP;
-         return null !== (JP = null === (RP = this.getAchievementSetsForGame(PP)[0]) || void 0 === RP ? void 0 : RP.scope) && void 0 !== JP ? JP : PP
-       }
-       getDefinition(PP) {
-         const JP = (0, AP.i)(PP),
-           RP = JP && this.getAchievementSet(JP.scope);
-         return RP && Object.hasOwn(RP.achievements, JP.name) ? RP.achievements[JP.name] : null
+       startSweep(tt) {
+         var pt;
+         this.x0 = Math.floor(tt[0]) - 8, this.y0 = Math.floor(tt[1]) - 5, this.z0 = Math.floor(tt[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = tt[0], this.ear[1] = tt[1] + Ot, this.ear[2] = tt[2], this.feetY = tt[1], this.band = 0, null === (pt = this.sounds) || void  … [truncated]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L860-L863` → after: `L10703-L10737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10703-L10737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10703-L10737) · [Before (L860-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L860-L863)

```diff
-       getReward(PP) {
-         const JP = (0, AP.i)(PP),
-           RP = JP && this.getAchievementSet(JP.scope);
-         return RP ? (0, fP.ab)(RP, JP.name) : null
+       sweepBand(tt) {
+         const {
+           ids: pt,
+           heights: ht,
+           next: Lt,
+           nearNext: Rt,
+           ear: At,
+           x0: Ut,
+           y0: Gt
+         } = this, et = this.z0 + this.band * Yt, kt = Math.min(et + Yt, this.z0 + Qt), mt = (kt - et) * Qt;
+         tt.readColumnTops(Ut, et, Ut + Qt, kt, Gt, Gt + 5 + 3 + 1, this.lava, pt, ht);
+         const Tt = tt.drawsLoweredFluidTops();
+         for (let ft = 0; ft < mt; ft++) {
+           var Ot;
+           const Gt = pt[ft];
+           if (0 === Gt) continue;
+ ... (19 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L865` → after: `L10739-L10741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10739-L10741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10739-L10741) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L865)

```diff
-       isClaimableIn(PP, JP) {
+       emit(tt, pt, ht) {
+         const Lt = this.count;
+         if (0 === Lt) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L867-L869` → after: `L10743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10743) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L867-L869)

```diff
-         if (null === this.getReward(PP)) return !0;
-         const fP = null === (RP = (0, AP.i)(PP)) || void 0 === RP ? void 0 : RP.scope;
-         return void 0 !== fP && JP.includes(fP)
+         (this.emberBudget = Nt(this.emberBudget, Lt, 3, 4, pt), this.popBudget = Nt(this.popBudget, this.nearCount, 14, .5, pt), this.smokeBudget = Nt(this.smokeBudget, Lt, 6, .6, pt), ht && this.emberBudget >= 1 && this.pickCell(tt, this.live, Lt, 0) && this.embers.emit(tt, this … [truncated]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L871-L872` → after: `L10745-L10752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10745-L10752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10745-L10752) · [Before (L871-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L871-L872)

```diff
-       getKnownKeys(PP) {
-         return PP.filter((PP => null !== this.getDefinition(PP)))
+       pickCell(tt, pt, ht, Lt) {
+         const Rt = Math.floor(Math.random() * ht),
+           At = pt.xs[Rt],
+           bt = pt.ys[Rt],
+           Ut = pt.zs[Rt];
+         if (tt.getBlockId(At, bt, Ut) !== pt.blockIds[Rt] || 0 !== tt.getBlockId(At, bt + 1, Ut)) return !1;
+         const Gt = this.centre;
+         return Gt[0] = At + .5 + Lt * (2 * Math.random() - 1), Gt[1] = pt.surfaceYs[Rt], Gt[2] = Ut + .5 + Lt * (2 * Math.random() - 1), !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L875-L880` → after: `L10755-L10829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R10755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L10755-L10829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/284.js#L10755-L10829) · [Before (L875-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/284.js#L875-L880)

```diff
-     const GP = new SP(sP.e.map((PP => {
-       let {
-         set: JP
-       } = PP;
-       return JP
-     })).sort(((PP, JP) => Number(JP.games === fP.B) - Number(PP.games === fP.B) || (PP.scope < JP.scope ? -1 : PP.scope > JP.scope ? 1 : 0))))
+ 
+     function Nt(tt, pt, ht, Lt, Rt) {
+       return Math.min(tt + Math.min(pt / ht, Lt) * Rt, 2)
+     }
+ 
+     function wt(tt, pt) {
+       let ht;
+       const At = new yt(tt, new rt(tt, pt));
+       return {
+         onCreate(tt) {
+           ht = tt,
+             function() {
+               return "undefined" !== typeof window && (tt = (0, Rt.isMobile)(), pt = (0, Lt.b)(), tt && null !== pt && xt.has(pt));
+               var tt, pt
+             }() && At.drawNoParticles()
+         },
+ ... (59 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L6)

```diff
-   39988: (PP, JP, RP) => {
-     RP.d(JP, {
-       showInterestPopup: () => lP
+   40201: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       default: () => Bt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L13` → after: `L8-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L8-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/285.js#L8-L157) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/285.js#L8-L13)

```diff
-     RP(6283);
-     var AP = RP(71),
-       fP = RP(1658),
-       sP = RP(6289),
-       SP = RP(5880),
-       GP = RP(1536);
+     var Lt = ht(1330),
+       Rt = ht.n(Lt),
+       At = ht(1857),
+       bt = ht(1324),
+       Ut = ht(123),
+       Gt = ht(1418),
+       et = ht(1762),
+       kt = ht(1847),
+       mt = ht(5976),
+       Tt = ht(1679),
+       Ot = ht(5911),
+       rt = ht(1504);
+     const ft = 2;
+ 
+     function Kt(tt) {
+       return "firstPartyGame" === tt.type ? {
+ ... (134 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L16-L24` → after: `L160-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L160-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/285.js#L160-L187) · [Before (L16-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/285.js#L16-L24)

```diff
-       const PP = {
-         saved: !1
-       };
-       return fP.NotificationProvider.showCustomPopup({
-         body: JP => (0, GP.jsx)(wP, {
-           onSave: RP => {
-             PP.saved = !0, (0, SP.k)(RP), JP()
-           },
-           onSkip: JP
+       var tt;
+       const {
+         t: pt
+       } = (0, Gt.A)(), ht = (0, At.w)(), Lt = (0, Yt.t)(), Tt = (0, mt.c)({
+         refresh: !0
+       }), Ot = ht.customGamePlace;
+       if (!(0, bt.j)(Ot)) return (0, rt.jsx)(kt.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const ft = Ut.d[Ot],
+         Kt = bt.c[Ot],
+         it = null !== (tt = null === Tt || void 0 === Tt ? void 0 : Tt[Ot]) && void 0 !== tt ? tt : null,
+         ot = Qt[Ot],
+         Bt = Kt.map(((tt, ht) => {
+           var Lt;
+           return {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L26-L45` → after: `L189-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L189-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/285.js#L189-L211) · [Before (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/285.js#L26-L45)

```diff
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           PP.saved || (0, SP.o)("popup")
-         }
-       })
-     }
- 
-     function wP(PP) {
-       let {
-         onSave: JP,
-         onSkip: RP
-       } = PP;
-       return (0, AP.useEffect)((() => {
-         (0, SP.j)()
- ... (4 more removed lines; see GitHub link above)
+         children: [(0, rt.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${Ot}/${ft.largePicture}.png)`
+           }
+         }), (0, rt.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: pt(ft.title)
+         }), (0, rt.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, rt.jsx)(et.c, {
+             onClick: () => (0, kt.navigatePreserveSearch)("/"),
+             children: pt("homePage:backToGames")
+           })
+         }), !Lt && (0, rt.jsx)(It, {
+           place: Ot,
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   40004: (PP, JP, RP) => {
+   40222: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6` → after: `L6-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L150) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L6)

```diff
-       e: () => wJ,
+       e: () => it
+     });
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(40227),
+       Ut = ht(4129),
+       Gt = ht(4137);
+     const et = new Map([
+       [Gt.db, () => ht.e(355).then((() => ht(55356))).then((tt => tt.default))]
+     ]);
+     var kt = ht(1679),
+       mt = ht(1504);
+     const Tt = new Map;
+ 
+     function Ot(tt) {
+ ... (129 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L152-L154) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L8)

```diff
-       l: () => yJ,
+       j: () => it,
+       k: () => rt,
+       m: () => Bt,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L13` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L158) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L13)

```diff
-       w: () => jJ,
+       v: () => Kt,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L16-L147` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L161-L163) · [Before (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L16-L147)

```diff
-     const AP = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       fP = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       sP = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       SP = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       GP = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       lP = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       wP = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       IP = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       gP = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       jP = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       vP = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       yP = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       zP = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       pP = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       xP = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       LP = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (116 more removed lines; see GitHub link above)
+     var Lt = ht(4137),
+       Rt = ht(4129),
+       At = ht(4659);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L149-L151` → after: `L165-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L165-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L165-L226) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L149-L151)

```diff
-     function IJ(PP) {
-       const JP = lJ.get(PP);
-       if (void 0 === JP) throw new Error(`Invalid sound name ${PP} (not in any sound group)`);
+     function bt(tt, pt) {
+       return tt(`achievements:set_${pt}`)
+     }
+     const Ut = {
+       anyLobby: "achievements:countsInAnyLobby",
+       publicLobbies: "achievements:countsInPublicLobbies",
+       publicGames: "achievements:countsInPublicGames",
+       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
+       publicGameVisits: "achievements:countsInPublicGameVisits",
+       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
+       everywhere: "achievements:countsEverywhere"
+     };
+ 
+     function Gt(tt, pt, ht) {
+       let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const At = tt(Ut[pt], {
+ ... (46 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L155-L156` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L230-L240) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L155-L156)

```diff
-     function gJ(PP) {
-       return IJ(PP).group
+     function Ot(tt, pt, ht, Lt, Rt) {
+       const At = Tt(tt, pt, ht, Lt);
+       if (0 === At.length) return null;
+       const Ut = 1 === At.length ? At[0] : tt("achievements:claimAnd", {
+         first: At.slice(0, -1).join(", "),
+         last: At.at(-1)
+       });
+       return null === Rt ? Ut : tt("achievements:toastClaimIn", {
+         what: Ut,
+         game: bt(tt, Rt)
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L159-L160` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L243-L244) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L159-L160)

```diff
-     function jJ(PP) {
-       return IJ(PP).file
+     function rt(tt, pt) {
+       return tt(`achievements:difficulty_${pt}`)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L163-L164` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L247-L248) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L163-L164)

```diff
-     function vJ(PP) {
-       return lJ.has(PP)
+     function ft(tt, pt) {
+       return pt.hidden ? tt("achievements:secretTitle") : pt.definition.title
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L168` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L252-L254) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L168)

```diff
-       return zJ(PP).includes(JP)
+       return tt("achievements:tier", {
+         tier: `${pt.index}/${pt.count}`
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L171-L173` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L257-L260) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L171-L173)

```diff
-     function zJ(PP) {
-       if (!(PP in GJ)) throw new Error(`Invalid sound group ${PP}`);
-       return Object.keys(GJ[PP].sounds)
+     function it(tt, pt) {
+       return pt.hidden ? pt.definition.hint ? tt("achievements:secretHint", {
+         hint: pt.definition.hint
+       }) : "" : pt.definition.description
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L177-L179` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L263-L264) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L177-L179)

```diff
-     function xJ(PP) {
-       let JP = pJ.get(PP);
-       return void 0 === JP && (JP = [...lJ.keys()].filter((JP => JP.startsWith(PP))), pJ.set(PP, JP)), JP
+     function qt(tt, pt) {
+       return null !== pt.unlockedAt || pt.hidden || null === pt.progressLimit ? null : tt(`achievements:progressLimit_${pt.progressLimit}`)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L184-L195` → after: `L267-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L267-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L267-L278) · [Before (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L184-L195)

```diff
-     function ZJ(PP) {
-       const JP = xJ(PP),
-         RP = JP[Math.floor(Math.random() * JP.length)];
-       if (JP.length > 1) {
-         const JP = function(PP, JP) {
-           const RP = `${JP}\n${PP}`;
-           let AP = HJ.get(RP);
-           return void 0 === AP && (AP = xJ(PP).filter((PP => lJ.get(PP).group === JP)), HJ.set(RP, AP)), AP
-         }(PP, lJ.get(RP).group);
-         JP.length > 1 ? LJ.set(RP, JP) : LJ.delete(RP)
-       }
-       return RP
+     function ot(tt, pt, ht) {
+       const Lt = tt(`achievements:rarity_${ht.tier}`);
+       if (ht.percent > 0 && ht.percent < .1) return tt("achievements:rarityUnderTenth", {
+         tier: Lt
+       });
+       const Rt = ht.percent < 1 ? 1 : 0;
+       return tt("achievements:rarityLine", {
+         tier: Lt,
+         percent: (Math.floor(ht.percent * 10 ** Rt) / 10 ** Rt).toLocaleString(pt, {
+           maximumFractionDigits: Rt
+         })
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L198-L199` → after: `L281-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L281-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L281-L294) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L198-L199)

```diff
-     function nJ(PP) {
-       return LJ.get(PP)
+     function It(tt, pt) {
+       return new Date(1e3 * pt).toLocaleDateString(tt, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
+     }
+ 
+     function Qt(tt, pt) {
+       return new Date(pt).toLocaleDateString(tt, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L202` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L321) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L202)

```diff
-   40009: (PP, JP, RP) => {
+   40250: (tt, pt, ht) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L205` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L325) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L205)

```diff
-       e: () => sP
+       d: () => Yt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L207-L208` → after: `L327-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L327-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L327-L354) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L207-L208)

```diff
-     const AP = "__default",
-       fP = ["end", "stop", "playerror"];
+     var Lt = ht(64),
+       Rt = ht(2033),
+       At = ht.n(Rt),
+       bt = ht(707),
+       Ut = ht(723),
+       Gt = ht(2215),
+       et = ht(1823),
+       kt = ht(2049),
+       mt = ht(2047),
+       Tt = ht(1345);
+     const Ot = new(At())({
+         ttl: 6e4,
+         max: 100
+       }),
+       rt = new Set;
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L211-L216` → after: `L357-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L357-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L357-L407) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L211-L216)

```diff
-       const RP = () => {
-         if (function(PP) {
-             return "loaded" === PP.state() && !PP.playing() && !PP._playLock
-           }(PP)) {
-           for (const JP of fP) PP.off(JP, RP);
-           PP.unload(), null === JP || void 0 === JP || JP()
+       const ht = Kt(pt),
+         Lt = Ot.get(ht);
+       if ((null === Lt || void 0 === Lt ? void 0 : Lt.userContext) === tt) return Lt.response;
+       const Rt = async function(tt, pt) {
+         try {
+           return await tt()
+         } catch (Lt) {
+           var ht;
+           if (!(Lt instanceof bt.b) || 429 !== Lt.httpCode) throw Lt;
+           if (await (0, Ut.R)((0, kt.g)(Math.max(ot, null !== (ht = Lt.retryAfterMs) && void 0 !== ht ? ht : 0))), !pt()) throw qt.add(Lt), Lt;
+           return tt()
+         }
+       }((() => et.d.makeSocialApiRequest("/social/get-player-achievements", tt, pt)), (() => {
+         var tt;
+         return (null === (tt = Ot.get(ht)) || void 0 === tt ? void 0 : tt.response) === Rt
+       })).then((tt => function(tt) {
+ ... (35 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L218-L220` → after: `L409-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L409-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/286.js#L409-L453) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/286.js#L218-L220)

```diff
-       };
-       for (const AP of fP) PP.on(AP, RP);
-       RP()
+       }), [mt, Ot] = (0, Lt.useState)(0);
+       return (0, Lt.useEffect)((() => {
+         const tt = () => {
+           Ot((tt => tt + 1))
+         };
+         return rt.add(tt), () => {
+           rt.delete(tt)
+         }
+       }), []), (0, Lt.useEffect)((() => {
+         if (null === Gt || ht) return;
+         let tt = !0;
+         return kt((tt => tt.key === Gt && tt.userContext === pt && "loaded" === tt.state.status ? tt : {
+           key: Gt,
+           userContext: pt,
+           state: {
+             status: "loading"
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   40140: (PP, JP, RP) => {
+   40231: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/287.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/287.js#L6)

```diff
-       settleGuestBackupConflict: () => vP
+       e: () => kt,
+       f: () => Tt,
+       i: () => mt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L8-L34` → after: `L10-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L10-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L70) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/287.js#L8-L34)

```diff
-     var AP = RP(1426),
-       fP = RP(2323),
-       sP = RP(1556),
-       SP = RP(2274),
-       GP = RP(16),
-       lP = RP(2726),
-       wP = RP(1453),
-       IP = RP(1199),
-       gP = RP(1364),
-       jP = RP(2743);
-     async function vP() {
-       try {
-         await SP.b;
-         const JP = await gP.userContextManager.getCurrentUserContext(),
-           RP = IP.c.heldConflict();
-         if (null === RP) return;
- ... (11 more removed lines; see GitHub link above)
+     var Lt = ht(4137);
+ 
+     function Rt(tt) {
+       return Number.isInteger(tt) && tt > 0 && tt <= Lt.s
+     }
+ 
+     function At(tt, pt, ht, At) {
+       const Gt = (0, Lt.rb)(pt);
+       return void 0 === pt.reward || At && Rt(pt.reward) || Gt.push(`reward must be an integer 1-${Lt.s}, in a set with a reward`), (0, Lt.kb)(tt) || Gt.push(`id must match ${Lt.k} and not be a prototype key`), pt.progress && (Object.hasOwn(ht, pt.progress.counter) || Gt.push(`pr … [truncated]
+     }
+     const bt = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function Ut(tt) {
+       return void 0 === tt || /(Z|[+-]\d\d:\d\d)$/.test(tt) && !Number.isNaN(Date.parse(tt))
+     }
+ 
+ ... (45 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L36-L37` → after: `L72-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L72-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/287.js#L72-L837) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/287.js#L36-L37)

```diff
-         await async function(PP, JP) {
-           if ("reason" in JP) {
+         if (Ot.length > 0) {
+           const pt = `Invalid achievement set "${tt.scope}":\n${Ot.join("\n")}`;
+           0, console.error(pt)
+         }
+         return {
+           scope: tt.scope,
+           games: tt.games,
+           earnIn: null !== (et = tt.earnIn) && void 0 !== et ? et : "publicLobbies",
+           seedVersion: null !== (kt = tt.seedVersion) && void 0 !== kt ? kt : null,
+           killsPerVictim: null !== (mt = tt.killsPerVictim) && void 0 !== mt ? mt : 3,
+           reward: ft,
+           launchedAt: tt.launchedAt,
+           counters: Tt,
+           achievements: it
+         }
+       }({
+ ... (750 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L39` → after: `L839-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L839-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/287.js#L839-L840) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/287.js#L39)

```diff
-             return "hasProgress" === JP.reason && (null === (RP = IP.c.heldConflict()) || void 0 === RP ? void 0 : RP.pageAccountId) !== PP.pageAccountId ? void zP("held", PP) : (await IP.c.settle(), void zP("hasProgress" === JP.reason ? "jg" : JP.reason, PP))
+             const Lt = null !== (pt = this.setsByGame.get(ht)) && void 0 !== pt ? pt : [];
+             Lt.push(tt), this.setsByGame.set(ht, Lt)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L41-L60` → after: `L842-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L842-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/287.js#L842-L875) · [Before (L41-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/287.js#L41-L60)

```diff
-           if (!yP(await gP.userContextManager.getCurrentUserContext(), PP)) return void zP("held", PP);
-           const {
-             backup: AP
-           } = PP;
-           zP("yielded", PP);
-           const {
-             gameAccountReleased: fP
-           } = JP, sP = await (0, jP.j)(AP, {
-             leftKeepsGameAccount: !fP,
-             gameAccountReleased: fP
-           });
-           if (sP !== AP.accountId) return void console.error(`The app's guest backup gave the device ${AP.accountId}, but it signed in as ${sP}`);
-           (0, lP.e)(await gP.userContextManager.getCurrentUserContext(), "welcomeBack")
-         }(RP, AP)
-       } catch (PP) {
-         console.error("Failed to settle the app's guest backup's conflict:", PP)
- ... (4 more removed lines; see GitHub link above)
+       }
+       getAchievementSet(tt) {
+         var pt;
+         return null !== (pt = this.setByScope.get(tt)) && void 0 !== pt ? pt : null
+       }
+       getAchievementSetsForGame(tt) {
+         var pt;
+         return null !== (pt = this.setsByGame.get(tt)) && void 0 !== pt ? pt : []
+       }
+       getModeKey(tt) {
+         var pt, ht;
+         return null !== (pt = null === (ht = this.getAchievementSetsForGame(tt)[0]) || void 0 === ht ? void 0 : ht.scope) && void 0 !== pt ? pt : tt
+       }
+       getDefinition(tt) {
+         const pt = (0, Lt.k)(tt),
+           ht = pt && this.getAchievementSet(pt.scope);
+ ... (18 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L62-L63` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/287.js#L877) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/287.js#L62-L63)

```diff
-         whamm: RP,
-         type: sP
+         set: pt
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L65-L80` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/287.js#L879-L880) · [Before (L65-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/287.js#L65-L80)

```diff
-       return RP === JP.pageAccountId && null !== sP && (sP === AP.d.ANONYMOUS || (0, fP.e)(sP)) && !(0, GP.i)(GP.e.get("gameState"))
-     }
- 
-     function zP(PP, JP) {
-       let {
-         unread: RP,
-         pageAccountId: AP,
-         backup: fP
-       } = JP;
-       (0, sP.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: PP,
-         unread: RP ? "1" : "0",
-         page: AP,
-         backup: fP.accountId
-       })
-     }
+       return pt
+     })).sort(((tt, pt) => Number(pt.games === Rt.y) - Number(tt.games === Rt.y) || (tt.scope < pt.scope ? -1 : tt.scope > pt.scope ? 1 : 0))))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L8)

```diff
-   43299: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       reportShaderPackCouldntRun: () => gP,
-       reportShaderPackFailedInGame: () => jP,
-       reportShaderPackSession: () => vP
+   40289: (tt, pt, ht) => {
+     ht.d(pt, {
+       showInterestPopup: () => Gt
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L10-L21` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L13) · [Before (L10-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/288.js#L10-L21)

```diff
-     var AP = RP(756),
-       fP = RP(886),
-       sP = RP(1830),
-       SP = RP(2216),
-       GP = RP(1843),
-       lP = RP(40175),
-       wP = RP(1070),
-       IP = RP(4989);
- 
-     function gP(PP) {
-       (0, SP.reportClientError)("matchmake_failed", PP, AP.p[AP.p.SHADER_PACK])
-     }
+     ht(6563);
+     var Lt = ht(64),
+       Rt = ht(1631),
+       At = ht(6569),
+       bt = ht(6115),
+       Ut = ht(1504);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L24-L29` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/288.js#L16-L30) · [Before (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/288.js#L24-L29)

```diff
-       gP("shaderPack:failedToCompile"), IP.shaderPackPage.loadActive().then((async PP => {
-         if (null !== PP && void 0 !== PP && PP.presetCopy) {
-           const {
-             turnOffFailedPreset: JP
-           } = await RP.e(163).then((() => RP(8749)));
-           await JP(PP.presetCopy)
+       const tt = {
+         saved: !1
+       };
+       return Rt.NotificationProvider.showCustomPopup({
+         body: pt => (0, Ut.jsx)(et, {
+           onSave: ht => {
+             tt.saved = !0, (0, bt.q)(ht), pt()
+           },
+           onSkip: pt
+         }),
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           tt.saved || (0, bt.u)("popup")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L82-L101` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/288.js#L36-L46) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/288.js#L82-L101)

```diff
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SP.j;
-       const RP = (0, sP.e)(JP, GP),
-         IP = function(PP) {
-           const JP = PP.getItem(lP);
-           return "string" !== typeof JP ? null : JP
-         }(JP),
-         gP = function() {
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SP.j).getItem(wP)
-         }(JP);
-       let jP;
-       return jP = null !== RP && null !== IP && (0, sP.f)(JP, GP) && function(PP, JP, RP) {
-           const fP = (0, AP.ec)(PP),
-             sP = (0, AP.ec)(JP),
-             SP = (0, AP.ac)(PP),
-             GP = (0, AP.ac)(JP);
-           return !(fP !== sP || !RP) || fP === sP && SP === GP
- ... (4 more removed lines; see GitHub link above)
+       let {
+         onSave: pt,
+         onSkip: ht
+       } = tt;
+       return (0, Lt.useEffect)((() => {
+         (0, bt.m)()
+       }), []), (0, Ut.jsx)(At.b, {
+         onSave: pt,
+         onSkip: ht,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L6)

```diff
-   45588: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       LobbyManageView: () => HJ
+   40308: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => kp,
+       e: () => Qp,
+       h: () => fp,
+       i: () => Tp,
+       k: () => Kp,
+       o: () => rp,
+       p: () => Yp,
+       s: () => Op,
+       u: () => qp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8-L167` → after: `L16-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L16-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L16-L71) · [Before (L8-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L167)

```diff
-     var AP = RP(71),
-       fP = RP(1826),
-       sP = RP(40884),
-       SP = RP(3894),
-       GP = RP(3898),
-       lP = RP(3867),
-       wP = RP(40293);
- 
-     function IP() {
-       const [PP, JP] = (0, AP.useState)(new Map);
-       return {
-         get: JP => PP.get(JP),
-         hold: (0, AP.useCallback)(((PP, RP, AP) => {
-           JP((JP => new Map(JP).set(PP, RP))), AP.then((() => {
-             JP((JP => {
-               const RP = new Map(JP);
- ... (144 more removed lines; see GitHub link above)
+     const Lt = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       Rt = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       At = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       bt = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       Ut = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       Gt = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       et = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       kt = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       mt = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       Tt = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       Ot = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       rt = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       ft = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       Kt = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       it = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
+       qt = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L169-L616` → after: `L73-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L73-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L73-L140) · [Before (L169-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L169-L616)

```diff
-         coOwner: "lobbyManage:roleCanCoOwner",
-         mod: "lobbyManage:roleCanMod",
-         coder: "lobbyManage:roleCanCoder",
-         builder: "lobbyManage:roleCanBuilder"
-       };
- 
-     function kP(PP) {
-       var JP, RP, sP;
-       let {
-         name: SP,
-         place: GP,
-         openedIn: lP,
-         isYou: wP,
-         manage: gP,
-         hiddenNames: jP,
-         zIndex: zP
- ... (432 more removed lines; see GitHub link above)
+         ambient: Lt,
+         cars: Rt,
+         crowd: At,
+         customGame_horror: bt,
+         dig: Ut,
+         fire: Gt,
+         fishing: et,
+         gameStart: kt,
+         gunMisc: mt,
+         gunPistol: Tt,
+         gunRifle: Ot,
+         gunSemiAutomatic: rt,
+         gunShotgun: ft,
+         gunSubmachineGun: Kt,
+         liquid: it,
+         mobBear: qt,
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L663-L748` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L143-L147) · [Before (L663-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L663-L748)

```diff
-       };
-       return (0, rP.jsxs)("div", {
-         className: "LobbyManageBox LobbyManageListing",
-         children: [(0, rP.jsx)(pP.e, {
-           label: AP("lobbyManage:inWorldsList")
-         }), (0, rP.jsxs)("div", {
-           className: "LobbyManageRuleRow",
-           children: [(0, rP.jsx)("div", {
-             className: "SliderText",
-             children: AP("lobbyManage:description")
-           }), (0, rP.jsx)(NP, {
-             value: RP.description,
-             ariaLabel: AP("lobbyManage:description"),
-             wide: !0,
-             onSave: PP => sP("description", PP)
-           })]
- ... (70 more removed lines; see GitHub link above)
+       }
+     const kp = new Map([...Up].map((tt => {
+       const pt = Object.keys(Gp).filter((pt => pt.startsWith(tt) && /^[A-Z]/.test(pt.slice(tt.length))));
+       return [tt, pt]
+     })));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L751-L765` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L150-L152) · [Before (L751-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L751-L765)

```diff
-       let {
-         manage: JP
-       } = PP;
-       const {
-         lobbyName: RP,
-         shownLobbyName: AP
-       } = (0, HP.l)("connectedGame");
-       return JP.state.you.canSetVisibility && null !== RP ? (0, rP.jsx)(RJ, {
-         manage: JP,
-         lobbyName: RP,
-         worldCode: null !== AP && void 0 !== AP ? AP : RP
-       }, RP) : (0, rP.jsx)(AJ, {
-         manage: JP,
-         lobbyName: null !== RP && void 0 !== RP ? RP : ""
-       })
+       const pt = ep.get(tt);
+       if (void 0 === pt) throw new Error(`Invalid sound name ${tt} (not in any sound group)`);
+       return pt
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L769` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L156) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L769)

```diff
-       return PP.map((PP => PP.toLowerCase())).sort().join(",")
+       return mp(tt).group
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L773-L911` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L160) · [Before (L773-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L773-L911)

```diff
-       var JP;
-       let {
-         manage: RP,
-         lobbyName: sP,
-         worldCode: SP
-       } = PP;
-       const {
-         t: GP
-       } = (0, vP.A)(), {
-         settings: lP,
-         loading: wP,
-         change: IP,
-         retry: gP,
-         refresh: jP
-       } = (0, KP.i)(sP), yP = (0, dP.l)(), {
-         state: xP
- ... (123 more removed lines; see GitHub link above)
+       return mp(tt).file
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L915-L982` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L164) · [Before (L915-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L915-L982)

```diff
-       var JP;
-       let {
-         manage: RP,
-         lobbyName: AP
-       } = PP;
-       const {
-         t: sP
-       } = (0, vP.A)(), {
-         state: SP
-       } = RP, GP = IP(), lP = null !== (JP = SP.whitelist) && void 0 !== JP ? JP : [];
-       return (0, rP.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, rP.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, rP.jsx)(pP.e, {
-             label: sP("worldSocial:whoCanJoin")
- ... (52 more removed lines; see GitHub link above)
+       return ep.has(tt)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1159-L1191` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L168) · [Before (L1159-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1159-L1191)

```diff
-       return wJ.map((RP => {
-         let {
-           group: AP,
-           title: fP
-         } = RP;
-         const sP = PP.filter((PP => PP.group === AP && void 0 === PP.parent)).map((RP => {
-           const AP = !0 === JP(RP) ? PP.filter((PP => PP.parent === RP.key)) : [];
-           return {
-             rule: RP,
-             children: AP
-           }
-         }));
-         return {
-           group: AP,
-           title: fP,
-           items: sP
- ... (17 more removed lines; see GitHub link above)
+       return Kp(tt).includes(pt)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1195-L1336` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L172-L173) · [Before (L1195-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1195-L1336)

```diff
-       let {
-         manage: JP,
-         rowsShown: RP
-       } = PP;
-       const {
-         t: sP
-       } = (0, vP.A)(), SP = (0, HP.l)("hiddenPlayerNames"), {
-         rules: GP
-       } = JP.state, lP = IP(), wP = PP => {
-         const JP = lP.get(PP.key);
-         return void 0 === JP ? PP.value : JP
-       }, gP = IJ(GP, wP), [jP] = (0, AP.useState)((() => gJ(gP).map((PP => PP.key)))), yP = RP === 1 / 0 ? null : new Set(jP.slice(0, RP)), zP = PP => null === yP || yP.has(PP.key), {
-         hold: xP
-       } = lP, LP = (0, AP.useCallback)(((PP, RP) => {
-         (0, fP.reportAnalyticsClick)({
-           id: "lobby_manage.set_rule",
- ... (126 more removed lines; see GitHub link above)
+       if (!(tt in Gp)) throw new Error(`Invalid sound group ${tt}`);
+       return Object.keys(Gp[tt].sounds)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1340-L1492` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L178-L179) · [Before (L1340-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1340-L1492)

```diff
-       var JP;
-       const {
-         t: RP
-       } = (0, vP.A)(), {
-         pages: sP,
-         landing: SP
-       } = PP, lP = (0, AP.useRef)(null), wP = (0, AP.useRef)(null), IP = (0, AP.useRef)(null), gP = (0, AP.useRef)(new Map), [yP, zP] = (0, AP.useState)(null), HP = (0, AP.useRef)(yP), ZP = (0, AP.useRef)(0), [nP, DP] = (0, AP.useState)(sP[0]), TP = null !== yP && void 0 !== yP ? … [truncated]
-         const JP = gJ(IJ(PP.manage.state.rules, (PP => PP.value)));
-         return Math.max(1, Math.ceil(JP.length / yJ))
-       })), iP = aP.flatMap((PP => "rules" === PP ? Array(YP).fill(PP) : [PP])), WP = function(PP, JP) {
-         const [RP, fP] = (0, AP.useState)(PP), sP = RP >= JP;
-         return sP && RP !== 1 / 0 && fP(1 / 0), (0, AP.useLayoutEffect)((() => {
-           if (sP) return;
-           let PP = !0;
-           return (0, LP.g)().then((() => {
-             PP && fP((PP => PP + 1))
- ... (137 more removed lines; see GitHub link above)
+       let pt = ip.get(tt);
+       return void 0 === pt && (pt = [...ep.keys()].filter((pt => pt.startsWith(tt))), ip.set(tt, pt)), pt
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1496-L1498` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L185-L193) · [Before (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1496-L1498)

```diff
-       return void 0 === (null === PP || void 0 === PP ? void 0 : PP.page) ? null : {
-         page: PP.page,
-         seq: PP.seq
+       const pt = qp(tt),
+         ht = pt[Math.floor(Math.random() * pt.length)];
+       if (pt.length > 1) {
+         const pt = function(tt, pt) {
+           const ht = `${pt}\n${tt}`;
+           let Lt = Ip.get(ht);
+           return void 0 === Lt && (Lt = qp(tt).filter((tt => ep.get(tt).group === pt)), Ip.set(ht, Lt)), Lt
+         }(tt, ep.get(ht).group);
+         pt.length > 1 ? op.set(ht, pt) : op.delete(ht)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1503-L1556` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L199) · [Before (L1503-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1503-L1556)

```diff
-       let {
-         leaderboard: JP
-       } = PP;
-       const RP = function() {
-           const PP = (0, lP.j)("lobbyManage"),
-             [JP, RP] = (0, AP.useReducer)((PP => PP + 1), 0),
-             [fP] = (0, AP.useState)((() => new wP.e(RP)));
-           return (0, AP.useEffect)((() => {
-             const PP = fP.nextDeadline();
-             if (null === PP) return;
-             const JP = setTimeout((() => {
-               fP.expire(Date.now()), RP()
-             }), Math.max(0, PP - Date.now()));
-             return () => {
-               clearTimeout(JP)
-             }
- ... (38 more removed lines; see GitHub link above)
+       return op.get(tt)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1559` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L202) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1559)

```diff
-   40293: (PP, JP, RP) => {
+   40312: (tt, pt, ht) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1562` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L205) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1562)

```diff
-       f: () => lP
+       g: () => At
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1564-L1693` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/289.js#L207-L208) · [Before (L1564-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/289.js#L1564-L1693)

```diff
-     var AP = RP(1826),
-       fP = RP(2437),
-       sP = RP(2404);
-     const SP = 1e4;
-     let GP = 0;
- 
-     function lP(PP) {
-       const JP = ++GP;
-       return new Promise((RP => {
-         const GP = JP => {
-             lP(), clearTimeout(wP), !1 === (null === JP || void 0 === JP ? void 0 : JP.ok) && (0, AP.reportAnalyticsClick)({
-               id: "lobby_manage.refused",
-               value: PP.type
-             }), RP(JP)
-           },
-           lP = fP.b.subscribe("lobbyManage", (PP => {
- ... (114 more removed lines; see GitHub link above)
+     const Lt = "__default",
+       Rt = ["end", "stop", "playerror"];
```
