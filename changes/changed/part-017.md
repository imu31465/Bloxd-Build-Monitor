# Changed — Bundle Modifications Report (Part 017 / 073)

- **Updated at**: `2026-12-22T01:01 JST`
- **Part**: `17 / 73` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 016](part-016.md) · [Part 018 →](part-018.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (104 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 103. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2449-L2478` → after: `L1117-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1117-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1117-L1120) · [Before (L2449-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2449-L2478)

```diff
-       return "ph_toolbar_internal" === kk.name
-     }
-     const Ow = kk => {
-       if (kj) {
-         try {
-           const Rk = kk + "=",
-             jk = kj.cookie.split(";").filter((kk => kk.length));
-           for (let kk = 0; jk.length > kk; kk++) {
-             let rk = jk[kk];
-             for (;
-               " " == rk.charAt(0);) rk = rk.substring(1, rk.length);
-             if (0 === rk.indexOf(Rk)) return decodeURIComponent(rk.substring(Rk.length, rk.length))
-           }
-         } catch (kk) {}
-         return null
-       }
- ... (14 more removed lines; see GitHub link above)
+       return 0 === EE.index(2) ? null : function(EE) {
+         return {
+           layers: fm(EE),
+           RX: gm(EE)
```

#### 104. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2480-L3784` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/338.js#L1122) · [Before (L2480-L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/338.js#L2480-L3784)

```diff
-         toString() {
-           let kk = "";
-           for (let Rk = 0; this.bytes.length > Rk; Rk++) kk = kk + (this.bytes[Rk] >>> 4).toString(16) + (15 & this.bytes[Rk]).toString(16), 3 !== Rk && 5 !== Rk && 7 !== Rk && 9 !== Rk || (kk += "-");
-           if (36 !== kk.length) throw new Error("Invalid UUIDv7 was generated");
-           return kk
-         }
-         clone() {
-           return new kk(this.bytes.slice(0))
-         }
-         equals(kk) {
-           return 0 === this.compareTo(kk)
-         }
-         compareTo(kk) {
-           for (let Rk = 0; 16 > Rk; Rk++) {
-             const jk = this.bytes[Rk] - kk.bytes[Rk];
-             if (0 !== jk) return Math.sign(jk)
- ... (1289 more removed lines; see GitHub link above)
+       }(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/339.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/339.js#L4-L6)

```diff
-   42899: (kk, Rk, jk) => {
-     jk.r(Rk), jk.d(Rk, {
-       playDocsSound: () => ck
+   43848: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE,
+       f: () => pE
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L19` → after: `L9-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L9-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/339.js#L9-L432) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/339.js#L8-L19)

```diff
-     var rk = jk(7872),
-       Yk = jk(13244),
-       Qk = jk(1543),
-       wk = jk(13239);
-     const Tk = new Map;
- 
-     function ck(kk, Rk, jk, ck, yk) {
-       let Uk, Ak = 0;
-       if (Rk) Uk = new rk.Howl({
-         src: [`${Qk.clientSideServerUrls.staticUrl}/sounds/music/${kk}.mp3`],
-         html5: !0,
-         volume: jk
+     var uE = XE(3007),
+       OE = XE(769);
+ 
+     function pE(EE, mE) {
+       return null !== EE.gameSource && (0, uE.o)(mE, EE.gameSource)
+     }
+ 
+     function lE(EE, mE) {
+       if (null === EE.gameSource || "" === EE.gameSource || null === mE) return !0;
+       const XE = (0, OE.k)(mE) ? (0, OE.u)(mE) : null;
+       return null !== XE && pE(EE, XE)
+     }
+   },
+   43791: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => UE
+ ... (408 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L21-L36` → after: `L434-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L434-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/339.js#L434-L543) · [Before (L21-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/339.js#L21-L36)

```diff
-       else {
-         const Rk = (0, Yk.u)(kk);
-         Ak = Rk.ms / 1e3, Uk = Tk.get(kk), Uk || (Uk = new rk.Howl({
-           src: [...Rk.src],
-           volume: 1
-         }), Tk.set(kk, Uk))
-       }
-       const Ck = Rk ? Uk.play() : Uk.play(wk.d);
-       (0, wk.f)(Uk, jk, Ck), ck > 0 && Uk.seek(ck, Ck);
-       const Ek = () => {
-         const kk = Uk.duration();
-         return Rk || kk > 0 ? kk : Ak
-       };
-       let Gk = !1;
-       const Lk = kk => {
-           Gk || (Gk = !0, Uk.off("play", Dk, Ck), Uk.off("end", bk, Ck), Uk.off("loaderror", Ik), Uk.off("playerror", Bk, Ck), Rk && Uk.unload(), yk.onEnd(kk))
+       return EE
+     }
+ 
+     function TE(EE, mE, XE) {
+       var uE, OE, pE;
+       const lE = new Uint8Array(16),
+         UE = new DataView(lE.buffer);
+       return UE.setUint8(0, EE.kind), UE.setUint8(1, EE.index), UE.setUint8(2, mE), UE.setUint32(4, EE.word, !0), UE.setUint32(8, null !== (uE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== uE ? uE : 0, !0), UE.setUint16(12, Math.min(null !== (OE = null === XE ||  … [truncated]
+     }
+     const yE = 1179937895,
+       bE = 1313821514,
+       HE = 5130562;
+ 
+     function hE(EE) {
+       var mE;
+       const XE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
+ ... (94 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L38-L74` → after: `L545-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L545-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/339.js#L545-L711) · [Before (L38-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/339.js#L38-L74)

```diff
-         Dk = () => {
-           yk.onPlay(Ek())
-         },
-         bk = () => {
-           Lk(!1)
-         },
-         Bk = (Rk, jk) => {
-           console.error(`Could not play docs sound ${kk}`, jk), Lk(!0)
-         },
-         Ik = (jk, rk) => {
-           Rk || Tk.get(kk) !== Uk || (Tk.delete(kk), Uk.unload()), Bk(jk, rk)
-         };
-       return Uk.on("play", Dk, Ck), Uk.once("end", bk, Ck), Uk.once("loaderror", Ik), Uk.once("playerror", Bk, Ck), {
-         pause: () => {
-           Uk.pause(Ck)
-         },
- ... (21 more removed lines; see GitHub link above)
+         lifeformAtlasUrl: XE => DE(mE(), (EE => EE.LIFEFORM_ATLAS_PATHS[XE]), (() => EE.lifeformAtlasUrl(XE))),
+         groupAtlasUrl: XE => DE(mE(), (EE => EE.GROUP_ATLAS_PATHS[XE]), (() => EE.groupAtlasUrl(XE))),
+         particleItemUrl: uE => qE(mE(), (async () => {
+           const EE = await XE.e(51).then((() => XE(54869))).catch((() => null));
+           return (null === EE || void 0 === EE ? void 0 : EE.particleItemSprite(uE)) || null
+         }), (() => EE.particleItemUrl(uE))),
+         blockImageUrl: XE => qE(mE(), (async () => {
+           var EE, mE;
+           return null !== (EE = null === (mE = await UE()) || void 0 === mE ? void 0 : mE.blockImageName(XE)) && void 0 !== EE ? EE : null
+         }), (() => EE.blockImageUrl(XE)))
+       }
+     }
+ 
+     function UE() {
+       return (0, OE.m)().catch((() => null))
+     }
+ ... (151 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L25` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L4-L9) · [Before (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L5-L25)

```diff
-   45451: kk => {
-     kk.exports = function(kk) {
-       return null != kk && null != kk.constructor && "function" === typeof kk.constructor.isBuffer && kk.constructor.isBuffer(kk)
-     }
-   },
-   45430: (kk, Rk, jk) => {
-     var rk = jk(45438),
-       Yk = jk(45445),
-       Qk = jk(45451);
-     jk.g.__TYPEDARRAY_POOL || (jk.g.__TYPEDARRAY_POOL = {
-       UINT8: Yk([32, 0]),
-       UINT16: Yk([32, 0]),
-       UINT32: Yk([32, 0]),
-       INT8: Yk([32, 0]),
-       INT16: Yk([32, 0]),
-       INT32: Yk([32, 0]),
- ... (5 more removed lines; see GitHub link above)
+   43801: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => AE,
+       e: () => eE,
+       g: () => ME,
+       k: () => cE
```

#### 2. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L27-L82` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L11-L19) · [Before (L27-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L27-L82)

```diff
-     var wk = "undefined" !== typeof Uint8ClampedArray,
-       Tk = jk.g.__TYPEDARRAY_POOL;
-     Tk.UINT8C || (Tk.UINT8C = Yk([32, 0])), Tk.BUFFER || (Tk.BUFFER = Yk([32, 0]));
-     var ck = Tk.DATA,
-       yk = Tk.BUFFER;
- 
-     function Uk(kk) {
-       if (kk) {
-         var Rk = kk.length || kk.byteLength,
-           jk = rk.log2(Rk);
-         ck[jk].push(kk)
-       }
-     }
- 
-     function Ak(kk) {
-       kk = rk.nextPow2(kk);
- ... (40 more removed lines; see GitHub link above)
+     const uE = 4,
+       OE = 1e4;
+     let pE = 0,
+       lE = 0,
+       UE = 0,
+       DE = 0,
+       qE = 0,
+       CE = !1;
+     const IE = [];
```

#### 3. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L85-L223` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L22) · [Before (L85-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L85-L223)

```diff
-       return new DataView(Ak(kk), 0, kk)
-     }
-     Rk.free = function(kk) {
-       if (Qk(kk)) yk[rk.log2(kk.length)].push(kk);
-       else {
-         if ("[object ArrayBuffer]" !== Object.prototype.toString.call(kk) && (kk = kk.buffer), !kk) return;
-         var Rk = kk.length || kk.byteLength,
-           jk = 0 | rk.log2(Rk);
-         ck[jk].push(kk)
-       }
-     }, Rk.freeUint8 = Rk.freeUint16 = Rk.freeUint32 = Rk.freeInt8 = Rk.freeInt16 = Rk.freeInt32 = Rk.freeFloat32 = Rk.freeFloat = Rk.freeFloat64 = Rk.freeDouble = Rk.freeUint8Clamped = Rk.freeDataView = function(kk) {
-       Uk(kk.buffer)
-     }, Rk.freeArrayBuffer = Uk, Rk.freeBuffer = function(kk) {
-       yk[rk.log2(kk.length)].push(kk)
-     }, Rk.malloc = function(kk, Rk) {
-       if (void 0 === Rk || "arraybuffer" === Rk) return Ak(kk);
- ... (123 more removed lines; see GitHub link above)
+       IE.push(EE), LE()
```

#### 4. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L226-L241` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L25-L37) · [Before (L226-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L226-L241)

```diff
-     function yk(kk, Rk, jk, rk) {
-       var Tk = kk.length,
-         yk = Rk.length;
-       if (!(Tk <= 0 || yk <= 0)) {
-         var Uk = kk[0].length >>> 1;
-         if (!(Uk <= 0)) {
-           var Ak, Ck = Yk.mallocDouble(2 * Uk * Tk),
-             Ek = Yk.mallocInt32(Tk);
-           if ((Tk = ck(kk, Uk, Ck, Ek)) > 0) {
-             if (1 === Uk && rk) Qk.init(Tk), Ak = Qk.sweepComplete(Uk, jk, 0, Tk, Ck, Ek, 0, Tk, Ck, Ek);
-             else {
-               var Gk = Yk.mallocDouble(2 * Uk * yk),
-                 Lk = Yk.mallocInt32(yk);
-               (yk = ck(Rk, Uk, Gk, Lk)) > 0 && (Qk.init(Tk + yk), Ak = 1 === Uk ? Qk.sweepBipartite(Uk, jk, 0, Tk, Ck, Ek, 0, yk, Gk, Lk) : wk(Uk, jk, rk, Tk, Ck, Ek, yk, Gk, Lk), Yk.free(Gk), Yk.free(Lk))
-             }
-             Yk.free(Ck), Yk.free(Ek)
+     function LE() {
+       if (!CE) {
+         CE = !0;
+         try {
+           for (; qE < uE && IE.length > 0;) {
+             const EE = IE.shift();
+             qE++;
+             let mE = !1;
+             const XE = () => {
+                 mE || (mE = !0, clearTimeout(uE), qE--, LE())
+               },
+               uE = setTimeout(XE, OE);
+             EE(XE)
```

#### 5. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L243` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L39-L40) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L243)

```diff
-           return Ak
+         } finally {
+           CE = !1
```

#### 6. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L249-L393` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L46-L47) · [Before (L249-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L249-L393)

```diff
-       rk.push([kk, Rk])
-     }
-   },
-   45473: (kk, Rk) => {
-     var jk = "d",
-       rk = "ax",
-       Yk = "fp",
-       Qk = "es",
-       wk = "rs",
-       Tk = "re",
-       ck = "rb",
-       yk = "bs",
-       Uk = "be",
-       Ak = "bb",
-       Ck = [jk, rk, "vv", wk, Tk, ck, "ri", yk, Uk, Ak, "bi"];
- 
- ... (129 more removed lines; see GitHub link above)
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       pE += XE, lE += XE * EE, UE += XE * mE
```

#### 7. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L396-L412` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L50-L51) · [Before (L396-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L396-L412)

```diff
-     function Kk(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk) {
-       var Ak = 2 * kk,
-         Ck = ck * Ak,
-         Ek = yk[Ck + Rk];
-       kk: for (var Gk = Yk, Lk = Yk * Ak; Gk < Qk; ++Gk, Lk += Ak) {
-         var Dk = wk[Lk + Rk],
-           bk = wk[Lk + Rk + kk];
-         if (!(Ek < Dk || bk < Ek) && (!rk || Ek !== Dk)) {
-           for (var Bk, Ik = Tk[Gk], dk = Rk + 1; dk < kk; ++dk) {
-             Dk = wk[Lk + dk], bk = wk[Lk + dk + kk];
-             var lk = yk[Ck + dk],
-               Sk = yk[Ck + dk + kk];
-             if (bk < lk || Sk < Dk) continue kk
-           }
-           if (void 0 !== (Bk = rk ? jk(Uk, Ik) : jk(Ik, Uk))) return Bk
-         }
- ... (1 more removed lines; see GitHub link above)
+     function eE() {
+       DE++
```

#### 8. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L415-L434` → after: `L54-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L54-L59) · [Before (L415-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L415-L434)

```diff
-     function ak(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk) {
-       var Uk = 2 * kk,
-         Ak = Tk * Uk,
-         Ck = ck[Ak + Rk];
-       kk: for (var Ek = rk, Gk = rk * Uk; Ek < Yk; ++Ek, Gk += Uk) {
-         var Lk = wk[Ek];
-         if (Lk !== yk) {
-           var Dk = Qk[Gk + Rk],
-             bk = Qk[Gk + Rk + kk];
-           if (!(Ck < Dk || bk < Ck)) {
-             for (var Bk = Rk + 1; Bk < kk; ++Bk) {
-               Dk = Qk[Gk + Bk], bk = Qk[Gk + Bk + kk];
-               var Ik = ck[Ak + Bk],
-                 dk = ck[Ak + Bk + kk];
-               if (bk < Ik || dk < Dk) continue kk
-             }
- ... (4 more removed lines; see GitHub link above)
+     function AE() {
+       return {
+         keptImages: pE,
+         keptImageKiB: Math.round(lE / 1024),
+         keptDecodedKiB: Math.round(UE / 1024),
+         imageRedecodes: DE
```

#### 9. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L438-L482` → after: `L63-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L63-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L63-L80) · [Before (L438-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L438-L482)

```diff
-   45477: (kk, Rk, jk) => {
-     kk.exports = function(kk, Rk, jk, wk, Tk, ck) {
-       if (wk <= jk + 1) return jk;
-       var yk = jk,
-         Uk = wk,
-         Ak = wk + jk >>> 1,
-         Ck = 2 * kk,
-         Ek = Ak,
-         Gk = Tk[Ck * Ak + Rk];
-       for (; yk < Uk;) {
-         if (Uk - yk < Yk) {
-           Qk(kk, Rk, yk, Uk, Tk, ck), Gk = Tk[Ck * Ak + Rk];
-           break
-         }
-         var Lk = Uk - yk,
-           Dk = Math.random() * Lk + yk | 0,
- ... (29 more removed lines; see GitHub link above)
+   43713: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => bE,
+       f: () => cE,
+       h: () => JE,
+       k: () => yE,
+       o: () => TE,
+       s: () => HE
+     });
+     var uE = XE(917),
+       OE = XE(25),
+       pE = XE(33),
+       lE = XE(5862),
+       UE = XE(1661),
+       DE = XE(38731),
+       qE = XE(1001),
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L484-L489` → after: `L82-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L82-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L82-L89) · [Before (L484-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L484-L489)

```diff
-     function Qk(kk, Rk, jk, rk, Yk, Qk) {
-       for (var wk = 2 * kk, Tk = wk * (jk + 1) + Rk, ck = jk + 1; ck < rk; ++ck, Tk += wk)
-         for (var yk = Yk[Tk], Uk = ck, Ak = wk * (ck - 1); Uk > jk && Yk[Ak + Rk] > yk; --Uk, Ak -= wk) {
-           for (var Ck = Ak, Ek = Ak + wk, Gk = 0; Gk < wk; ++Gk, ++Ck, ++Ek) {
-             var Lk = Yk[Ck];
-             Yk[Ck] = Yk[Ek], Yk[Ek] = Lk
+     function cE() {
+       var EE;
+       const mE = (0, lE.E)(),
+         XE = function(EE, mE) {
+           return {
+             sampleCount: EE.antiAliasing ? 4 : 1,
+             n: (0, lE.v)(EE.pixelScale, mE),
+             pixelated: (0, lE.r)(EE.pixelSmoothing)
```

#### 11. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L491-L540` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L91-L92) · [Before (L491-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L491-L540)

```diff
-           var Dk = Qk[Uk];
-           Qk[Uk] = Qk[Uk - 1], Qk[Uk - 1] = Dk
-         }
-     }
-   },
-   45479: kk => {
-     kk.exports = function(kk, jk) {
-       var rk = "abcdef".split("").concat(jk),
-         Yk = [];
-       kk.indexOf("lo") >= 0 && Yk.push("lo=e[k+n]");
-       kk.indexOf("hi") >= 0 && Yk.push("hi=e[k+o]");
-       return rk.push(Rk.replace("_", Yk.join()).replace("$", kk)), Function.apply(void 0, rk)
-     };
-     var Rk = "for(var j=2*a,k=j*c,l=k,m=c,n=b,o=a+b,p=c;d>p;++p,k+=j){var _;if($)if(m===p)m+=1,l+=j;else{for(var s=0;j>s;++s){var t=e[k+s];e[k+s]=e[l],e[l++]=t}var u=f[p];f[p]=f[m],f[m++]=u}}return m"
-   },
-   45462: kk => {
- ... (34 more removed lines; see GitHub link above)
+         }(OE.e.get("clientEscMenuOptions"), mE);
+       return XE.sampleCount > 1 && (0, DE.c)() && (XE.sampleCount = 1), XE.n = null !== (EE = (0, DE.s)()) && void 0 !== EE ? EE : XE.n, uE.g.includes((0, CE.getSoftwareRenderer)()) && (XE.sampleCount = 1, XE.n = Math.max(XE.n, (0, lE.v)(IE.p.pixelScale, mE))), XE
```

#### 12. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L543-L556` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L99-L100) · [Before (L543-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L543-L556)

```diff
-     function wk(kk, Rk, jk, rk, Yk) {
-       Rk *= 2, Yk[kk *= 2] = Yk[Rk], Yk[Rk] = jk, Yk[kk + 1] = Yk[Rk + 1], Yk[Rk + 1] = rk
-     }
- 
-     function Tk(kk, Rk, jk) {
-       Rk *= 2;
-       var rk = jk[kk *= 2],
-         Yk = jk[Rk];
-       return !(rk < Yk) && (rk !== Yk || jk[kk + 1] > jk[Rk + 1])
-     }
- 
-     function ck(kk, Rk, jk, rk) {
-       var Yk = rk[kk *= 2];
-       return Yk < Rk || Yk === Rk && rk[kk + 1] < jk
+     function PE() {
+       for (const EE of eE) EE()
```

#### 13. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L559-L770` → after: `L103-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L103-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L103-L106) · [Before (L559-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L559-L770)

```diff
-     function yk(kk, Uk, Ak) {
-       var Ck = (Uk - kk + 1) / 6 | 0,
-         Ek = kk + Ck,
-         Gk = Uk - Ck,
-         Lk = kk + Uk >> 1,
-         Dk = Lk - Ck,
-         bk = Lk + Ck,
-         Bk = Ek,
-         Ik = Dk,
-         dk = Lk,
-         lk = bk,
-         Sk = Gk,
-         qk = kk + 1,
-         nk = Uk - 1,
-         Kk = 0;
-       Tk(Bk, Ik, Ak) && (Kk = Bk, Bk = Ik, Ik = Kk), Tk(lk, Sk, Ak) && (Kk = lk, lk = Sk, Sk = Kk), Tk(Bk, dk, Ak) && (Kk = Bk, Bk = dk, dk = Kk), Tk(Ik, dk, Ak) && (Kk = Ik, Ik = dk, dk = Kk), Tk(Bk, lk, Ak) && (Kk = Bk, Bk = lk, lk = Kk), Tk(dk, lk, Ak) && (Kk = dk, dk = lk, lk … [truncated]
- ... (196 more removed lines; see GitHub link above)
+     function oE() {
+       if (null === LE) {
+         const EE = document.createElement("div");
+         EE.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", EE.setAttribute("aria-hidden", "true"), document.body.append(EE), ME = EE, LE = new lE.e(EE, PE)
```

#### 14. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1038-L1092` → after: `L112-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L112-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L112-L114) · [Before (L1038-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1038-L1092)

```diff
-       return !!kk.constructor && "function" === typeof kk.constructor.isBuffer && kk.constructor.isBuffer(kk)
-     }
-     kk.exports = function(kk) {
-       return null != kk && (Rk(kk) || function(kk) {
-         return "function" === typeof kk.readFloatLE && "function" === typeof kk.slice && Rk(kk.slice(0, 0))
-       }(kk) || !!kk._isBuffer)
-     }
-   },
-   45536: (kk, Rk, jk) => {
-     kk = jk.nmd(kk);
-     var rk = "__lodash_hash_undefined__",
-       Yk = 9007199254740991,
-       Qk = "[object Arguments]",
-       wk = "[object Boolean]",
-       Tk = "[object Date]",
-       ck = "[object Function]",
- ... (39 more removed lines; see GitHub link above)
+       const mE = (0, lE.m)(),
+         [XE, uE] = oE().size(mE);
+       return (0, lE.j)(XE, uE, mE, EE.n)
```

#### 15. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1095-L1099` → after: `L117-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L117-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L117-L123) · [Before (L1095-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1095-L1099)

```diff
-     function uk(kk, Rk, jk, rk) {
-       var Yk = -1,
-         Qk = kk ? kk.length : 0;
-       for (rk && Qk && (jk = kk[++Yk]); ++Yk < Qk;) jk = Rk(jk, kk[Yk], Yk, kk);
-       return jk
+     function TE(EE) {
+       var mE, XE, uE, OE;
+       const pE = (0, lE.m)(),
+         [DE, qE] = oE().size(pE);
+       if (DE <= 0 || qE <= 0) return null;
+       const CE = (0, lE.j)(DE, qE, pE, cE().n);
+       return (0, lE.h)(EE, CE), EE.style.left = `${null!==(mE=null===(XE=AE)||void 0===XE?void 0:XE.rect.left)&&void 0!==mE?mE:0}px`, EE.style.top = `${null!==(uE=null===(OE=AE)||void 0===OE?void 0:OE.rect.top)&&void 0!==uE?uE:0}px`, (0, UE.mb)(EE.style, AE), CE
```

#### 16. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1103-L1107` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L127) · [Before (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1103-L1107)

```diff
-       var Rk = !1;
-       if (null != kk && "function" != typeof kk.toString) try {
-         Rk = !!(kk + "")
-       } catch (jk) {}
-       return Rk
+       AE = EE, oE(), (0, UE.hb)(ME.style, EE, ""), PE()
```

#### 17. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1110-L1115` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L130-L131) · [Before (L1110-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1110-L1115)

```diff
-     function mk(kk) {
-       var Rk = -1,
-         jk = Array(kk.size);
-       return kk.forEach((function(kk, rk) {
-         jk[++Rk] = [rk, kk]
-       })), jk
+     function bE(EE, mE) {
+       EE.style.imageRendering = (0, lE.H)(mE.pixelated)
```

#### 18. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1119-L1120` → after: `L135-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L135-L141) · [Before (L1119-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1119-L1120)

```diff
-       return function(jk) {
-         return kk(Rk(jk))
+       const XE = (0, pE.q)("appManagerUpdated|clientEscMenuOptions", (() => {
+           bE(EE, cE()), mE()
+         })),
+         uE = (0, DE.B)(mE),
+         OE = (0, qE.u)(mE);
+       return oE(), eE.add(mE), () => {
+         XE(), uE(), OE(), eE.delete(mE)
```

#### 19. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1123-L1129` → after: `L144-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L144-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L144-L169) · [Before (L1123-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1123-L1129)

```diff
- 
-     function gk(kk) {
-       var Rk = -1,
-         jk = Array(kk.size);
-       return kk.forEach((function(kk) {
-         jk[++Rk] = kk
-       })), jk
+   },
+   43797: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => IE,
+       g: () => hE,
+       i: () => cE,
+       k: () => RE,
+       l: () => eE,
+       n: () => sE,
+       q: () => iE,
+       r: () => fE,
+       s: () => KE,
+       w: () => SE
+     });
+     var uE = XE(3375),
+       OE = XE(5828),
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1131-L1172` → after: `L171-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L171-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L171-L183) · [Before (L1131-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1131-L1172)

```diff
-     var ek = Array.prototype,
-       Wk = Function.prototype,
-       Ok = Object.prototype,
-       Mk = Nk["__core-js_shared__"],
-       kR = function() {
-         var kk = /[^.]+$/.exec(Mk && Mk.keys && Mk.keys.IE_PROTO || "");
-         return kk ? "Symbol(src)_1." + kk : ""
-       }(),
-       RR = Wk.toString,
-       jR = Ok.hasOwnProperty,
-       rR = Ok.toString,
-       YR = RegExp("^" + RR.call(jR).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"),
-       QR = ik ? Nk.GA : void 0,
-       wR = Nk.Symbol,
-       TR = Nk.Uint8Array,
-       cR = hk(Object.getPrototypeOf, Object),
- ... (26 more removed lines; see GitHub link above)
+     async function cE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uE.F,
+         XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return AE(await LE(EE, mE), "string" === typeof EE ? EE : null, XE)
+     }
+     async function LE(EE, mE) {
+       if ("string" !== typeof EE) return EE;
+       try {
+         return await mE(EE)
+       } catch (XE) {
+         throw new IE("fetch", EE, {
+           cause: XE
+         })
```

#### 21. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1175-L1181` → after: `L186-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L186-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L186-L208) · [Before (L1175-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1175-L1181)

```diff
- 
-     function FR(kk) {
-       var Rk = -1,
-         jk = kk ? kk.length : 0;
-       for (this.clear(); ++Rk < jk;) {
-         var rk = kk[Rk];
-         this.set(rk[0], rk[1])
+     let ME = null;
+ 
+     function eE(EE) {
+       ME = EE
+     }
+     async function AE(EE, mE, XE) {
+       const uE = ME,
+         OE = null === uE ? 0 : performance.now();
+       let pE, lE = 0;
+       try {
+         const mE = new Blob([EE.slice()], {
+             type: "image/png"
+           }),
+           OE = createImageBitmap(mE, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+ ... (7 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1186-L1190` → after: `L234-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L234-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L234-L238) · [Before (L1186-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1186-L1190)

```diff
-       var Rk = -1,
-         jk = kk ? kk.length : 0;
-       for (this.clear(); ++Rk < jk;) {
-         var rk = kk[Rk];
-         this.set(rk[0], rk[1])
+       var mE;
+       if (PE = EE, null !== EE) {
+         null === (mE = EE.L_) || void 0 === mE || mE.call(EE, QE);
+         for (const [mE, XE] of oE) jE(EE, mE, XE);
+         oE.clear()
```

#### 23. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1194-L1195` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L242-L243) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1194-L1195)

```diff
-     function ZR(kk) {
-       this.__data__ = new FR(kk)
+     function jE(EE, mE, XE) {
+       TE.has(mE) && void 0 !== EE.o_ ? EE.o_(mE, XE) : EE.M_(mE, XE)
```

#### 24. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1199-L1212` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L247) · [Before (L1199-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1199-L1212)

```diff
-       var jk = gR(kk) || function(kk) {
-           return function(kk) {
-             return function(kk) {
-               return !!kk && "object" == typeof kk
-             }(kk) && eR(kk)
-           }(kk) && jR.call(kk, "callee") && (!UR.call(kk, "callee") || rR.call(kk) == Qk)
-         }(kk) ? function(kk, Rk) {
-           for (var jk = -1, rk = Array(kk); ++jk < kk;) rk[jk] = Rk(jk);
-           return rk
-         }(kk.length, String) : [],
-         rk = jk.length,
-         Yk = !!rk;
-       for (var wk in kk) !Rk && !jR.call(kk, wk) || Yk && ("length" == wk || uR(wk, rk)) || jk.push(wk);
-       return jk
+       PE ? jE(PE, EE, mE) : oE.set(EE, mE)
```

#### 25. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1215-L1223` → after: `L250-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L250-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L250-L262) · [Before (L1215-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1215-L1223)

```diff
-     function tR(kk, Rk, jk) {
-       var rk = kk[Rk];
-       jR.call(kk, Rk) && hR(rk, jk) && (void 0 !== jk || Rk in kk) || (kk[Rk] = jk)
-     }
- 
-     function XR(kk, Rk) {
-       for (var jk = kk.length; jk--;)
-         if (hR(kk[jk][0], Rk)) return jk;
-       return -1
+     function QE(EE) {
+       const mE = TE.get(EE);
+       void 0 === mE || mE.decoding || (mE.decoding = !0, (0, lE.k)((XE => {
+         TE.get(EE) === mE ? function(EE, mE, XE) {
+           AE(mE.bytes, mE.url, mE.orientation).then((uE => {
+             mE.decoding = !1, XE(), TE.get(EE) === mE ? (mE.failures = 0, (0, lE.e)(), zE(EE, uE)) : uE.close()
+           }), (uE => {
+             mE.decoding = !1, XE(), mE.failures++, 1 === mE.failures && console.warn(`shellImages: decoding image ${EE} again failed; trying again until it decodes`, uE), setTimeout((() => {
+               QE(EE)
+             }), Math.min(qE * 2 ** (mE.failures - 1), CE))
+           }))
+         }(EE, mE, XE) : XE()
+       })))
```

#### 26. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1226` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L265) · [Before (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1226)

```diff
-     function xR(kk, Rk, jk, rk, Yk, Ek, Bk) {
+     function SE() {
```

#### 27. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1228-L1331` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L267) · [Before (L1228-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1228-L1331)

```diff
-       if (rk && (Zk = Ek ? rk(kk, Yk, Ek, Bk) : rk(kk)), void 0 !== Zk) return Zk;
-       if (!MR(kk)) return kk;
-       var tk = gR(kk);
-       if (tk) {
-         if (Zk = function(kk) {
-             var Rk = kk.length,
-               jk = kk.constructor(Rk);
-             Rk && "string" == typeof kk[0] && jR.call(kk, "index") && (jk.index = kk.index, jk.input = kk.input);
-             return jk
-           }(kk), !Rk) return function(kk, Rk) {
-           var jk = -1,
-             rk = kk.length;
-           Rk || (Rk = Array(rk));
-           for (; ++jk < rk;) Rk[jk] = kk[jk];
-           return Rk
-         }(kk, Zk)
- ... (88 more removed lines; see GitHub link above)
+       return "function" === typeof(null === (EE = PE) || void 0 === EE ? void 0 : EE.SmE)
```

#### 28. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1334-L1336` → after: `L270-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L270-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L270-L274) · [Before (L1334-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1334-L1336)

```diff
-     function JR(kk) {
-       return !(!MR(kk) || (Rk = kk, kR && kR in Rk)) && (OR(kk) || Pk(kk) ? YR : Zk).test(mR(kk));
-       var Rk
+     function iE(EE, mE, XE) {
+       const uE = PE;
+       if (void 0 === (null === uE || void 0 === uE ? void 0 : uE.SmE)) return null;
+       const OE = JE++;
+       return uE.SmE(OE, mE, XE, EE), OE
```

#### 29. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1340-L1341` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L278-L279) · [Before (L1340-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1340-L1341)

```diff
-       var Rk = new kk.constructor(kk.byteLength);
-       return new TR(Rk).set(new TR(kk)), Rk
+       const mE = JE++;
+       return zE(mE, EE), mE
```

#### 30. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1343-L1349` → after: `L281-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L281-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L281-L342) · [Before (L1343-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1343-L1349)

```diff
- 
-     function vR(kk, Rk, jk, rk) {
-       jk || (jk = {});
-       for (var Yk = -1, Qk = Rk.length; ++Yk < Qk;) {
-         var wk = Rk[Yk],
-           Tk = rk ? rk(jk[wk], kk[wk], wk, jk, kk) : void 0;
-         tR(jk, wk, void 0 === Tk ? kk[wk] : Tk)
+     async function RE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : uE.F,
+         OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (pE && "string" === typeof mE && function() {
+           if (null === HE) {
+             if ("undefined" === typeof window) return !1;
+             let EE = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === EE) try {
+               EE = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             HE = "off" !== EE
+           }
+           return HE
+         }()) {
+         const uE = function(EE, mE, XE, uE) {
+ ... (46 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1355-L1444` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L347-L348) · [Before (L1355-L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1355-L1444)

```diff
-       var jk = kk.__data__;
-       return function(kk) {
-         var Rk = typeof kk;
-         return "string" == Rk || "number" == Rk || "symbol" == Rk || "boolean" == Rk ? "__proto__" !== kk : null === kk
-       }(Rk) ? jk["string" == typeof Rk ? "string" : "hash"] : jk.map
-     }
- 
-     function iR(kk, Rk) {
-       var jk = function(kk, Rk) {
-         return null == kk ? void 0 : kk[Rk]
-       }(kk, Rk);
-       return JR(jk) ? jk : void 0
-     }
-     zR.prototype.clear = function() {
-       this.__data__ = dR ? dR(null) : {}
-     }, zR.prototype.delete = function(kk) {
- ... (74 more removed lines; see GitHub link above)
+       const XE = bE.get(mE);
+       void 0 !== XE && (!XE.holders.delete(EE) || XE.holders.size > 0) || gE(mE)
```

#### 32. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1448-L1456` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L352-L353) · [Before (L1448-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1448-L1456)

```diff
-       if (null != kk) {
-         try {
-           return RR.call(kk)
-         } catch (Rk) {}
-         try {
-           return kk + ""
-         } catch (Rk) {}
-       }
-       return ""
+       const mE = bE.get(EE);
+       void 0 !== mE && mE.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${EE} is shared: releaseHeldImage releases it once its last holder does`) : gE(EE)
```

#### 33. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L1482-L1484` → after: `L357-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L357-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/340.js#L357-L366) · [Before (L1482-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/340.js#L1482-L1484)

```diff
-       return null != kk && function(kk) {
-         return "number" == typeof kk && kk > -1 && kk % 1 == 0 && kk <= Yk
-       }(kk.length) && !OR(kk)
+       var mE;
+       const XE = bE.get(EE);
+       void 0 !== XE && (bE.delete(EE), yE.get(XE.key) === XE && yE.delete(XE.key)),
+         function(EE) {
+           const mE = TE.get(EE);
+           void 0 !== mE && (TE.delete(EE), (0, lE.g)(mE.bytes.byteLength, mE.decodedBytes, -1))
+         }(EE);
+       const uE = oE.get(EE);
+       if (uE) return uE.close(), void oE.delete(EE);
+       null === (mE = PE) || void 0 === mE || mE.J_(EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/341.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/341.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450)

#### 1. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L4)

```diff
-   43466: (kk, Rk, jk) => {
+   43756: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L11-L214` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L9) · [Before (L11-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L11-L214)

```diff
-     var rk = jk(43261),
-       Yk = jk(43185),
-       Qk = jk(43395),
-       wk = jk(43298);
-     class Tk {
-       get L_() {
-         return this._isDisposed
-       }
-       constructor(kk, Rk, jk) {
-         let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Qk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           ck = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           yk = arguments.length > 7 ? arguments[7] : void 0,
-           Uk = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, wk.b)(), kk && kk.e_ ? this._engine = kk.e_().YB() : this._engine = kk, this._updatable = jk, this._instanced = Tk, this._divisor = yk || 1, this._label = Uk, Rk instanceof rk.b ? (this._data = null, this._buffer = Rk) … [truncated]
- ... (188 more removed lines; see GitHub link above)
+     let uE = Number.NEGATIVE_INFINITY;
```

#### 3. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L216-L219` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L11-L12) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L216-L219)

```diff
-     function Ck(kk, Rk, jk, rk, Yk, wk, Tk, ck) {
-       (0, Qk.c)(kk, Rk, jk, rk, Yk, wk, Tk, ((kk, Rk) => {
-         for (let jk = 0; jk < rk; jk++) ck(kk[jk], Rk + jk)
-       }))
+     function OE() {
+       uE = performance.now()
```

#### 4. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L222-L223` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L15-L16) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L222-L223)

```diff
-     function Ek(kk, Rk, jk, rk, Yk, wk, Tk, ck) {
-       return (0, Qk.h)(kk, Rk, jk, rk, Yk, wk, Tk, ck)
+     function pE(EE, mE) {
+       return mE - uE <= EE
```

#### 5. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L225-L229` → after: `L18-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L18-L32) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L225-L229)

```diff
-     ck._Counter = 0, ck.BYTE = 5120, ck.UNSIGNED_BYTE = 5121, ck.SHORT = 5122, ck.UNSIGNED_SHORT = 5123, ck.INT = 5124, ck.UNSIGNED_INT = 5125, ck.FLOAT = 5126, ck.HALF_FLOAT = 5131, ck.PositionKind = "position", ck.NormalKind = "normal", ck.TangentKind = "tangent", ck.UVKind = " … [truncated]
-     let Gk = !1;
- 
-     function Lk() {
-       Gk || (Gk = !0, ck.DeduceStride = yk, ck.GetDataType = Uk, ck.GetTypeByteLength = Ak, ck.ForEach = Ck, ck.GetFloatData = Ek)
+   },
+   43720: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => uE
+     });
+     const uE = {
+       stop: () => uE,
+       fade: () => uE,
+       rate: () => uE,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => uE,
+       setPannerAttr: () => uE,
+       setPosition: () => uE,
+       setMuffle: () => uE
```

#### 6. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L232` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L35) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L232)

```diff
-   43395: (kk, Rk, jk) => {
+   43759: (EE, mE, XE) => {
```

#### 7. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L236-L239` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L38-L39) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L236-L239)

```diff
-       e: () => Ck,
-       h: () => yk,
-       l: () => Tk,
-       p: () => Uk
+       d: () => qE,
+       f: () => DE
```

#### 8. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L241-L273` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L41-L45) · [Before (L241-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L241-L273)

```diff
-     var rk = jk(43185),
-       Yk = jk(43400);
- 
-     function Qk(kk, Rk, jk, rk) {
-       switch (Rk) {
-         case 5120: {
-           let Rk = kk.getInt8(jk);
-           return rk && (Rk = Math.max(Rk / 127, -1)), Rk
-         }
-         case 5121: {
-           let Rk = kk.getUint8(jk);
-           return rk && (Rk /= 255), Rk
-         }
-         case 5122: {
-           let Rk = kk.getInt16(jk, !0);
-           return rk && (Rk = Math.max(Rk / 32767, -1)), Rk
- ... (17 more removed lines; see GitHub link above)
+     var uE = XE(7849),
+       OE = XE(4218),
+       pE = XE(7710);
+     let lE = !1,
+       UE = !1;
```

#### 9. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L275-L302` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L47-L52) · [Before (L275-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L275-L302)

```diff
-     function wk(kk, Rk, jk, rk, Qk) {
-       switch (Rk) {
-         case 5120:
-           rk && (Qk = Math.round(127 * Qk)), kk.setInt8(jk, Qk);
-           break;
-         case 5121:
-           rk && (Qk = Math.round(255 * Qk)), kk.setUint8(jk, Qk);
-           break;
-         case 5122:
-           rk && (Qk = Math.round(32767 * Qk)), kk.setInt16(jk, Qk, !0);
-           break;
-         case 5123:
-           rk && (Qk = Math.round(65535 * Qk)), kk.setUint16(jk, Qk, !0);
-           break;
-         case 5131:
-           kk.setUint16(jk, (0, Yk.k)(Qk), !0);
- ... (12 more removed lines; see GitHub link above)
+     function DE(EE) {
+       lE = !0;
+       try {
+         EE()
+       } finally {
+         lE = !1
```

#### 10. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L306` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L56-L57) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L306)

```diff
-     function Tk(kk) {
+     function qE(EE, mE) {
+       if (lE) return !1;
```

#### 11. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L308-L318` → after: `L59-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L59-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L59-L68) · [Before (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L308-L318)

```diff
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
+         case uE.Z.MouseDown:
+         case uE.Z.MouseUp:
+         case uE.Z.TouchStart:
+         case uE.Z.TouchEnd:
+         case uE.Z.TouchCancel:
+         case uE.Z.TouchButton:
+           return !0;
+         case uE.Z.KeyDown:
+         case uE.Z.KeyUp:
+           return 0 === (mE & OE.g.Repeat) && !(0, pE.f)(document.activeElement);
```

#### 12. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L320-L420` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L70) · [Before (L320-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L320-L420)

```diff
-           throw new Error(`Invalid type '${kk}'`)
-       }
-     }
- 
-     function ck(kk, Rk, jk, rk, Yk, ck, yk, Uk) {
-       const Ak = new Array(rk),
-         Ck = new Array(rk);
-       if (kk instanceof Array) {
-         let Yk = Rk / 4;
-         const Qk = jk / 4;
-         for (let Rk = 0; Rk < ck; Rk += rk) {
-           for (let Rk = 0; Rk < rk; Rk++) Ak[Rk] = Ck[Rk] = kk[Yk + Rk];
-           Uk(Ck, Rk);
-           for (let Rk = 0; Rk < rk; Rk++) Ak[Rk] !== Ck[Rk] && (kk[Yk + Rk] = Ck[Rk]);
-           Yk += Qk
-         }
- ... (85 more removed lines; see GitHub link above)
+           return !1
```

#### 13. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L447-L450` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L75-L77) · [Before (L447-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L447-L450)

```diff
-       const Rk = kk.buffer;
-       if (Rk instanceof ArrayBuffer) return kk;
-       const jk = new ArrayBuffer(kk.byteLength);
-       return new Uint8Array(jk).set(new Uint8Array(Rk, kk.byteOffset, kk.byteLength)), jk
+       UE || (UE = !0, queueMicrotask((() => {
+         UE = !1, EE()
+       })))
```

#### 14. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L453` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L80) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L453)

```diff
-   43261: (kk, Rk, jk) => {
+   43861: (EE, mE, XE) => {
```

#### 15. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L457-L1075` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L84) · [Before (L457-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L457-L1075)

```diff
-     class rk {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.capacity = 0, this.is32Bits = !1, this.uniqueId = rk._Counter++
-       }
-     }
-     rk._Counter = 0
-   },
-   43552: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       e: () => Lk
-     });
-     var rk = jk(43345),
-       Yk = jk(43352),
- ... (603 more removed lines; see GitHub link above)
+     const uE = 2e3
```

#### 16. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1077` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L86) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L1077)

```diff
-   43578: (kk, Rk, jk) => {
+   43864: (EE, mE, XE) => {
```

#### 17. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1080-L1808` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L90) · [Before (L1080-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L1080-L1808)

```diff
-       e: () => Tk
-     });
-     var rk = jk(43185),
-       Yk = jk(43369),
-       Qk = jk(43552),
-       wk = {};
-     class Tk {
-       constructor(kk) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = kk, this.checkInputs = () => {}
-       }
-       add(kk) {
-         const Rk = kk.getSimpleName();
-         this.attached[Rk] ? rk.b.Warn("camera input of type " + Rk + " already exists on camera") : (this.attached[Rk] = kk, kk.camera = this.camera, kk.checkInputs && (this.checkInputs = this._addCheckInputs(kk.checkInputs.bind(kk))), this.attachedToElement && kk.attachControl(t … [truncated]
-       }
-       remove(kk) {
-         for (const Rk in this.attached) {
- ... (713 more removed lines; see GitHub link above)
+       g: () => OE
```

#### 18. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1810-L1870` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L92-L95) · [Before (L1810-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L1810-L1870)

```diff
-     var rk = jk(43323),
-       Yk = jk(43312),
-       Qk = jk(43625);
-     class wk {
-       constructor(kk, Rk, jk) {
-         this.center = Yk.q.Zero(), this.centerWorld = Yk.q.Zero(), this.minimum = Yk.q.Zero(), this.maximum = Yk.q.Zero(), this.reConstruct(kk, Rk, jk)
-       }
-       reConstruct(kk, Rk, jk) {
-         this.minimum.U_(kk), this.maximum.U_(Rk);
-         const rk = Yk.q.Distance(kk, Rk);
-         Rk.addToRef(kk, this.center).scaleInPlace(.5), this.radius = .5 * rk, this._update(jk || Yk.e.IdentityReadOnly)
-       }
-       scale(kk) {
-         const Rk = wk._TmpVector3,
-           jk = this.maximum.subtractToRef(this.minimum, Rk[0]),
-           rk = jk.length();
- ... (45 more removed lines; see GitHub link above)
+     let uE = null;
+ 
+     function OE(EE) {
+       uE = EE
```

#### 19. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1872-L1954` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L97-L99) · [Before (L1872-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L1872-L1954)

```diff
-     wk._TmpVector3 = (0, rk.e)(3, Yk.q.Zero);
-     const Tk = {
-         min: 0,
-         max: 0
-       },
-       ck = {
-         min: 0,
-         max: 0
-       },
-       yk = (kk, Rk, jk) => {
-         const rk = Yk.q.Dot(Rk.centerWorld, kk),
-           Qk = Math.abs(Yk.q.Dot(Rk.directions[0], kk)) * Rk.extendSize.x + Math.abs(Yk.q.Dot(Rk.directions[1], kk)) * Rk.extendSize.y + Math.abs(Yk.q.Dot(Rk.directions[2], kk)) * Rk.extendSize.z;
-         jk.min = rk - Qk, jk.max = rk + Qk
-       },
-       Uk = (kk, Rk, jk) => (yk(kk, Rk, Tk), yk(kk, jk, ck), !(Tk.min > ck.max || ck.min > Tk.max));
-     class Ak {
- ... (67 more removed lines; see GitHub link above)
+ 
+     function pE(EE) {
+       uE === EE && (uE = null)
```

#### 20. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1966-L1986` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L103-L104) · [Before (L1966-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L1966-L1986)

```diff
-       Yk || (Yk = !0, rk.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, rk.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, rk.e.prototype.createRenderPassId = function(kk) {
-         const Rk = ++rk.e._RenderPassIdCounter;
-         return this._renderPassNames[Rk] = kk ?? "NONAME", Rk
-       }, rk.e.prototype.releaseRenderPassId = function(kk) {
-         this._renderPassNames[kk] = void 0;
-         for (let Rk = 0; Rk < this.scenes.length; ++Rk) {
-           const jk = this.scenes[Rk];
-           for (let Rk = 0; Rk < jk.meshes.length; ++Rk) {
-             const rk = jk.meshes[Rk];
-             if (rk._releaseRenderPassId(kk), rk.JF)
-               for (let Rk = 0; Rk < rk.JF.length; ++Rk) {
-                 rk.JF[Rk]._removeDrawWrapper(kk)
- ... (5 more removed lines; see GitHub link above)
+       var EE;
+       null === (EE = uE) || void 0 === EE || EE()
```

#### 21. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1989` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L107-L111) · [Before (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L1989)

```diff
-   43291: (kk, Rk, jk) => {
+   43723: (EE, mE, XE) => {
+     function uE(EE, mE) {
+       if (!Object.prototype.hasOwnProperty.call(EE, mE)) throw new TypeError("attempted to use private field on non-instance");
+       return EE
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L1992-L2010` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L114) · [Before (L1992-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L1992-L2010)

```diff
-     });
-     var rk = jk(43176);
-     let Yk = !1;
- 
-     function Qk() {
-       Yk || (Yk = !0, rk.ThinEngine.prototype.setAlphaMode = function(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[jk] === kk) {
-           if (!Rk) {
-             const Rk = 0 === kk;
-             this.depthCullingState.depthMask !== Rk && (this.depthCullingState.depthMask = Rk)
-           }
-           return
-         }
-         const rk = 0 === kk;
- ... (3 more removed lines; see GitHub link above)
+     })
```

#### 23. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2012` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L116) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L2012)

```diff
-   43298: (kk, Rk, jk) => {
+   43730: (EE, mE, XE) => {
```

#### 24. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2014` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L118) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L2014)

```diff
-       b: () => Qk
+       c: () => OE
```

#### 25. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2016-L2676` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L120) · [Before (L2016-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L2016-L2676)

```diff
-     var rk = jk(43176);
-     let Yk = !1;
- 
-     function Qk() {
-       Yk || (Yk = !0, rk.ThinEngine.prototype.updateDynamicIndexBuffer = function(kk, Rk) {
-         let jk;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(kk), jk = kk.is32Bits ? Rk instanceof Uint32Array ? Rk : new Uint32Array(Rk) : Rk instanceof Uint16Array ? Rk : new Uint16Array(Rk), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, jk, … [truncated]
-       }, rk.ThinEngine.prototype.updateDynamicVertexBuffer = function(kk, Rk, jk, rk) {
-         this.bindArrayBuffer(kk), void 0 === jk && (jk = 0);
-         const Yk = Rk.byteLength || Rk.length;
-         void 0 === rk || rk >= Yk && 0 === jk ? Rk instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, jk, new Float32Array(Rk)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, jk, Rk) : Rk instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, jk, new Floa … [truncated]
-       })
-     }
-   },
-   43301: (kk, Rk, jk) => {
-     var rk = jk(43162),
- ... (645 more removed lines; see GitHub link above)
+     var uE = 0;
```

#### 26. `bundles/bloxd.io/chunks/js/341.js` (Changed code · before: `L2679-L30408` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-f10a2f4ac01118a83fbf065ad53a12c5985814f0ef8d9f37a0d803152605b450) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/341.js#L123) · [Before (L2679-L30408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/341.js#L2679-L30408)

```diff
-       const Rk = /defined\((.+)\)/.exec(kk);
-       if (Rk && Rk.length) return new ck(Rk[1].trim(), "!" === kk[0]);
-       const jk = ["==", "!=", ">=", "<=", "<", ">"];
-       let rk = "",
-         Yk = 0;
-       for (rk of jk)
-         if (Yk = kk.indexOf(rk), Yk > -1) break;
-       if (-1 === Yk) return new ck(kk);
-       const Qk = kk.substring(0, Yk).trim(),
-         wk = kk.substring(Yk + rk.length).trim();
-       return new Ak(Qk, rk, wk)
-     }
- 
-     function ak(kk, Rk) {
-       const jk = new wk,
-         rk = kk.substring(0, Rk);
- ... (27714 more removed lines; see GitHub link above)
+       return "__private_" + uE++ + "_" + EE
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/342.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/342.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2)

#### 1. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L4)

```diff
-   43547: (kk, Rk, jk) => {
+   43876: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L6)

```diff
-       b: () => ak
+       e: () => cE,
+       h: () => DE,
+       l: () => CE
```

#### 3. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L8-L753` → after: `L10-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L10-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L10-L46) · [Before (L8-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L8-L753)

```diff
-     var rk = jk(43345),
-       Yk = jk(43352),
-       Qk = jk(43312),
-       wk = jk(43549),
-       Tk = jk(43578),
-       ck = jk(43519),
-       yk = jk(43420);
-     let Uk = (() => {
-       var kk;
-       let Rk, jk, wk, Tk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk = [],
-         Bk = [],
-         Ik = [],
-         dk = [],
-         lk = [],
-         Sk = [],
-         qk = [],
- ... (730 more removed lines; see GitHub link above)
+     var uE = XE(2633),
+       OE = XE(1652),
+       pE = XE(43546),
+       lE = XE(43553),
+       UE = XE(43571);
+     const DE = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(EE) {
+         const mE = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const uE of EE.hE) {
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L755-L798` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L48) · [Before (L755-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L755-L798)

```diff
-       }, (() => {
-         const Qk = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Rk = [(0, Yk.L)()], jk = [(0, Yk.L)()], (0, rk.i)(null, null, Rk, {
-           kind: "field",
-           name: "touchAngularSensibility",
-           static: !1,
-           private: !1,
-           access: {
-             has: kk => "touchAngularSensibility" in kk,
-             get: kk => kk.touchAngularSensibility,
-             set: (kk, Rk) => {
-               kk.touchAngularSensibility = Rk
-             }
-           },
-           metadata: Qk
-         }, wk, Tk), (0, rk.i)(null, null, jk, {
- ... (28 more removed lines; see GitHub link above)
+         return mE
```

#### 5. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L800-L802` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L50-L51) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L800-L802)

```diff
-       addMouse() {
-         let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new Ek(kk), this.add(this._mouseInput)), this
+       has(EE) {
+         return this.members.has(EE)
```

#### 6. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L804-L805` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L53-L54) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       ids() {
+         return [...this.members.keys()]
```

#### 7. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L807-L808` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L56-L58) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new bk, this.add(this._mouseWheelInput)), this
+       getName(EE) {
+         var mE, XE;
+         return null !== (mE = null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.name) && void 0 !== mE ? mE : void 0
```

#### 8. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L810-L811` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L60-L62) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       getSettings(EE) {
+         var mE;
+         return null === (mE = this.members.get(EE)) || void 0 === mE ? void 0 : mE.settings
```

#### 9. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L813-L814` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L64-L66) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new Bk), this
+       getSetting(EE, mE) {
+         var XE;
+         return null === (XE = this.members.get(EE)) || void 0 === XE ? void 0 : XE.settings[mE]
```

#### 10. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L817` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L69) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L817)

```diff
-         super.clear(), this._mouseInput = null
+         this.members.clear()
```

#### 11. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1057-L1475` → after: `L72-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L72-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L72-L75) · [Before (L1057-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L1057-L1475)

```diff
-     class bk extends Ck.d {
-       constructor(kk, Rk, jk) {
-         let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-         super(kk, Rk, !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4]), this._textures = {}, this._internalTextures = {}, this._textureArrays = {}, this._externalTextures = {}, this._floats = {}, this._ints = {}, this._uints = {}, this._floatsArrays = {}, this. … [truncated]
-           needAlphaBlending: !1,
-           needAlphaTesting: !1,
-           attributes: ["position", "normal", "uv"],
-           uniforms: ["worldViewProjection"],
-           uniformBuffers: [],
-           samplers: [],
-           externalTextures: [],
-           samplerObjects: [],
-           storageBuffers: [],
-           defines: [],
-           useClipPlane: !1,
-           ...rk
- ... (403 more removed lines; see GitHub link above)
+     let qE = {};
+ 
+     function CE(EE) {
+       return qE[EE]
```

#### 12. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1477-L1495` → after: `L77-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L77-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L77-L127) · [Before (L1477-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L1477-L1495)

```diff
-     bk.SnippetUrl = "https://snippet.babylonjs.com";
-     var Bk, Ik, dk = jk(43216);
-     class lk extends Qk.b {
-       _isShaderMaterial(kk) {
-         return !!kk && "ShaderMaterial" === kk.getClassName()
-       }
-       constructor(kk) {
-         let Rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           Qk = arguments.length > 5 ? arguments[5] : void 0,
-           wk = arguments.length > 6 ? arguments[6] : void 0,
-           Tk = arguments.length > 7 ? arguments[7] : void 0;
-         super(kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, Rk, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = Qk, this.useVertexAlpha = wk, this.color = new  … [truncated]
-         const ck = {
-           attributes: [Yk.i.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
- ... (3 more removed lines; see GitHub link above)
+     const IE = new OE.c;
+ 
+     function cE(EE) {
+       return IE.add(EE)
+     }
+ 
+     function LE(EE) {
+       IE.callEach(EE, "a roster listener")
+     }(0, UE.o)(pE.db, (EE => {
+       const mE = (0, lE.f)(pE.db, EE);
+       if (void 0 === mE) return;
+       const XE = mE.hE.some((EE => {
+           let {
+             jE: mE,
+             zE: XE
+           } = EE;
+ ... (35 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1497-L1565` → after: `L129-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L129-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L129-L132) · [Before (L1497-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L1497-L1565)

```diff
-         if (this.useVertexAlpha ? ck.defines.push("#define VERTEXALPHA") : ck.needAlphaBlending = !1, this.useVertexColor ? (ck.defines.push("#define VERTEXCOLOR"), ck.attributes.push(Yk.i.ColorKind)) : (ck.uniforms.push("color"), this._color4 = new rk.e), Tk) this.material = Tk;
-         else {
-           this.e_().YB().isWebGPU && !lk.ForceGLSL && (this._shaderLanguage = 1), ck.shaderLanguage = this._shaderLanguage, ck.extraInitializationsAsync = async () => {
-             1 === this._shaderLanguage ? await Promise.all([jk.e(404).then((() => jk(56263))), jk.e(407).then((() => jk(56267)))]) : await Promise.all([jk.e(394).then((() => jk(56269))), jk.e(397).then((() => jk(56275)))])
-           };
-           const kk = new bk("colorShader", this.e_(), "color", ck, !1);
-           kk.doNotSerialize = !0, this._ownsMaterial = !0, this._setInternalMaterial(kk)
-         }
-       }
-       getClassName() {
-         return "LinesMesh"
-       }
-       get material() {
-         return this._internalAbstractMeshDataInfo._material
-       }
-       set material(kk) {
- ... (53 more removed lines; see GitHub link above)
+         LE({
+           kind: "cosmetics",
+           updates: mE
+         })
```

#### 14. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1567-L1569` → after: `L134-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L134-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L134-L190) · [Before (L1567-L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L1567-L1569)

```diff
-       static Parse(kk, Rk) {
-         const jk = new lk(kk.name, Rk);
-         return jk.color = rk.d.FromArray(kk.color), jk.alpha = kk.alpha, jk
+     })), (0, UE.g)((() => {
+       DE.clear(), qE = {}, uE.b.clear(), LE({
+         kind: "reset",
+         resume: !1
+       })
+     })), (0, UE.k)((() => {
+       DE.clear(), LE({
+         kind: "reset",
+         resume: !0
+       })
+     }))
+   },
+   54806: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       packetTapSource: () => cE
+     });
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/342.js` (Changed code · before: `L1572-L1578` → after: `L193-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9edd671b9fe3e82f112e7aa7887933c7e8f6c59ce8b78bf94b656e175cedb9e2) · [After (L193-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/342.js#L193-L273) · [Before (L1572-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/342.js#L1572-L1578)

```diff
-     lk.ForceGLSL = !1;
-     class Sk extends wk.b {
-       constructor(kk, Rk) {
-         super(kk, Rk), this.intersectionThreshold = Rk.intersectionThreshold
-       }
-       getClassName() {
-         return "InstancedLinesMesh"
+     const IE = [
+       [0, 0, 0],
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 1, 0],
+       [0, -1, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+ 
+     function cE(EE) {
+       const mE = () => {
+           const EE = (0, UE.f)();
+           return null !== EE && void 0 !== EE && EE.isCoreRunning ? EE : null
+         },
+         XE = [0, 0, 0];
+ ... (65 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/343.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/343.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2)

#### 1. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/343.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/343.js#L4)

```diff
-   43780: (kk, Rk, jk) => {
+   43925: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/343.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/343.js#L6)

```diff
-       default: () => vj
+       iconPackKib: () => cE,
+       loadIconPack: () => DE,
+       packedBlockTexture: () => CE,
+       packedItemSprite: () => IE
```

#### 3. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L8-L345` → after: `L11-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/343.js#L11-L34) · [Before (L8-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/343.js#L8-L345)

```diff
-     var rk = jk(76),
-       Yk = jk(1383),
-       Qk = jk.n(Yk);
-     const wk = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Tk = 3e3;
- 
-     function ck(kk) {
-       return kk.down && kk.inPlay && !kk.bound
-     }
- 
-     function yk(kk, Rk) {
-       let jk = 0,
-         rk = kk.length;
-       for (; jk < rk;) {
-         const Yk = jk + rk >> 1;
-         kk[Yk].atMs <= Rk ? jk = Yk + 1 : rk = Yk
- ... (322 more removed lines; see GitHub link above)
+     let uE = null,
+       OE = null,
+       pE = null;
+     const lE = new Map,
+       UE = new Set;
+ 
+     function DE() {
+       const EE = "static/media/iconpack.d2e34e1b24e7103e.bin";
+       return pE ??= (async () => {
+         const mE = await fetch(`${XE.p}${EE}`, {
+           priority: "low"
+         });
+         if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
+         const pE = await mE.blob(),
+           lE = new DataView(await pE.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           UE = JSON.parse(await pE.slice(4, 4 + lE).text());
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L347-L1077` → after: `L36-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/343.js#L36-L43) · [Before (L347-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/343.js#L347-L1077)

```diff
-           children: [Bk(vk.positionMs), null !== fk && ` \xb7 ${Uk.fps(fk)}`, void 0 !== Vk && ` \xb7 ${dk(Vk,Uk)}`, ik && ` \xb7 ${Uk.videoGap}`, void 0 !== sk && ` \xb7 ${Uk.unboundKeys((uk=sk.keys,uk.map((kk=>{let[Rk,jk]=kk;return jk>1?`${Ek(Rk)} \xd7${jk}`:Ek(Rk)})).join(", " … [truncated]
-         })]
-       });
-       var uk
-     }
-     var qk = jk(7303),
-       nk = jk(1528),
-       Kk = jk(7029),
-       ak = jk(1982),
-       pk = jk(1970),
-       zk = jk(1867),
-       Fk = jk(9582),
-       Hk = jk(8077),
-       Zk = jk(8074);
-     const tk = [.5, 1, 2, 4, 8, 16];
-     var Xk = jk(43785);
- ... (715 more removed lines; see GitHub link above)
+           CE = qE(UE.blocks),
+           IE = qE(UE.items);
+         if (DE !== pE.size) throw new Error(`its header lists ${DE} bytes of its ${pE.size}`);
+         return uE = pE, OE = {
+           blocks: CE,
+           items: IE
+         }, !0
+       })().catch((EE => (pE = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", EE), !1))), pE
```

#### 5. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1081-L1510` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/343.js#L47-L55) · [Before (L1081-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/343.js#L1081-L1510)

```diff
-       if ("string" === typeof Rk) {
-         const rk = kk.toLowerCase();
-         if (BR.has(rk)) return null;
-         if (DR.has(rk)) return function(kk, Rk) {
-           return kk.split(",").every((kk => {
-             const jk = kk.trim().split(/\s+/)[0];
-             return void 0 === jk || "" === jk || aR(jk, Rk)
-           }))
-         }(Rk, jk) ? Rk : null;
-         if (bR.has(rk)) {
-           return Rk.split(";").every((kk => aR(kk, jk))) ? oR("", Rk, jk) : null
-         }
-         return LR.has(rk) ? aR(Rk, jk) ? Rk : null : "_csstext" === rk ? ZR(Rk, jk) : dR.test(Rk) ? HR(Rk, jk) : Rk
-       }
-       if (Array.isArray(Rk)) return Rk.map((kk => oR("", kk, jk)));
-       if (null !== Rk && "object" === typeof Rk) {
- ... (414 more removed lines; see GitHub link above)
+       if (null === XE) return null;
+       const pE = `${EE}/${mE}`;
+       if (null === uE || null === OE) return UE.add(pE), XE;
+       const DE = lE.get(pE);
+       if (void 0 !== DE) return DE;
+       const qE = OE[EE].get(mE);
+       if (void 0 === qE || UE.has(pE)) return XE;
+       const CE = URL.createObjectURL(uE.slice(qE.start, qE.end, "image/png"));
+       return lE.set(pE, CE), CE
```

#### 6. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1514-L1525` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/343.js#L59) · [Before (L1514-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/343.js#L1514-L1525)

```diff
-       let jk = 0,
-         rk = kk.length - 1;
-       for (; jk <= rk;) {
-         const Yk = jk + rk >> 1,
-           Qk = kk[Yk];
-         if (Rk < Qk.startMs) rk = Yk - 1;
-         else {
-           if (!(Rk >= Qk.endMs)) return Qk;
-           jk = Yk + 1
-         }
-       }
-       return null
+       return qE("blocks", EE, mE)
```

#### 7. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L1529-L1913` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/343.js#L63) · [Before (L1529-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/343.js#L1529-L1913)

```diff
-       return (Rk - kk.startMs) / 1e3
-     }
- 
-     function yj(kk) {
-       return Math.max(.4, .1 * kk)
-     }
- 
-     function Uj(kk) {
-       return Math.max(.0625, Math.min(16, kk))
-     }
-     class Aj {
-       constructor(kk, Rk, jk, rk, Yk, Qk, wk) {
-         this.still = Rk, this.clock = jk, this.frameDurationS = rk, this.wallNowMs = Yk, this.onLoadFailed = wk, this.element = void 0, this.slots = new Map, this.shown = null, this.seekLatencyS = .15, this.lastSeekWallMs = -1 / 0, this.lastPresented = null, this.stats = {
-           frames: 0,
-           sumAbsDriftMs: 0,
-           maxAbsDriftMs: 0,
- ... (369 more removed lines; see GitHub link above)
+       return qE("items", EE, mE)
```

#### 8. `bundles/bloxd.io/chunks/js/343.js` (Changed code · before: `L2609-L2710` → after: `L66-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-b82f3220aa393b3de3fe74fb1ec4c1b036578a6f94298b66a738e00b137607f2) · [After (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/343.js#L66-L67) · [Before (L2609-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/343.js#L2609-L2710)

```diff
-       function Xk(kk) {
-         let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         bk !== Bk && (Zk.current = bk), Uk((jk => {
-           (0, Kk.j)(jk, oj, bk), (0, Kk.j)(jk, tj, (0, Fk.j)(kk)), Rk && (0, Kk.j)(jk, Xj, null)
-         }))
-       }
-       if ((0, rk.useEffect)((() => {
-           null !== Ek && Ek !== Zk.current && Ik(Ek)
-         }), [Ek]), (0, rk.useEffect)((() => {
-           qk.current && null !== Sk.current && (qk.current = !1, Sk.current.scrollIntoView({
-             block: "nearest",
-             behavior: "smooth"
-           }))
-         }), [Bk, ck.status]), "loading" === ck.status) return (0, Dk.jsx)("div", {
-         className: "StudioReplaysTab StudioReplaysMessage",
-         children: (0, Dk.jsx)(ak.c, {})
- ... (86 more removed lines; see GitHub link above)
+     function cE() {
+       return null === uE ? 0 : Math.round(uE.size / 1024)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/344.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/344.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5)

#### 1. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L5)

```diff
-   43785: (kk, Rk, jk) => {
+   44070: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L7-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L6) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L7-L10)

```diff
-       e: () => Fw,
-       f: () => Hw,
-       j: () => Zw,
-       k: () => yc
+       b: () => Nm
```

#### 3. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L12-L70` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L8-L26) · [Before (L12-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L12-L70)

```diff
-     var rk, Yk = Object.defineProperty,
-       Qk = (kk, Rk, jk) => ((kk, Rk, jk) => Rk in kk ? Yk(kk, Rk, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: jk
-       }) : kk[Rk] = jk)(kk, "symbol" !== typeof Rk ? Rk + "" : Rk, jk),
-       wk = Object.defineProperty,
-       Tk = (kk, Rk, jk) => ((kk, Rk, jk) => Rk in kk ? wk(kk, Rk, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: jk
-       }) : kk[Rk] = jk)(kk, "symbol" !== typeof Rk ? Rk + "" : Rk, jk),
-       ck = (kk => (kk[kk.Document = 0] = "Document", kk[kk.DocumentType = 1] = "DocumentType", kk[kk.Element = 2] = "Element", kk[kk.Text = 3] = "Text", kk[kk.CDATA = 4] = "CDATA", kk[kk.Comment = 5] = "Comment", kk))(ck || {});
-     const yk = {
- ... (43 more removed lines; see GitHub link above)
+     var uE = XE(86),
+       OE = XE(105),
+       pE = XE(1392),
+       lE = XE.n(pE),
+       UE = XE(4444),
+       DE = XE(41570),
+       qE = XE(1530),
+       CE = XE(38594),
+       IE = XE(7071),
+       cE = XE(44073),
+       LE = XE(44026),
+       ME = XE(1991),
+       eE = XE(1865),
+       AE = XE(1897),
+       PE = XE(44075),
+       oE = XE(44011),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L72-L86` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L28-L29) · [Before (L72-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L72-L86)

```diff
-     function Lk(kk, Rk, jk) {
-       var rk, Yk;
-       const Qk = null == (rk = Gk[kk]) ? void 0 : rk[jk];
-       if (Qk) return Qk.call(Rk);
-       const wk = Ek(kk),
-         Tk = null == (Yk = Object.getOwnPropertyDescriptor(wk, jk)) ? void 0 : Yk.get;
-       return Tk ? ((Gk[kk] || (Gk[kk] = {}))[jk] = Tk, Tk.call(Rk)) : Rk[jk]
-     }
-     const Dk = {};
- 
-     function bk(kk, Rk, jk) {
-       const rk = `${kk}.${String(jk)}`;
-       if (Dk[rk]) return Dk[rk].bind(Rk);
-       const Yk = Ek(kk)[jk];
-       return "function" !== typeof Yk ? Rk[jk] : (Dk[rk] = Yk, Yk.bind(Rk))
+     function bE(EE, mE) {
+       return null !== mE && EE.achName.toLowerCase() === mE.toLowerCase()
```

#### 5. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L88-L160` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L31-L36) · [Before (L88-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L88-L160)

```diff
-     let Bk = Date.now;
-     /[1-9][0-9]{12}/.test(Date.now().toString()) || (Bk = () => (new Date).getTime());
-     const Ik = {
-       ownerDocument: function(kk) {
-         return Lk("Node", kk, "ownerDocument")
-       },
-       childNodes: function(kk) {
-         return Lk("Node", kk, "childNodes")
-       },
-       parentNode: function(kk) {
-         return Lk("Node", kk, "parentNode")
-       },
-       parentElement: function(kk) {
-         return Lk("Node", kk, "parentElement")
-       },
-       textContent: function(kk) {
- ... (57 more removed lines; see GitHub link above)
+     var HE = XE(5513),
+       hE = XE(4920),
+       jE = XE(1441),
+       zE = XE(2219),
+       QE = XE(44082),
+       SE = XE(1412);
```

#### 6. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L163` → after: `L39-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L39-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L39-L113) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L163)

```diff
-       return kk.nodeType === kk.ELEMENT_NODE
+       let {
+         friends: mE,
+         achievementKey: XE,
+         companion: OE
+       } = EE;
+       const {
+         t: pE,
+         selectedLanguage: UE
+       } = (0, qE.F)(), {
+         userContext: DE
+       } = (0, jE.d)(), [CE, IE] = (0, uE.useState)(null), [cE, LE] = (0, uE.useState)(null), ME = (0, uE.useRef)(!0);
+       (0, uE.useEffect)((() => (ME.current = !0, () => {
+         ME.current = !1
+       })), []);
+       const eE = function(EE, mE, XE) {
+         const uE = (0, TE.e)(EE.achHeld, mE);
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L166-L168` → after: `L116-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L116-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L116-L121) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L166-L168)

```diff
-     function lk(kk) {
-       const Rk = kk && "host" in kk && "mode" in kk && Ik.host(kk) || null;
-       return Boolean(Rk && "shadowRoot" in Rk && Ik.shadowRoot(Rk) === kk)
+     function sE(EE, mE, XE, uE) {
+       return uE ? XE ? EE("achievements:otherFriendsHaveOne") : EE("achievements:otherFriendsHaveMany", {
+         count: mE
+       }) : XE ? EE("achievements:friendsHaveOne") : EE("achievements:friendsHaveMany", {
+         count: mE
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L172` → after: `L125-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L125-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L125-L146) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L172)

```diff
-       return "[object ShadowRoot]" === Object.prototype.toString.call(kk)
+       let {
+         friend: mE
+       } = EE;
+       const XE = (0, uE.useRef)(null);
+       return (0, uE.useEffect)((() => () => {
+         hE.d.release(XE)
+       }), []), (0, SE.jsx)("button", {
+         ref: XE,
+         type: "button",
+         className: "AchievementFriendName",
+         [hE.h]: !0,
+         onClick: () => {
+           const EE = (0, HE.c)(mE.achName);
+           hE.d.toggle(XE, {
+             playerSocialPreview: null !== EE && void 0 !== EE ? EE : BE(mE),
+             isFriend: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L176-L204` → after: `L150-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L150-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L150-L158) · [Before (L176-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L176-L204)

```diff
-       try {
-         const jk = kk.rules || kk.cssRules;
-         if (!jk) return null;
-         let rk = kk.href;
-         !rk && kk.ownerNode && (rk = kk.ownerNode.baseURI);
-         const Yk = Array.from(jk, (kk => nk(kk, rk))).join("");
-         return (Rk = Yk).includes(" background-clip: text;") && !Rk.includes(" -webkit-background-clip: text;") && (Rk = Rk.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Rk
-       } catch (jk) {
-         return null
-       }
-       var Rk
-     }
- 
-     function nk(kk, Rk) {
-       if (function(kk) {
-           return "styleSheet" in kk
- ... (13 more removed lines; see GitHub link above)
+       return {
+         isError: !1,
+         name: EE.achName,
+         urlId: EE.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: JE.e,
+         location: {
+           status: "offline"
```

#### 10. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L217-L221` → after: `L162-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L162-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L162-L186) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L217-L221)

```diff
-     class Kk {
-       constructor() {
-         Tk(this, "idNodeMap", new Map), Tk(this, "nodeMetaMap", new WeakMap)
-       }
-       getId(kk) {
+     var fE = XE(41536),
+       KE = XE(44017),
+       gE = XE(44059),
+       WE = XE(44002),
+       xE = XE(44034),
+       NE = XE(41565),
+       FE = XE(1607);
+ 
+     function wE(EE) {
+       let {
+         badge: mE,
+         snapshot: XE,
+         context: OE,
+         shownKey: pE,
+         onShowTier: UE,
+         onClose: DE,
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L223-L259` → after: `L188-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L188-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L188-L284) · [Before (L223-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L223-L259)

```diff
-         if (!kk) return -1;
-         return (null == (Rk = this.getMeta(kk)) ? void 0 : Rk.id) ?? -1
-       }
-       JN(kk) {
-         return this.idNodeMap.get(kk) || null
-       }
-       getIds() {
-         return Array.from(this.idNodeMap.keys())
-       }
-       getMeta(kk) {
-         return this.nodeMetaMap.get(kk) || null
-       }
-       removeNodeFromMap(kk) {
-         const Rk = this.getId(kk);
-         this.idNodeMap.delete(Rk), kk.childNodes && kk.childNodes.forEach((kk => this.removeNodeFromMap(kk)))
-       }
- ... (21 more removed lines; see GitHub link above)
+         null === pE || gE.current || (null === (EE = RE.current) || void 0 === EE || EE.focus());
+         gE.current = !1
+       }), [pE]), (0, SE.jsxs)(FE.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         ref: sE,
+         className: lE()("AchievementCabinetDetail", (0, oE.g)(JE.difficulty), {
+           MoreBelow: BE
+         }),
+         children: [(0, SE.jsx)(ME.P, {
+           className: "AchievementCabinetDetailClose",
+           ariaLabel: cE("notifications:close"),
+           onClick: DE,
+           children: (0, SE.jsx)(AE.d, {
+             name: "xmark"
+ ... (81 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L262-L263` → after: `L287-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L287-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L287-L306) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L262-L263)

```diff
-     function ak() {
-       return new Kk
+     function GE(EE) {
+       let {
+         view: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, qE.F)();
+       return null !== mE.unlockedAt ? (0, SE.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: mE.undated ? XE("achievements:earned") : XE("achievements:unlockedOn", {
+           date: (0, NE.c)(uE.code, mE.unlockedAt)
+         })
+       }) : mE.hidden ? (0, SE.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: XE("achievements:secretProgress")
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L268-L276` → after: `L311-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L311-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L311-L358) · [Before (L268-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L268-L276)

```diff
-         element: Rk,
-         maskInputOptions: jk,
-         tagName: rk,
-         type: Yk,
-         value: Qk,
-         maskInputFn: wk
-       } = kk, Tk = Qk || "";
-       const ck = Yk && zk(Yk);
-       return (jk[rk.toLowerCase()] || ck && jk[ck]) && (Tk = wk ? wk(Tk, Rk) : "*".repeat(Tk.length)), Tk
+         view: mE,
+         next: XE,
+         onPick: uE
+       } = EE;
+       const {
+         t: OE,
+         selectedLanguage: pE
+       } = (0, qE.F)(), UE = null === mE.unlockedAt, DE = UE ? (0, NE.S)(OE, pE.code, mE.xp) : mE.undated ? OE("achievements:earned") : (0, NE.c)(pE.code, mE.unlockedAt);
+       return (0, SE.jsxs)("button", {
+         type: "button",
+         className: lE()("AchievementCabinetTier", (0, oE.g)(mE.difficulty), {
+           Locked: UE,
+           Next: XE
+         }),
+         onClick: uE,
+         children: [(0, SE.jsx)(fE.d, {
+ ... (32 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L280` → after: `L362-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L362-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L362-L381) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L280)

```diff
-       return kk.toLowerCase()
+       let {
+         text: mE
+       } = EE;
+       return (0, SE.jsx)(eE.g, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, SE.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: mE
+         }),
+         children: (0, SE.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": mE,
+           children: (0, SE.jsx)(AE.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L285-L286` → after: `L385-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L385-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L385-L417) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L285-L286)

```diff
-       const Rk = kk.type;
-       return kk.hasAttribute("data-rr-is-password") ? "password" : Rk ? zk(Rk) : null
+       let {
+         badge: mE,
+         snapshot: XE,
+         save: OE
+       } = EE;
+       const {
+         t: pE
+       } = (0, qE.F)(), [lE, UE] = (0, uE.useState)(!1), CE = (0, gE.g)(), [IE, cE] = (0, uE.useState)(null), PE = EE => (0, LE.d)(mE, EE), oE = XE.showcase.some(PE), JE = !oE && XE.showcase.length >= DE.c;
+       return (0, SE.jsxs)(SE.Fragment, {
+         children: [(0, SE.jsx)(eE.g, {
+           tooltipInner: pE("achievements:showcaseFull"),
+           hideTooltip: !JE,
+           children: (0, SE.jsxs)(ME.V, {
+             className: "AchievementCabinetDetailAction",
+             active: oE,
+             disabled: JE || lE || CE,
+ ... (17 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L290-L297` → after: `L480-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L480-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L480-L487) · [Before (L290-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L290-L297)

```diff
-       let jk;
-       try {
-         jk = new URL(kk, Rk ?? window.location.href)
-       } catch (Yk) {
-         return null
-       }
-       const rk = jk.pathname.match(/\.([0-9a-z]+)(?:$)/i);
-       return (null == rk ? void 0 : rk[1]) ?? null
+       let {
+         endsIn: XE = null,
+         ...uE
+       } = EE, {
+         endsIn: OE = null,
+         ...pE
+       } = mE;
+       return (0, YE.ad)(uE, pE) && (0, YE.ad)(XE, OE)
```

#### 17. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L299-L302` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L489) · [Before (L299-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L299-L302)

```diff
-     const tk = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
-       Xk = /^(?:[a-z+]+:)?\/\//i,
-       xk = /^www\..*/i,
-       Jk = /^(data:)([^,]*),(.*)/i;
+     var ZE = XE(44028);
```

#### 18. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L304-L319` → after: `L491-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L491-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L491-L558) · [Before (L304-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L304-L319)

```diff
-     function Nk(kk, Rk) {
-       return (kk || "").replace(tk, ((kk, jk, rk, Yk, Qk, wk) => {
-         const Tk = rk || Qk || wk,
-           ck = jk || Yk || "";
-         if (!Tk) return kk;
-         if (Xk.test(Tk) || xk.test(Tk)) return `url(${ck}${Tk}${ck})`;
-         if (Jk.test(Tk)) return `url(${ck}${Tk}${ck})`;
-         if ("/" === Tk[0]) return `url(${ck}${function(kk){let Rk="";return Rk=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],Rk=Rk.split("?")[0],Rk}(Rk)+Tk}${ck})`;
-         const yk = Tk.split("#")[0],
-           Uk = Tk.substring(yk.length),
-           Ak = Rk.split("#")[0].split("/"),
-           Ck = yk.split("/");
-         Ak.pop();
-         for (const Rk of Ck) "." !== Rk && (".." === Rk ? Ak.pop() : Ak.push(Rk));
-         return `url(${ck}${Ak.join("/")}${Uk}${ck})`
-       }))
+     function dE(EE) {
+       let {
+         snapshot: mE,
+         set: XE,
+         badges: uE,
+         summary: OE,
+         retiresAtMs: pE,
+         nowMs: UE,
+         rarities: DE,
+         picked: CE,
+         onPick: IE,
+         dragProps: cE,
+         sectionRef: LE
+       } = EE;
+       const {
+         t: ME,
+ ... (52 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L326` → after: `L562-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L562-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L562-L609) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L326)

```diff
-       return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? kk.replace(ik, "") : kk.replace(fk, "$1")
+       let {
+         groups: mE,
+         rarities: XE,
+         picked: uE,
+         onPick: OE,
+         dragProps: pE
+       } = EE;
+       const {
+         t: lE,
+         selectedLanguage: UE
+       } = (0, qE.F)();
+       return (0, SE.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, SE.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: (0, SE.jsx)("span", {
+ ... (32 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L329-L378` → after: `L614-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L614-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L614-L663) · [Before (L329-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L329-L378)

```diff
-     function sk(kk, Rk) {
-       return function(kk, Rk) {
-         let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const rk = Array.from(Rk.childNodes),
-           Yk = [];
-         let Qk = 0;
-         if (rk.length > 1 && kk && "string" === typeof kk) {
-           let Rk = Vk(kk, jk);
-           const wk = Rk.length / kk.length;
-           for (let Tk = 1; Tk < rk.length; Tk++)
-             if (rk[Tk].textContent && "string" === typeof rk[Tk].textContent) {
-               const ck = Vk(rk[Tk].textContent, jk),
-                 yk = 100;
-               let Uk = 3;
-               for (; Uk < ck.length && (ck[Uk].match(/[a-zA-Z0-9]/) || -1 !== ck.indexOf(ck.substring(0, Uk), 1)); Uk++);
-               for (; Uk < ck.length; Uk++) {
- ... (34 more removed lines; see GitHub link above)
+     function mm(EE) {
+       let {
+         tabs: mE,
+         onPick: XE
+       } = EE;
+       const OE = (0, uE.useRef)(null),
+         pE = mE.map((EE => EE.value)).join(),
+         {
+           before: UE,
+           after: DE
+         } = (0, IE.g)(OE, "x", pE),
+         qE = (EE, mE) => {
+           const XE = OE.current,
+             uE = EE * XE.clientWidth * .75,
+             pE = (0, IE.d)(XE, "x", XE.scrollLeft + uE),
+             lE = EE < 0 ? XE.firstElementChild : XE.lastElementChild;
+ ... (34 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L383-L384` → after: `L666-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L666-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L666-L685) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L383-L384)

```diff
-     function mk() {
-       return uk++
+     function Xm(EE) {
+       let {
+         direction: mE,
+         onClick: XE
+       } = EE;
+       const {
+         t: uE
+       } = (0, qE.F)();
+       return (0, SE.jsx)("button", {
+         type: "button",
+         className: lE()("AchievementSetPickerArrow", mE < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": uE(mE < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: EE => {
+           XE(mE, EE.currentTarget)
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L386-L389` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L687-L688) · [Before (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L386-L389)

```diff
-     let hk, gk;
-     const ek = /^[^ \t\n\r\u000c]+/,
-       Wk = /^[, \t\n\r\u000c]+/;
-     const Ok = new WeakMap;
+     var um = XE(44088);
+     const Om = "Held";
```

#### 23. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L391-L392` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L690-L691) · [Before (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L391-L392)

```diff
-     function Mk(kk, Rk) {
-       return Rk && "" !== Rk.trim() ? RR(kk, Rk) : Rk
+     function pm(EE) {
+       return EE.classList.contains(Om)
```

#### 24. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L396` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L695) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L396)

```diff
-       return Boolean("svg" === kk.tagName || kk.ownerSVGElement)
+       EE.classList.remove(Om), EE.style.flexBasis = ""
```

#### 25. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L399-L404` → after: `L698-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L698-L703) · [Before (L399-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L399-L404)

```diff
-     function RR(kk, Rk) {
-       let jk = Ok.get(kk);
-       if (jk || (jk = kk.createElement("a"), Ok.set(kk, jk)), Rk) {
-         if (Rk.startsWith("blob:") || Rk.startsWith("data:")) return Rk
-       } else Rk = "";
-       return jk.setAttribute("href", Rk), jk.href
+     function Um(EE, mE, XE) {
+       const uE = function(EE, mE, XE) {
+         const uE = EE.scrollHeight - mE.offsetHeight - XE;
+         return EE.scrollTop + EE.clientHeight - uE
+       }(EE, mE, XE);
+       return uE <= 0 ? null : Math.max(0, Math.ceil(uE - XE))
```

#### 26. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L407-L444` → after: `L706-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L706-L707) · [Before (L407-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L407-L444)

```diff
-     function jR(kk, Rk, jk, rk) {
-       return rk ? "src" === jk || "href" === jk && ("use" !== Rk || "#" !== rk[0]) || "xlink:href" === jk && "#" !== rk[0] || "background" === jk && ["table", "td", "th"].includes(Rk) ? Mk(kk, rk) : "srcset" === jk ? function(kk, Rk) {
-         if ("" === Rk.trim()) return Rk;
-         let jk = 0;
- 
-         function rk(kk) {
-           let rk;
-           const Yk = kk.exec(Rk.substring(jk));
-           return Yk ? (rk = Yk[0], jk += rk.length, rk) : ""
-         }
-         const Yk = [];
-         for (; rk(Wk), !(jk >= Rk.length);) {
-           let Qk = rk(ek);
-           if ("," === Qk.slice(-1)) Qk = Mk(kk, Qk.substring(0, Qk.length - 1)), Yk.push(Qk);
-           else {
-             let rk = "";
- ... (22 more removed lines; see GitHub link above)
+     function Dm(EE, mE) {
+       null !== mE ? (EE.classList.add(Om), EE.style.flexBasis = `${mE}px`) : lm(EE)
```

#### 27. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L448` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L711-L713) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L448)

```diff
-       return ["video", "audio"].includes(kk) && "autoplay" === zk(Rk)
+       if (!pm(mE)) return;
+       const uE = Um(EE, mE, XE);
+       (null === uE || uE < mE.offsetHeight) && Dm(mE, uE)
```

#### 28. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L452-L456` → after: `L717-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L717-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L717-L747) · [Before (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L452-L456)

```diff
-       if (!kk) return !1;
-       if (kk.nodeType !== kk.ELEMENT_NODE) return !!jk && YR(Ik.parentNode(kk), Rk, jk);
-       for (let rk = kk.classList.length; rk--;) {
-         const jk = kk.classList[rk];
-         if (Rk.test(jk)) return !0
+       const OE = (0, uE.useRef)(null),
+         pE = (0, uE.useCallback)((() => parseFloat(getComputedStyle(mE.current).rowGap) || 0), [mE]),
+         lE = (0, uE.useCallback)((() => {
+           var mE, XE, uE;
+           mE = EE.current, XE = OE.current, uE = pE(), XE.offsetHeight > 0 && Dm(XE, Um(mE, XE, uE))
+         }), [EE, pE]),
+         UE = (0, uE.useCallback)((() => {
+           lm(OE.current)
+         }), []),
+         DE = (0, uE.useCallback)((() => {
+           pm(OE.current) && qm(EE.current, OE.current, pE())
+         }), [EE, pE]);
+       return (0, uE.useEffect)((() => {
+         const uE = EE.current,
+           lE = mE.current;
+         if (null === uE || null === lE) return;
+ ... (15 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L461` → after: `L751-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L751-L756) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L461)

```diff
-     function QR(kk, Rk, jk, rk) {
+     function Im(EE, mE, XE) {
+       const uE = [...EE];
+       return XE < uE.length ? [uE[mE], uE[XE]] = [uE[XE], uE[mE]] : uE.push(...uE.splice(mE, 1)), uE
+     }
+ 
+     function cm(EE, mE, XE) {
```

#### 30. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L463-L464` → after: `L758-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L758-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L758-L764) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L463-L464)

```diff
-       if (dk(kk)) {
-         if (Yk = kk, !Ik.childNodes(Yk).length) return !1
+       if ("shelf" === mE.from) {
+         if (null === mE.badge.face.unlockedAt || "off" === XE) return null;
+         uE = function(EE, mE, XE) {
+           const uE = EE.findIndex((EE => (0, LE.d)(mE, EE))),
+             OE = [...EE];
+           return -1 !== uE ? (OE[uE] = mE.face.key, Im(OE, uE, XE)) : (XE < OE.length ? OE[XE] = mE.face.key : OE.push(mE.face.key), OE)
+         }(EE, mE.badge, XE)
```

#### 31. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L466-L467` → after: `L766-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L766-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L766-L770) · [Before (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L466-L467)

```diff
-         if (null === Ik.parentElement(kk)) return !1;
-         Yk = Ik.parentElement(kk)
+         if (mE.index < 0 || mE.index >= EE.length) return null;
+         const {
+           index: OE
+         } = mE;
+         uE = "off" === XE ? EE.filter(((EE, mE) => mE !== OE)) : Im(EE, OE, XE)
```

#### 32. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L469-L480` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L772) · [Before (L469-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L469-L480)

```diff
-       try {
-         if ("string" === typeof Rk) {
-           if (rk) {
-             if (Yk.closest(`.${Rk}`)) return !0
-           } else if (Yk.classList.contains(Rk)) return !0
-         } else if (YR(Yk, Rk, rk)) return !0;
-         if (jk)
-           if (rk) {
-             if (Yk.closest(jk)) return !0
-           } else if (Yk.matches(jk)) return !0
-       } catch (Qk) {}
-       return !1
+       return uE.length === EE.length && uE.every(((mE, XE) => mE === EE[XE])) || uE.length > DE.c ? null : uE
```

#### 33. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L484-L694` → after: `L789-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L789-L791) · [Before (L484-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L484-L694)

```diff
-       const {
-         doc: jk,
-         mirror: rk,
-         blockClass: Yk,
-         blockSelector: Qk,
-         needsMask: wk,
-         inlineStylesheet: Tk,
-         maskInputOptions: yk = {},
-         maskTextFn: Uk,
-         maskInputFn: Ak,
-         dataURLOptions: Ck = {},
-         inlineImages: Ek,
-         recordCanvas: Gk,
-         keepIframeSrcFn: Lk,
-         newlyAddedElement: Dk = !1,
-         cssCaptured: bk = !1
- ... (195 more removed lines; see GitHub link above)
+       return {
+         state: EE,
+         effect: mE
```

#### 34. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L699` → after: `L796-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L796-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L796-L804) · [Before (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L699)

```diff
-       return void 0 === kk || null === kk ? "" : kk.toLowerCase()
+       return bm(Tm, "dragging" === EE.phase ? {
+         type: "cancel"
+       } : "pending" === EE.phase ? {
+         type: "release"
+       } : ym)
+     }
+ 
+     function hm(EE, mE, XE) {
+       return Math.hypot(mE - EE.startX, XE - EE.startY) > Mm
```

#### 35. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L703-L715` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L808) · [Before (L703-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L703-L715)

```diff
-       return !0 === kk || "all" === kk ? {
-         script: !0,
-         comment: !0,
-         headFavicon: !0,
-         headWhitespace: !0,
-         headMetaSocial: !0,
-         headMetaRobots: !0,
-         headMetaHttpEquiv: !0,
-         headMetaVerification: !0,
-         headMetaAuthorship: "all" === kk,
-         headMetaDescKeywords: "all" === kk,
-         headTitleMutations: "all" === kk
-       } : kk || {}
+       return String(EE)
```

#### 36. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L719-L935` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L815-L816) · [Before (L719-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L719-L935)

```diff
-       const {
-         doc: jk,
-         mirror: rk,
-         blockClass: Yk,
-         blockSelector: Qk,
-         maskTextClass: wk,
-         maskTextSelector: Tk,
-         skipChild: yk = !1,
-         inlineStylesheet: Uk = !0,
-         maskInputOptions: Ak = {},
-         maskTextFn: Ck,
-         maskInputFn: Ek,
-         slimDOMOptions: Gk,
-         dataURLOptions: Lk = {},
-         inlineImages: Dk = !1,
-         recordCanvas: bk = !1,
- ... (201 more removed lines; see GitHub link above)
+       var XE, uE, OE;
+       return "off" === (OE = null === (XE = document.elementFromPoint(EE, mE)) || void 0 === XE || null === (uE = XE.closest(`[${Jm}]`)) || void 0 === uE ? void 0 : uE.getAttribute(Jm)) || "row" === OE ? OE : null !== OE && void 0 !== OE && /^\d+$/.test(OE) ? Number(OE) : null
```

#### 37. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L962` → after: `L820-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L820-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L820-L828) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L962)

```diff
-       return kk && kk.__esModule && Object.prototype.hasOwnProperty.call(kk, "default") ? kk.default : kk
+       const mE = new AbortController;
+       window.addEventListener("click", (XE => {
+         XE.target instanceof Node && EE.contains(XE.target) && (XE.preventDefault(), XE.stopPropagation()), mE.abort()
+       }), {
+         capture: !0,
+         signal: mE.signal
+       }), setTimeout((() => {
+         mE.abort()
+       }), Qm)
```

#### 38. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L965-L981` → after: `L831-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L831-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L831-L927) · [Before (L965-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L965-L981)

```diff
-     function GR(kk) {
-       if (kk.__esModule) return kk;
-       var Rk = kk.default;
-       if ("function" == typeof Rk) {
-         var jk = function kk() {
-           return this instanceof kk ? Reflect.construct(Rk, arguments, this.constructor) : Rk.apply(this, arguments)
-         };
-         jk.prototype = Rk.prototype
-       } else jk = {};
-       return Object.defineProperty(jk, "__esModule", {
-         value: !0
-       }), Object.keys(kk).forEach((function(Rk) {
-         var rk = Object.getOwnPropertyDescriptor(kk, Rk);
-         Object.defineProperty(jk, Rk, rk.get ? rk : {
-           enumerable: !0,
-           get: function() {
- ... (1 more removed lines; see GitHub link above)
+     function Rm(EE, mE, XE, uE, OE, pE, lE) {
+       let UE, DE = Tm,
+         qE = 0,
+         CE = 0,
+         IE = null,
+         cE = {
+           x: EE.clientX,
+           y: EE.clientY
+         },
+         LE = !1,
+         ME = !1;
+       const eE = new AbortController,
+         AE = EE.target instanceof Node && EE.target !== mE ? EE.target : null;
+       null === AE || void 0 === AE || AE.addEventListener("touchmove", OE, {
+         passive: !1,
+         signal: eE.signal
+ ... (81 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L984` → after: `L1054-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1054-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1054-L1064) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L984)

```diff
-       })), jk
+       }), {
+         signal: HE
+       }), bE({
+         type: "press",
+         pointerId: EE.pointerId,
+         x: EE.clientX,
+         y: EE.clientY
+       }), {
+         dispatch: bE,
+         dragging: () => "dragging" === DE.phase
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L990-L1021` → after: `L1067-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1067-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1067-L1106) · [Before (L990-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L990-L1021)

```diff
-     function bR() {
-       if (LR) return DR.exports;
-       LR = 1;
-       var kk = String,
-         Rk = function() {
-           return {
-             isColorSupported: !1,
-             reset: kk,
-             bold: kk,
-             dim: kk,
-             italic: kk,
-             underline: kk,
-             inverse: kk,
-             hidden: kk,
-             strikethrough: kk,
-             black: kk,
- ... (16 more removed lines; see GitHub link above)
+     function Bm(EE, mE, XE) {
+       const [OE, pE] = (0, uE.useState)(null), [lE, UE] = (0, uE.useState)(null), [DE, qE] = (0, uE.useState)((() => window.matchMedia("(pointer: fine)").matches)), CE = (0, uE.useRef)(void 0), IE = (0, uE.useCallback)((() => {
+         clearTimeout(CE.current), pE(null), UE(null)
+       }), []), cE = function(EE, mE) {
+         const XE = (0, uE.useRef)(mE);
+         XE.current = mE;
+         const OE = (0, uE.useRef)(null),
+           pE = (0, uE.useCallback)((() => {
+             var EE;
+             null === (EE = OE.current) || void 0 === EE || EE.dispatch({
+               type: "cancel"
+             })
+           }), []);
+         (0, uE.useEffect)((() => pE), [pE]);
+         const lE = (0, uE.useRef)({
+           swiped: !1,
+ ... (24 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1023-L1074` → after: `L1108-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1108-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1108-L1128) · [Before (L1023-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1023-L1074)

```diff
-         };
-       return DR.exports = Rk(), DR.exports.createColors = Rk, DR.exports
-     }
-     const BR = GR(Object.freeze(Object.defineProperty({
-       __proto__: null,
-       default: {}
-     }, Symbol.toStringTag, {
-       value: "Module"
-     })));
-     var IR, dR;
- 
-     function lR() {
-       if (dR) return IR;
-       dR = 1;
-       let kk = bR(),
-         Rk = BR;
- ... (36 more removed lines; see GitHub link above)
+         }), [EE]);
+         const UE = (0, uE.useCallback)((EE => {
+             var mE;
+             null !== (mE = OE.current) && void 0 !== mE && mE.dragging() && EE.cancelable && EE.preventDefault()
+           }), []),
+           DE = (0, uE.useCallback)((EE => {
+             null === EE || void 0 === EE || EE.addEventListener("touchmove", UE, {
+               passive: !1
+             })
+           }), [UE]);
+         return {
+           press: (0, uE.useCallback)(((mE, uE, pE) => {
+             if (!mE.isPrimary || null !== OE.current) return;
+             if (lE.current.swiped && performance.now() - lE.current.lastScrollAt < Sm) return;
+             const DE = Rm(mE, uE, pE, EE.current, UE, (() => XE.current), (() => {
+               OE.current === DE && (OE.current = null)
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1079` → after: `L1226-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1226-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1226-L1229) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1079)

```diff
-     var SR, qR, nR, KR, aR, pR, zR, FR, HR, ZR, oR, tR, XR, xR, JR, NR, vR, fR, iR, VR, sR, uR, PR, mR, hR, gR, eR, WR, OR, MR, kj, Rj, jj, rj, Yj, Qj, wj, Tj, cj, yj, Uj, Aj, Cj, Ej, Gj, Lj, Dj, bj, Bj, Ij, dj, lj, Sj, qj = {};
+     const fm = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
+       Km = .6,
+       gm = 120,
+       Wm = "creatorGames";
```

#### 43. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1081-L1082` → after: `L1231-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1231-L1232) · [Before (L1081-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1081-L1082)

```diff
-     function nj() {
-       return SR || (SR = 1, qj.isClean = Symbol("isClean"), qj.my = Symbol("my")), qj
+     function xm(EE, mE) {
+       return mE.offsetHeight + (parseFloat(getComputedStyle(EE).rowGap) || 0)
```

#### 44. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1085-L1161` → after: `L1235-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1235-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1235-L1345) · [Before (L1085-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1085-L1161)

```diff
-     function Kj() {
-       if (nR) return qR;
-       nR = 1;
-       const kk = {
-         after: "\n",
-         beforeClose: "\n",
-         beforeComment: "\n",
-         beforeDecl: "\n",
-         beforeOpen: " ",
-         beforeRule: "\n",
-         colon: ": ",
-         commentLeft: " ",
-         commentRight: " ",
-         emptyBody: "",
-         indent: "    ",
-         semicolon: !1
- ... (61 more removed lines; see GitHub link above)
+     function Nm(EE) {
+       let {
+         snapshot: mE,
+         context: XE,
+         openOnKey: pE = null,
+         tabsInMenuBar: ME
+       } = EE;
+       const {
+         t: eE
+       } = (0, qE.F)(), [AE, PE] = (0, uE.useState)(null), oE = (0, uE.useRef)(null), JE = (0, uE.useRef)(null), TE = (0, uE.useRef)(null), yE = (0, uE.useRef)(null), bE = (0, uE.useRef)(null), HE = (0, uE.useRef)(null), hE = (0, KE.o)(mE.shown.sets), jE = (0, uE.useMemo)((() => ( … [truncated]
+         const [XE, OE] = (0, uE.useState)(null), pE = mE && !1 !== XE, {
+           cabinet: lE,
+           column: UE,
+           showcase: DE,
+           shelves: qE
+         } = EE;
+ ... (95 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1163-L1171` → after: `L1347-L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1347-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1347-L1366) · [Before (L1163-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1163-L1171)

```diff
-           if (!Qk) return kk[rk];
-           let wk = Rk.root();
-           if (wk.rawCache || (wk.rawCache = {}), "undefined" !== typeof wk.rawCache[rk]) return wk.rawCache[rk];
-           if ("before" === rk || "after" === rk) return this.beforeAfter(Rk, rk);
-           {
-             let kk = "raw" + ((Tk = rk)[0].toUpperCase() + Tk.slice(1));
-             this[kk] ? Yk = this[kk](wk, Rk) : wk.walk((kk => {
-               if (Yk = kk.raws[jk], "undefined" !== typeof Yk) return !1
-             }))
+         }));
+       (0, um.h)(mE).length > 0 && Dm.push({
+         value: Wm,
+         icon: "hammer",
+         label: eE("achievements:creatorGames")
+       });
+       const qm = (0, cE.e)({
+           pages: Dm.map((EE => EE.value)),
+           bodyRef: oE,
+           innerRef: JE,
+           tabsRef: HE,
+           mountedCount: Dm.length,
+           lastMounted: null
+         }),
+         Im = EE => {
+           if (EE !== Wm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1173-L1248` → after: `L1368-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1368-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1368-L1521) · [Before (L1173-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1173-L1248)

```diff
-           var Tk;
-           return "undefined" === typeof Yk && (Yk = kk[rk]), wk.rawCache[rk] = Yk, Yk
-         }
-         rawBeforeClose(kk) {
-           let Rk;
-           return kk.walk((kk => {
-             if (kk.nodes && kk.nodes.length > 0 && "undefined" !== typeof kk.raws.after) return Rk = kk.raws.after, Rk.includes("\n") && (Rk = Rk.replace(/[^\n]+$/, "")), !1
-           })), Rk && (Rk = Rk.replace(/\S/g, "")), Rk
-         }
-         rawBeforeComment(kk, Rk) {
-           let jk;
-           return kk.walkComments((kk => {
-             if ("undefined" !== typeof kk.raws.before) return jk = kk.raws.before, jk.includes("\n") && (jk = jk.replace(/[^\n]+$/, "")), !1
-           })), "undefined" === typeof jk ? jk = this.raw(Rk, null, "beforeDecl") : jk && (jk = jk.replace(/\S/g, "")), jk
-         }
-         rawBeforeDecl(kk, Rk) {
- ... (60 more removed lines; see GitHub link above)
+           Om(), (0, OE.flushSync)((() => {
+             kE(!1)
+           })), qm.jumpTo(EE)
+         },
+         cm = QE && (0, SE.jsxs)("div", {
+           ...xE.row(),
+           ref: yE,
+           className: "AchievementCabinetShowcase",
+           children: [Array.from({
+             length: DE.c
+           }, ((EE, XE) => {
+             const uE = XE < mE.showcase.length ? (0, ZE.h)(mE, mE.showcase[XE]) : null,
+               OE = xE.slot(XE, null !== uE),
+               pE = {
+                 ...OE.props,
+                 className: lE()("AchievementCabinetShowcaseSlot", {
+ ... (138 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1254-L1257` → after: `L1526-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1526-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1526-L1556) · [Before (L1254-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1254-L1257)

```diff
-     function aj() {
-       if (aR) return KR;
-       aR = 1;
-       let kk = Kj();
+     function CE(EE) {
+       let {
+         badge: mE,
+         claims: XE,
+         className: uE,
+         failedClassName: CE
+       } = EE;
+       const {
+         t: IE,
+         selectedLanguage: cE
+       } = (0, OE.F)(), LE = qE(mE.key), ME = (0, lE.h)(mE);
+       return ME ? ME.here ? (0, DE.jsxs)(DE.Fragment, {
+         children: [(0, DE.jsx)(pE.o, {
+           className: uE,
+           disabled: LE.claiming,
+           onClick: () => {
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1259-L1262` → after: `L1558-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1558-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1558-L1587) · [Before (L1259-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1259-L1262)

```diff
-       function Rk(Rk, jk) {
-         new kk(jk).stringify(Rk)
-       }
-       return KR = Rk, Rk.default = Rk, KR
+     function IE(EE) {
+       let {
+         snapshot: mE,
+         claims: XE,
+         className: uE,
+         failedClassName: lE
+       } = EE;
+       const {
+         t: UE,
+         selectedLanguage: CE
+       } = (0, OE.F)(), IE = qE("all"), cE = mE.claimable.length;
+       return 0 === cE ? null : (0, DE.jsxs)(DE.Fragment, {
+         children: [(0, DE.jsx)(pE.o, {
+           className: uE,
+           disabled: IE.claiming,
+           analyticsClick: {
+ ... (14 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1266-L1271` → after: `L1608-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1608-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1608-L1616) · [Before (L1266-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1266-L1271)

```diff
-       if (zR) return pR;
-       zR = 1;
-       let {
-         isClean: kk,
-         my: Rk
-       } = nj(), jk = lR(), rk = Kj(), Yk = aj();
+       const {
+         t: EE
+       } = (0, lE.F)();
+       return (0, cE.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: EE("achievements:unverifiedHint"),
+         children: EE("achievements:unverified")
+       })
+     }
```

#### 50. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1273-L1456` → after: `L1618-L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1618-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1618-L1765) · [Before (L1273-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1273-L1456)

```diff
-       function Qk(kk, Rk) {
-         let jk = new kk.constructor;
-         for (let rk in kk) {
-           if (!Object.prototype.hasOwnProperty.call(kk, rk)) continue;
-           if ("proxyCache" === rk) continue;
-           let Yk = kk[rk],
-             wk = typeof Yk;
-           "parent" === rk && "object" === wk ? Rk && (jk[rk] = Rk) : "source" === rk ? jk[rk] = Yk : Array.isArray(Yk) ? jk[rk] = Yk.map((kk => Qk(kk, jk))) : ("object" === wk && null !== Yk && (Yk = Qk(Yk)), jk[rk] = Yk)
-         }
-         return jk
-       }
-       class wk {
-         constructor() {
-           let jk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-           this.raws = {}, this[kk] = !1, this[Rk] = !0;
-           for (let kk in jk)
- ... (168 more removed lines; see GitHub link above)
+     function ME(EE) {
+       let {
+         snapshot: mE
+       } = EE;
+       const {
+         t: XE,
+         selectedLanguage: uE
+       } = (0, lE.F)(), OE = uE.code, UE = (0, IE.h)(mE);
+       return (0, cE.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, cE.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === UE.length ? XE("achievements:creatorGamesEmpty") : XE((0, CE.X)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
+         }), UE.map((EE => (0, cE.jsxs)("section", {
+           className: pE()("AchievementCreatorGame", {
+             Current: EE.current
+ ... (132 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1458` → after: `L1767-L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1767-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1767-L1802) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1458)

```diff
-             } else jk[Qk] = kk
+             })
+           }), void 0 !== ME && (0, qE.jsx)("span", {
+             className: "AchievementLevelChipText",
+             children: ME
+           })]
+         })]
+       })
+     }
+   },
+   44047: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => DE
+     });
+     const uE = 64;
+     var OE = XE(2032),
+       pE = XE(1448),
+ ... (20 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1484` → after: `L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1808) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1484)

```diff
-       return pR = wk, wk.default = wk, pR
+       return XE
```

#### 53. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1487-L1502` → after: `L1823-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1823-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1823-L1825) · [Before (L1487-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1487-L1502)

```diff
-     function zj() {
-       if (HR) return FR;
-       HR = 1;
-       let kk = pj();
-       class Rk extends kk {
-         constructor(kk) {
-           kk && "undefined" !== typeof kk.value && "string" !== typeof kk.value && (kk = {
-             ...kk,
-             value: String(kk.value)
-           }), super(kk), this.type = "decl"
-         }
-         get variable() {
-           return this.prop.startsWith("--") || "$" === this.prop[0]
-         }
-       }
-       return FR = Rk, Rk.default = Rk, FR
+     function qE(EE) {
+       UE = EE;
+       for (const mE of DE) mE()
```

#### 54. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1506-L1522` → after: `L1829-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1829-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1829-L1835) · [Before (L1506-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1506-L1522)

```diff
-       if (oR) return ZR;
-       oR = 1;
-       return ZR = {
-         nanoid: function() {
-           let kk = "",
-             Rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
-           for (; Rk--;) kk += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
-           return kk
-         },
-         customAlphabet: function(kk) {
-           let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
-           return function() {
-             let jk = "",
-               rk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Rk;
-             for (; rk--;) jk += kk[Math.random() * kk.length | 0];
-             return jk
- ... (1 more removed lines; see GitHub link above)
+       const [EE, mE] = (0, uE.useState)(UE > 0);
+       return (0, uE.useEffect)((() => {
+         const EE = () => {
+           mE(UE > 0)
+         };
+         return EE(), DE.add(EE), () => {
+           DE.delete(EE)
```

#### 55. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1524` → after: `L1837-L1851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1837-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1837-L1851) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1524)

```diff
-       }, ZR
+       }), []), EE
+     }
+     async function IE(EE) {
+       qE(UE + 1);
+       try {
+         const mE = {
+             achKeys: [...EE]
+           },
+           XE = await OE.b.makeSocialApiRequest("/social/set-achievement-showcase", await pE.userContextManager.getCurrentUserContext(), mE, {
+             retries: 0
+           });
+         return (0, lE.invalidatePlayerAchievements)(), XE.achShowcase
+       } finally {
+         qE(UE - 1)
+       }
```

#### 56. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1527-L1604` → after: `L1861-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1861-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1861-L1865) · [Before (L1527-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1527-L1604)

```diff
-     function Hj() {
-       if (XR) return tR;
-       XR = 1;
-       let {
-         SourceMapConsumer: kk,
-         SourceMapGenerator: Rk
-       } = BR, {
-         existsSync: jk,
-         readFileSync: rk
-       } = BR, {
-         dirname: Yk,
-         join: Qk
-       } = BR;
-       class wk {
-         constructor(kk, Rk) {
-           if (!1 === Rk.map) return;
- ... (62 more removed lines; see GitHub link above)
+     function OE(EE, mE) {
+       let XE = 0;
+       for (const pE in EE.unlocks) {
+         var OE;
+         (null === (OE = (0, uE.f)(pE)) || void 0 === OE ? void 0 : OE.scope) === mE && XE++
```

#### 57. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1606` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1867) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1606)

```diff
-       return tR = wk, wk.default = wk, tR
+       return XE
```

#### 58. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1609-L1700` → after: `L1870-L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1870-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1870-L1881) · [Before (L1609-L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1609-L1700)

```diff
-     function Zj() {
-       if (JR) return xR;
-       JR = 1;
-       let {
-         SourceMapConsumer: kk,
-         SourceMapGenerator: Rk
-       } = BR, {
-         fileURLToPath: jk,
-         pathToFileURL: rk
-       } = BR, {
-         isAbsolute: Yk,
-         resolve: Qk
-       } = BR, {
-         nanoid: wk
-       } = Fj(), Tk = BR, ck = lR(), yk = Hj(), Uk = Symbol("fromOffsetCache"), Ak = Boolean(kk && Rk), Ck = Boolean(Qk && Yk);
-       class Ek {
- ... (76 more removed lines; see GitHub link above)
+     function pE(EE) {
+       const {
+         creatorSet: mE
+       } = EE, XE = [];
+       if (mE) {
+         const {
+           scope: pE,
+           name: lE
+         } = mE.game, UE = mE.achievements.map((mE => {
+           const XE = (0, uE.c)(pE, mE.id),
+             OE = Object.hasOwn(EE.unlocks, XE) ? EE.unlocks[XE] : null,
+             lE = Object.hasOwn(EE.counters, XE) ? EE.counters[XE] : 0;
```

#### 59. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1702-L1730` → after: `L1883-L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1883-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1883-L1892) · [Before (L1702-L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1702-L1730)

```diff
-             col: kk - jk[rk] + 1,
-             line: rk + 1
-           }
-         }
-         mapResolve(kk) {
-           return /^\w+:\/\//.test(kk) ? kk : Qk(this.map.consumer().sourceRoot || this.map.root || ".", kk)
-         }
-         origin(kk, Rk, Qk, wk) {
-           if (!this.map) return !1;
-           let Tk, ck, yk = this.map.consumer(),
-             Uk = yk.originalPositionFor({
-               column: Rk,
-               line: kk
-             });
-           if (!Uk.source) return !1;
-           "number" === typeof Qk && (Tk = yk.originalPositionFor({
- ... (13 more removed lines; see GitHub link above)
+             key: XE,
+             scope: pE,
+             id: mE.id,
+             title: mE.title,
+             description: mE.description,
+             unlockedAt: OE,
+             progress: null === OE && void 0 !== mE.target ? {
+               value: Math.min(lE, mE.target),
+               target: mE.target
+             } : null
```

#### 60. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1732-L1744` → after: `L1894-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1894-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1894-L1902) · [Before (L1732-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1732-L1744)

```diff
-           let Ck = yk.sourceContentFor(Uk.source);
-           return Ck && (Ak.source = Ck), Ak
-         }
-         toJSON() {
-           let kk = {};
-           for (let Rk of ["hasBOM", "css", "file", "id"]) null != this[Rk] && (kk[Rk] = this[Rk]);
-           return this.map && (kk.map = {
-             ...this.map
-           }, kk.map.consumerCache && (kk.map.consumerCache = void 0)), kk
-         }
-         get from() {
-           return this.file || this.id
-         }
+         }));
+         XE.push({
+           scope: pE,
+           name: lE,
+           current: !0,
+           unlocked: OE(EE, pE),
+           total: UE.length,
+           achievements: [...UE.filter((EE => null !== EE.unlockedAt)), ...UE.filter((EE => null === EE.unlockedAt))]
+         })
```

#### 61. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1746` → after: `L1904-L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1904-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1904-L1912) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1746)

```diff
-       return xR = Ek, Ek.default = Ek, Tk && Tk.registerInput && Tk.registerInput(Ek), xR
+       for (const uE of EE.creatorGames) uE.scope !== (null === mE || void 0 === mE ? void 0 : mE.game.scope) && XE.push({
+         scope: uE.scope,
+         name: uE.name,
+         current: !1,
+         unlocked: OE(EE, uE.scope),
+         total: null,
+         achievements: []
+       });
+       return XE
```

#### 62. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1750-L1793` → after: `L1937-L1962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1937-L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1937-L1962) · [Before (L1750-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1750-L1793)

```diff
-       if (vR) return NR;
-       vR = 1;
-       let {
-         SourceMapConsumer: kk,
-         SourceMapGenerator: Rk
-       } = BR, {
-         dirname: jk,
-         relative: rk,
-         resolve: Yk,
-         sep: Qk
-       } = BR, {
-         pathToFileURL: wk
-       } = BR, Tk = Zj(), ck = Boolean(kk && Rk), yk = Boolean(jk && Yk && rk && Qk);
-       return NR = class {
-         constructor(kk, Rk, jk, rk) {
-           this.stringify = kk, this.mapOpts = jk.map || {}, this.root = Rk, this.opts = jk, this.css = rk, this.originalCSS = rk, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = ne … [truncated]
- ... (28 more removed lines; see GitHub link above)
+       const {
+         userContext: EE,
+         isUserContextUpdating: mE
+       } = (0, pE.d)(), [XE, DE] = (0, uE.useState)(null);
+       return (0, uE.useEffect)((() => {
+         if (mE) return;
+         let XE = !0;
+         return DE(null),
+           function(EE, mE) {
+             var XE;
+             if ((null === (XE = UE) || void 0 === XE ? void 0 : XE.userContext) === EE && mE - UE.requestedAtMs < lE) return UE.response;
+             const uE = OE.b.makeSocialApiRequest("/social/get-friends-achievements", EE, {}),
+               pE = {
+                 userContext: EE,
+                 response: uE,
+                 requestedAtMs: mE
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1795-L1836` → after: `L1964-L2012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L1964-L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L1964-L2012) · [Before (L1795-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1795-L1836)

```diff
-         }
-         generateMap() {
-           if (this.root) this.generateString();
-           else if (1 === this.previous().length) {
-             let kk = this.previous()[0].consumer();
-             kk.file = this.outputFile(), this.map = Rk.fromSourceMap(kk, {
-               ignoreInvalidMapping: !0
-             })
-           } else this.map = new Rk({
-             file: this.outputFile(),
-             ignoreInvalidMapping: !0
-           }), this.map.addMapping({
-             generated: {
-               column: 0,
-               line: 1
-             },
- ... (26 more removed lines; see GitHub link above)
+       }), [mE, EE]), XE
+     }
+     let qE = null;
+ 
+     function CE(EE, mE) {
+       if (qE) return qE(mE);
+       const XE = {
+         achKey: mE
+       };
+       return OE.b.makeSocialApiRequest("/social/get-achievement-friends", EE, XE).then((EE => EE.achFriends))
+     }
+   },
+   44052: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => CE,
+       e: () => IE,
+ ... (33 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1838-L1841` → after: `L2014-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2014-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2014-L2033) · [Before (L1838-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1838-L1841)

```diff
-           this.stringify(this.root, ((Rk, Tk, ck) => {
-             if (this.css += Rk, Tk && "end" !== ck && (wk.generated.line = rk, wk.generated.column = Yk - 1, Tk.source && Tk.source.start ? (wk.source = this.sourcePath(Tk), wk.original.line = Tk.source.start.line, wk.original.column = Tk.source.start.column - 1, this.map.addMapp … [truncated]
-               let kk = Tk.parent || {
-                 raws: {}
+             for (const OE of Object.keys(mE.achUnlocks)) Object.hasOwn(UE, OE) || XE.includes(OE) || (UE[OE] = 0);
+             return (0, pE.c)({
+               hasRecord: (null !== (lE = EE.achView.achXp) && void 0 !== lE ? lE : 0) > 0 || Object.keys(mE.achUnlocks).length > 0,
+               releasedScopes: EE.achReleasedScopes,
+               scopes: [],
+               rewardScopes: [],
+               unlocks: mE.achUnlocks,
+               claims: UE,
+               counters: mE.achCounters,
+               showcase: EE.achView.achShowcase,
+               creatorGames: [],
+               creatorSet: null,
+               companions: {}
+             }, OE.h, uE)
+           }(EE, EE.achOwnAll, lE, CE);
+           else {
+ ... (4 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1843-L1896` → after: `L2035-L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2035-L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2035-L2043) · [Before (L1843-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1843-L1896)

```diff
-               ("decl" === Tk.type || "atrule" === Tk.type && !Tk.nodes) && Tk === kk.last && !kk.raws.semicolon || (Tk.source && Tk.source.end ? (wk.source = this.sourcePath(Tk), wk.original.line = Tk.source.end.line, wk.original.column = Tk.source.end.column - 1, wk.generated.li … [truncated]
-             }
-           }))
-         }
-         isAnnotation() {
-           return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((kk => kk.annotation)))
-         }
-         isInline() {
-           if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
-           let kk = this.mapOpts.annotation;
-           return ("undefined" === typeof kk || !0 === kk) && (!this.previous().length || this.previous().some((kk => kk.inline)))
-         }
-         isMap() {
-           return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
-         }
-         isSourcesContent() {
- ... (38 more removed lines; see GitHub link above)
+               for (const OE of mE) delete uE[OE];
+               const pE = mE.filter((EE => OE.h.givesClaimAt(EE, XE))),
+                 lE = pE.filter((EE => OE.h.isClaimableIn(EE, [])));
+               return {
+                 ...EE,
+                 hasRecord: EE.xp > 0 || Object.keys(EE.unlocks).length > 0,
+                 claims: uE,
+                 unclaimed: pE,
+                 claimable: lE
```

#### 66. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1898-L1902` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2045) · [Before (L1898-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1898-L1902)

```diff
-             }
-           }));
-           else if (this.css) {
-             let kk = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
-             this.map.setSourceContent(kk, this.css)
+             }(mE, lE, CE) : mE
```

#### 67. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1904-L1916` → after: `L2047-L2087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2047-L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2047-L2087) · [Before (L1904-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1904-L1916)

```diff
-         }
-         sourcePath(kk) {
-           return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(kk.source.input.from) : this.toUrl(this.path(kk.source.input.from))
-         }
-         toBase64(kk) {
-           return Buffer ? Buffer.from(kk).toString("base64") : window.btoa(unescape(encodeURIComponent(kk)))
-         }
-         toFileUrl(kk) {
-           let Rk = this.memoizedFileURLs.get(kk);
-           if (Rk) return Rk;
-           if (wk) {
-             let Rk = wk(kk).toString();
-             return this.memoizedFileURLs.set(kk, Rk), Rk
+           return null !== uE && void 0 !== uE && uE.showcase ? {
+             ...UE,
+             showcase: uE.showcase
+           } : UE
+         }), [EE, XE, CE]);
+       if (!mE) return {
+         snapshot: IE,
+         saveShowcase: null,
+         claims: null
+       };
+       const cE = EE => {
+           const mE = UE.current;
+           mE && lE((XE => EE((null === XE || void 0 === XE ? void 0 : XE.over) === mE ? XE : {
+             over: mE,
+             showcase: null,
+             claimed: []
+ ... (25 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1931-L1939` → after: `L2102-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2102-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2102-L2105) · [Before (L1931-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1931-L1939)

```diff
-       if (iR) return fR;
-       iR = 1;
-       let kk = pj();
-       class Rk extends kk {
-         constructor(kk) {
-           super(kk), this.type = "comment"
-         }
-       }
-       return fR = Rk, Rk.default = Rk, fR
+       const [EE, mE] = (0, uE.useState)(pE.C);
+       return (0, uE.useEffect)((() => (0, OE.c)((() => {
+         mE((0, pE.C)())
+       }))), []), EE
```

#### 69. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L1941-L10153` → after: `L2107-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2107-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2107-L2112) · [Before (L1941-L10153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L1941-L10153)

```diff
- 
-     function Xj() {
-       if (sR) return VR;
-       sR = 1;
-       let kk, Rk, jk, rk, {
-           isClean: Yk,
-           my: Qk
-         } = nj(),
-         wk = zj(),
-         Tk = tj(),
-         ck = pj();
- 
-       function yk(kk) {
-         return kk.map((kk => (kk.nodes && (kk.nodes = yk(kk.nodes)), delete kk.source, kk)))
-       }
- 
- ... (8197 more removed lines; see GitHub link above)
+   },
+   44073: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => OE
+     });
+     var uE = XE(86);
```

#### 70. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10156-L10262` → after: `L2115-L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2115-L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2115-L2161) · [Before (L10156-L10262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L10156-L10262)

```diff
-       return kk.type == Fw.IncrementalSnapshot && (kk.data.source == Hw.TouchMove || kk.data.source == Hw.MouseInteraction && kk.data.type == Zw.TouchStart)
-     }
-     class yc {
-       constructor(kk, Rk) {
-         var jk = this;
-         if (Qk(this, "wrapper"), Qk(this, "iframe"), Qk(this, "UNSAFE_replayCanvas", !1), Qk(this, "service"), Qk(this, "speedService"), Qk(this, "config"), Qk(this, "usingVirtualDom", !1), Qk(this, "virtualDom", new qQ), Qk(this, "mouse"), Qk(this, "mouseTail", null), Qk(this, " … [truncated]
-             this.iframe.style.display = "inherit";
-             for (const Rk of [this.mouseTail, this.iframe]) Rk && (Rk.setAttribute("width", String(kk.width)), Rk.setAttribute("height", String(kk.height)))
-           })), Qk(this, "applyEventsSynchronously", (kk => {
-             for (const Rk of kk) {
-               switch (Rk.type) {
-                 case Fw.DomContentLoaded:
-                 case Fw.Load:
-                   continue;
-                 case Fw.FullSnapshot:
-                 case Fw.Meta:
- ... (91 more removed lines; see GitHub link above)
+       let {
+         pages: mE,
+         bodyRef: XE,
+         innerRef: OE,
+         tabsRef: pE,
+         mountedCount: lE,
+         lastMounted: UE,
+         placeFocused: DE
+       } = EE;
+       const qE = (0, uE.useRef)(new Map),
+         [CE, IE] = (0, uE.useState)(null),
+         cE = (0, uE.useRef)(CE),
+         LE = (0, uE.useRef)(0),
+         [ME, eE] = (0, uE.useState)(mE[0]),
+         AE = null !== CE && void 0 !== CE ? CE : mE.includes(ME) ? ME : mE[0],
+         PE = (0, uE.useRef)(DE);
+ ... (31 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10264-L10342` → after: `L2163-L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2163-L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2163-L2190) · [Before (L10264-L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L10264-L10342)

```diff
-         this.config = Object.assign({}, rk, Rk), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(xw.Resize, this.handleResize), this.setupDom();
-         for (const Qk of this.config.plugins || []) Qk.getMirror && Qk.getMirror({
-           nodeMirror: this.mirror
-         });
-         this.emitter.on(xw.Flush, (() => {
-           if (this.usingVirtualDom) {
-             const jk = {
-               mirror: this.mirror,
-               applyCanvas: (kk, Rk, jk) => {
-                 Rc({
-                   event: kk,
-                   mutation: Rk,
-                   target: jk,
-                   imageMap: this.imageMap,
-                   canvasEventMap: this.canvasEventMap,
-                   errorHandler: this.warnCanvasMutationFailed.bind(this)
- ... (63 more removed lines; see GitHub link above)
+       (0, uE.useLayoutEffect)((() => {
+         null === cE.current || mE.includes(cE.current) || bE()
+       })), (0, uE.useLayoutEffect)((() => {
+         const EE = cE.current;
+         null !== EE && (null === UE || mE.indexOf(UE) < mE.indexOf(EE)) && JE(EE)
+       }), [lE]), (0, uE.useEffect)((() => {
+         const EE = new ResizeObserver(TE);
+         return EE.observe(XE.current), EE.observe(OE.current), () => {
+           EE.disconnect()
+         }
+       }), []);
+       const HE = (0, uE.useRef)(new Map);
+       return {
+         lit: AE,
+         held: CE,
+         jumpTo: EE => {
+ ... (12 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10344-L10876` → after: `L2192-L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2192-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2192-L2194) · [Before (L10344-L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L10344-L10876)

```diff
-           initial: "normal",
-           states: {
-             normal: {
-               on: {
-                 FAST_FORWARD: {
-                   target: "skipping",
-                   actions: ["recordSpeed", "setSpeed"]
-                 },
-                 SET_SPEED: {
-                   target: "normal",
-                   actions: ["setSpeed"]
-                 }
-               }
-             },
-             skipping: {
-               on: {
- ... (517 more removed lines; see GitHub link above)
+           onClick: EE => {
+             var mE;
+             null !== (mE = pE.current) && void 0 !== mE && mE.contains(EE.target) || bE()
```

#### 73. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L10878-L11074` → after: `L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2196) · [Before (L10878-L11074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L10878-L11074)

```diff
-           Yk = [],
-           Qk = kk => {
-             var Rk, Qk;
-             if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
-             let wk = jk.JN(kk.parentId);
-             if (!wk) return kk.node.type === Jw.Document ? this.newDocumentQueue.push(kk) : Yk.push(kk);
-             kk.node.isShadow && (dw(wk) || wk.attachShadow({
-               mode: "open"
-             }), wk = wk.shadowRoot);
-             let Tk = null,
-               ck = null;
-             if (kk.previousId && (Tk = jk.JN(kk.previousId)), kk.nextId && (ck = jk.JN(kk.nextId)), (kk => {
-                 let Rk = null;
-                 return kk.nextId && (Rk = jk.JN(kk.nextId)), null !== kk.nextId && void 0 !== kk.nextId && -1 !== kk.nextId && !Rk
-               })(kk)) return Yk.push(kk);
-             if (kk.node.rootId && !jk.JN(kk.node.rootId)) return;
- ... (181 more removed lines; see GitHub link above)
+           onFocus: EE => {
```

#### 74. `bundles/bloxd.io/chunks/js/344.js` (Changed code · before: `L11076-L11239` → after: `L2198-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-0eb14d8d2bb6d31e41aa37e9ddceaeb697447c4475cf408a83e26f02b8c8caa5) · [After (L2198-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/344.js#L2198-L2200) · [Before (L11076-L11239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/344.js#L11076-L11239)

```diff
-             return kk && (null == (Rk = kk.selection) ? void 0 : Rk.addRange(kk.range))
-           }))
-         } catch (Rk) {}
-       }
-       applyStyleSheetMutation(kk) {
-         var Rk;
-         let jk = null;
-         kk.styleId ? jk = this.styleMirror.getStyle(kk.styleId) : kk.id && (jk = (null == (Rk = this.mirror.JN(kk.id)) ? void 0 : Rk.sheet) || null), jk && (kk.source === Hw.StyleSheetRule ? this.applyStyleSheetRule(kk, jk) : kk.source === Hw.StyleDeclaration && this.applyStyleDe … [truncated]
-       }
-       applyStyleSheetRule(kk, Rk) {
-         var jk, rk, Yk, Qk;
-         if (null == (jk = kk.adds) || jk.forEach((kk => {
-             let {
-               rule: jk,
-               index: rk
-             } = kk;
- ... (148 more removed lines; see GitHub link above)
+             const XE = null === cE.current ? null : qE.current.get(cE.current);
+             !XE || XE.contains(EE.target) || null !== (mE = pE.current) && void 0 !== mE && mE.contains(EE.target) || bE()
+           }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/345.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/345.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89)

#### 1. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/345.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/345.js#L4)

```diff
-   43794: (kk, Rk, jk) => {
+   44092: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L8-L45` → after: `L11-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L11-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/345.js#L11-L65) · [Before (L8-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/345.js#L8-L45)

```diff
-     jk(7911), jk(9633), jk(9610);
-     var rk = jk(76),
-       Yk = jk(1528),
-       Qk = jk(7819),
-       wk = jk(1867),
-       Tk = jk(1982),
-       ck = jk(2034),
-       yk = jk(1970),
-       Uk = jk(2061),
-       Ak = jk(9630),
-       Ck = jk(7901),
-       Ek = jk(9643),
-       Gk = jk(1606),
-       Lk = jk(1833),
-       Dk = jk(1454),
-       bk = jk(1383),
- ... (22 more removed lines; see GitHub link above)
+     XE(41524);
+     var uE = XE(86),
+       OE = XE(452),
+       pE = XE(1394),
+       lE = XE(1530),
+       UE = XE(2018),
+       DE = XE(43983),
+       qE = XE(43976),
+       CE = XE(44070),
+       IE = XE(44075),
+       cE = XE(44045),
+       LE = XE(44082),
+       ME = XE(44052),
+       eE = XE(41578),
+       AE = XE(44094),
+       PE = XE(38592),
+ ... (39 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L47-L72` → after: `L67-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L67-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/345.js#L67-L113) · [Before (L47-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/345.js#L47-L72)

```diff
-       return jk
-     }
-     var zk = jk(1413);
-     const Fk = 40,
-       Hk = (0, rk.memo)((function(kk) {
-         let {
-           name: Rk,
-           assets: jk,
-           picked: rk,
-           onPick: Yk
-         } = kk;
-         const Qk = (0, Ik.h)(Rk) ? ak(Rk) : Rk;
-         return (0, zk.jsx)("button", {
-           type: "button",
-           className: Bk()("CreatorProductIconTile", {
-             CreatorProductIconTilePicked: rk
- ... (10 more removed lines; see GitHub link above)
+     };
+ 
+     function bE() {
+       const EE = (0, qE.g)(),
+         mE = !0 === EE.hidden;
+       (0, uE.useEffect)((() => {
+         mE && pE.f.openPage(OE.o.SETTINGS)
+       }), [mE]);
+       const XE = (0, qE.h)(),
+         lE = (0, LE.d)(),
+         [DE] = (0, uE.useState)(AE.f);
+       (0, uE.useEffect)((() => {
+         (0, UE.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, AE.b)()
+       }), []);
+ ... (31 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L75-L100` → after: `L116-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L116-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/345.js#L116-L142) · [Before (L75-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/345.js#L75-L100)

```diff
-       }));
- 
-     function Zk(kk) {
-       let {
-         names: Rk,
-         assets: jk,
-         picked: rk,
-         onPick: Yk
-       } = kk;
-       const Qk = (0, Sk.b)();
-       return (0, zk.jsx)("div", {
-         className: "CreatorProductIconGrid",
-         children: (Qk ? Rk : Rk.slice(0, Fk)).map((kk => (0, zk.jsx)(Hk, {
-           name: kk,
-           assets: jk,
-           picked: kk === rk,
- ... (10 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function hE(EE) {
+       let {
+         children: mE
+       } = EE;
+       const {
+         hidden: XE
+       } = (0, qE.g)();
+       return !0 === XE ? null : (0, oE.jsx)(oE.Fragment, {
+         children: mE
+       })
+     }
+     async function jE(EE) {
+       if (!DE.achievementClientState.setShowcase(EE)) throw new Error("The showcase request wasn't sent")
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L104-L295` → after: `L146-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L146-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/345.js#L146-L171) · [Before (L104-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/345.js#L104-L295)

```diff
-       } = (0, Yk.D)(), [Tk, ck] = (0, rk.useState)((() => (0, Ik.h)(Rk) ? "symbols" : "items")), [yk, Uk] = (0, rk.useState)(""), Ak = function(kk) {
-         return ak(kk.toLowerCase()).replace(/\s+/g, " ").trim()
-       }(yk), Ck = "" !== Ak, {
-         shown: Ek,
-         total: Gk
-       } = (0, rk.useMemo)((() => function(kk, Rk) {
-         if ("" === Rk) {
-           const Rk = "items" === kk ? (0, Ik.c)() : nk.f;
-           return {
-             shown: "items" === kk ? Rk.slice(0, Kk) : Rk,
-             total: Rk.length
-           }
-         }
-         const jk = pk((0, Ik.c)(), Rk),
-           rk = pk(nk.f, Rk),
-           Yk = [];
- ... (176 more removed lines; see GitHub link above)
+       } = (0, lE.F)(), ME = {
+         claims: OE,
+         saveShowcase: uE,
+         rarities: (0, qE.d)(),
+         friends: pE
+       };
+       return (0, oE.jsx)(PE.b, {
+         className: "AchievementsMenu",
+         children: (0, oE.jsxs)("div", {
+           className: "AchievementsMenuInner",
+           children: [(0, oE.jsxs)("div", {
+             className: "AchievementsMenuHeader",
+             children: [(0, oE.jsx)(cE.b, {
+               level: mE.level,
+               wide: !0
+             }), OE && (0, oE.jsx)(IE.c, {
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L297-L418` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/345.js#L173-L177) · [Before (L297-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/345.js#L297-L418)

```diff
-           }), (0, zk.jsx)(xk.e, {
-             label: bk("creatorMonetise:nameLabel"),
-             problem: Ak("name"),
-             children: (0, zk.jsx)(lk.d, {
-               className: "CreatorProductEditorInput",
-               defaultValue: Qk.name,
-               maxLength: Ek.n,
-               placeholderText: bk(`creatorMonetise:namePlaceholder_${Rk}`),
-               onValueChange: kk => {
-                 if (!ck) return void Ck({
-                   name: kk
-                 });
-                 const Rk = (0, Xk.t)(kk);
-                 Bk.current && (Bk.current.value = Rk), Ck({
-                   name: kk,
-                   sku: Rk
- ... (106 more removed lines; see GitHub link above)
+           }), (0, oE.jsx)(CE.b, {
+             snapshot: mE,
+             context: ME,
+             openOnKey: UE,
+             tabsInMenuBar: DE
```

#### 7. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L423-L743` → after: `L182-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L182-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/345.js#L182-L197) · [Before (L423-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/345.js#L423-L743)

```diff
-     var Wk = jk(9864),
-       Ok = jk(9635);
- 
-     function Mk(kk) {
-       let {
-         kind: Rk,
-         game: jk,
-         product: Qk,
-         assets: wk,
-         onSaved: Tk,
-         close: ck
-       } = kk;
-       const {
-         t: yk
-       } = (0, Yk.D)(), {
-         userContext: Uk
- ... (305 more removed lines; see GitHub link above)
+   },
+   44094: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => UE,
+       f: () => lE,
+       g: () => pE
+     });
+     const uE = 5e3;
+     let OE = null;
+ 
+     function pE(EE) {
+       OE = {
+         key: EE,
+         atMs: performance.now()
+       }
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/345.js` (Changed code · before: `L746-L888` → after: `L200-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-80fb29adb62fd573169bb0b4981e4223d59afc3f2c76f171b684003c8d192d89) · [After (L200-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/345.js#L200-L204) · [Before (L746-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/345.js#L746-L888)

```diff
-       const {
-         t: kk
-       } = (0, Yk.D)();
-       return (0, zk.jsxs)("div", {
-         className: "StudioGameMonetiseEnable",
-         children: [(0, zk.jsx)("p", {
-           children: kk("creatorMonetise:enableLine")
-         }), (0, zk.jsxs)(yk.j, {
-           to: Uk.q.monetise,
-           children: [(0, zk.jsx)(wk.e, {
-             name: "sparkle"
-           }), kk("creatorMonetise:enableButton")]
-         })]
-       })
-     }
- 
- ... (127 more removed lines; see GitHub link above)
+       return OE && performance.now() - OE.atMs < uE ? OE.key : null
+     }
+ 
+     function UE() {
+       OE = null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/346.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/346.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a)

#### 1. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/346.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/346.js#L5)

```diff
-   43808: (kk, Rk, jk) => {
+   44098: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L7-L24` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/346.js#L6) · [Before (L7-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/346.js#L7-L24)

```diff
-       FirebaseError: () => rk.c,
-       SDK_VERSION: () => rk.e,
-       _DEFAULT_ENTRY_NAME: () => rk.i,
-       Rm: () => rk.j,
-       _addOrOverwriteComponent: () => rk.k,
-       _apps: () => rk.o,
-       _clearComponents: () => rk.s,
-       _components: () => rk.t,
-       _getProvider: () => rk.u,
-       _registerComponent: () => rk.w,
-       _removeServiceInstance: () => rk.z,
-       deleteApp: () => rk.D,
-       getApp: () => rk.L,
-       getApps: () => rk.H,
-       initializeApp: () => rk.N,
-       onLog: () => rk.Q,
- ... (2 more removed lines; see GitHub link above)
+       BloxdInformation: () => LE
```

#### 3. `bundles/bloxd.io/chunks/js/346.js` (Changed code · before: `L26-L27` → after: `L8-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-4ff74bb6b314301b2e43d205ed4fa9ab3a4344d7c9869fda1d4f7b00d5f8eb7a) · [After (L8-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/346.js#L8-L152) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/346.js#L26-L27)

```diff
-     var rk = jk(43810);
-     (0, rk.T)("firebase", "9.23.0", "app")
+     var uE = XE(1530),
+       OE = XE(86),
+       pE = XE(129),
+       lE = XE(1991),
+       UE = XE(848),
+       DE = XE(1897),
+       qE = XE(1412);
+     const CE = (0, OE.lazy)((() => Promise.all([XE.e(178), XE.e(700)]).then((() => XE(10019))))),
+       IE = (0, OE.lazy)((() => XE.e(181).then((() => XE(10036)))));
+ 
+     function cE() {
+       return (0, qE.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, qE.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (129 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/347.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/347.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373)

#### 1. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/347.js#L4-L7) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/347.js#L5-L30)

```diff
-   43824: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       A: () => Ak,
-       E: () => Uk,
-       G: () => Ck,
-       H: () => ik,
-       K: () => Gk,
-       L: () => Dk,
-       M: () => Kk,
-       O: () => Bk,
-       P: () => Ik,
-       R: () => Lk,
-       T: () => bk,
-       U: () => Fk,
-       V: () => zk,
-       X: () => dk,
- ... (10 more removed lines; see GitHub link above)
+   44107: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       blankPhotoCode: () => DE,
+       reportBlankPhoto: () => qE
```

#### 2. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L32-L195` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/347.js#L9-L16) · [Before (L32-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/347.js#L32-L195)

```diff
-     const rk = function(kk) {
-         const Rk = [];
-         let jk = 0;
-         for (let rk = 0; rk < kk.length; rk++) {
-           let Yk = kk.charCodeAt(rk);
-           Yk < 128 ? Rk[jk++] = Yk : Yk < 2048 ? (Rk[jk++] = Yk >> 6 | 192, Rk[jk++] = 63 & Yk | 128) : 55296 === (64512 & Yk) && rk + 1 < kk.length && 56320 === (64512 & kk.charCodeAt(rk + 1)) ? (Yk = 65536 + ((1023 & Yk) << 10) + (1023 & kk.charCodeAt(++rk)), Rk[jk++] = Yk >> 1 … [truncated]
-         }
-         return Rk
-       },
-       Yk = {
-         byteToCharMap_: null,
-         charToByteMap_: null,
-         byteToCharMapWebSafe_: null,
-         charToByteMapWebSafe_: null,
-         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
-         get ENCODED_VALS() {
- ... (148 more removed lines; see GitHub link above)
+     var uE = XE(2433),
+       OE = XE(1661),
+       pE = XE(129),
+       lE = XE(992),
+       UE = XE(6894);
+ 
+     function DE(EE, mE, XE, uE, OE) {
+       return `${EE}-${mE}-${null===XE?"noloss":XE>=uE?"loss_photo":`loss_${(0,UE.h)(uE-XE)}`}-${OE}`
```

#### 3. `bundles/bloxd.io/chunks/js/347.js` (Changed code · before: `L198-L1232` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-26788d97da8265a9255c26a1a9ba15d715f270f88e9e471beca4095ea1de4373) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/347.js#L19-L24) · [Before (L198-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/347.js#L198-L1232)

```diff
-     function Gk() {
-       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
-     }
- 
-     function Lk() {
-       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Gk())
-     }
- 
-     function Dk() {
-       const kk = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
-       return "object" === typeof kk && void 0 !== kk.id
-     }
- 
-     function bk() {
-       return "object" === typeof navigator && "ReactNative" === navigator.product
-     }
- ... (1019 more removed lines; see GitHub link above)
+     function qE(EE, mE, XE, UE) {
+       var qE, CE;
+       const IE = (0, pE.getOperatingSystem)(),
+         cE = "ios" === IE ? `ios_${(0,lE.c)()}` : IE,
+         LE = DE(null !== (qE = null === (CE = (0, OE.fb)().gameRender()) || void 0 === CE ? void 0 : CE.renderer) && void 0 !== qE ? qE : "unknown", cE, UE, XE, mE);
+       (0, uE.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${EE} times on ${(0,pE.getBrowserName)()}, then ${mE}`), LE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/348.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/348.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25)

#### 1. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L5` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L4) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L5)

```diff
-   43833: (kk, Rk, jk) => {
+   44749: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L7-L18` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L6-L12) · [Before (L7-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L7-L18)

```diff
-       getAnalytics: () => hR,
-       getGoogleAnalyticsClientId: () => OR,
-       initializeAnalytics: () => gR,
-       isSupported: () => eR,
-       logEvent: () => rj,
-       setAnalyticsCollectionEnabled: () => Rj,
-       setConsent: () => Yj,
-       setCurrentScreen: () => WR,
-       setDefaultEventParameters: () => jj,
-       setUserId: () => MR,
-       setUserProperties: () => kj,
-       settings: () => PR
+       RESET_AFTER_PICK_MS: () => bE,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => eE,
+       chromiumMajorOf: () => oE,
+       pageGpuClass: () => JE,
+       resetStaleWebGpuOff: () => yE,
+       scheduleWebGpuOffReset: () => hE,
+       webGpuOffResetSkip: () => PE
```

#### 3. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L20-L37` → after: `L14-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L14-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L14-L39) · [Before (L20-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L20-L37)

```diff
-     var rk = jk(43810),
-       Yk = jk(43828),
-       Qk = jk(43824),
-       wk = jk(43818);
-     let Tk, ck;
-     const yk = new WeakMap,
-       Uk = new WeakMap,
-       Ak = new WeakMap,
-       Ck = new WeakMap,
-       Ek = new WeakMap;
-     let Gk = {
-       get(kk, Rk, jk) {
-         if (kk instanceof IDBTransaction) {
-           if ("done" === Rk) return Uk.get(kk);
-           if ("objectStoreNames" === Rk) return kk.objectStoreNames || Ak.get(kk);
-           if ("store" === Rk) return jk.objectStoreNames[1] ? void 0 : jk.objectStore(jk.objectStoreNames[0])
- ... (2 more removed lines; see GitHub link above)
+     var uE = XE(452),
+       OE = XE(2280),
+       pE = XE(974),
+       lE = XE(129),
+       UE = XE(848),
+       DE = XE(817),
+       qE = XE(826),
+       CE = XE(51),
+       IE = XE(803),
+       cE = XE(1081),
+       LE = XE(1074),
+       ME = XE(41268);
+     const eE = {
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L39-L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L41) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L39-L41)

```diff
-       set: (kk, Rk, jk) => (kk[Rk] = jk, !0),
-       has: (kk, Rk) => kk instanceof IDBTransaction && ("done" === Rk || "store" === Rk) || Rk in kk
-     };
+       AE = 134;
```

#### 5. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L44-L53` → after: `L44-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L44-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L44-L50) · [Before (L44-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L44-L53)

```diff
-       return kk !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ck || (ck = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(kk) ? function() {
-         for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
-         return kk.apply(Bk(this), jk), bk(yk.get(this))
-       } : function() {
-         for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
-         return bk(kk.apply(Bk(this), jk))
-       } : function(Rk) {
-         for (var jk = arguments.length, rk = new Array(jk > 1 ? jk - 1 : 0), Yk = 1; Yk < jk; Yk++) rk[Yk - 1] = arguments[Yk];
-         const Qk = kk.call(Bk(this), Rk, ...rk);
-         return Ak.set(Qk, Rk.sort ? Rk.sort() : [Rk]), bk(Qk)
+       if (EE.override()) return "override";
+       if (EE.heldBack()) return "webgl_holdback";
+       const mE = EE.os();
+       if ("ios" === mE) return "ios";
+       if ("windows" === mE) {
+         const mE = EE.chromiumMajor();
+         if (null !== mE && mE <= AE) return "win_old_chromium"
```

#### 6. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L55-L178` → after: `L52-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L52-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L52-L69) · [Before (L55-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L55-L178)

```diff
-     }
- 
-     function Dk(kk) {
-       return "function" === typeof kk ? Lk(kk) : (kk instanceof IDBTransaction && function(kk) {
-         if (Uk.has(kk)) return;
-         const Rk = new Promise(((Rk, jk) => {
-           const rk = () => {
-               kk.removeEventListener("complete", Yk), kk.removeEventListener("error", Qk), kk.removeEventListener("abort", Qk)
-             },
-             Yk = () => {
-               Rk(), rk()
-             },
-             Qk = () => {
-               jk(kk.error || new DOMException("AbortError", "AbortError")), rk()
-             };
-           kk.addEventListener("complete", Yk), kk.addEventListener("error", Qk), kk.addEventListener("abort", Qk)
- ... (108 more removed lines; see GitHub link above)
+       if (!0 === EE.stored(IE.J)) return "intel_gen9";
+       const XE = EE.stored(IE.K);
+       if (!0 === XE || EE.oldIntelSeen()) return "old_intel";
+       const uE = EE.stored(IE.F);
+       if ("string" === typeof uE || !0 === uE) return "gpu_class_verdict";
+       if (!0 === EE.stored(IE.Q)) return "webgl_family";
+       const OE = EE.gpuClass();
+       if (null === OE) return "unknown";
+       if (ME.i.has(OE) || "android_qualcomm" === OE && EE.androidApp()) return "xU";
+       if ("windows_intel_unknown" === OE && !1 !== XE) return "windows_intel_unprobed";
+       if ("windows" === mE && ("other" === OE || "windows_amd" === OE)) {
+         const mE = EE.gpuNames();
+         if (null === mE) return "unknown";
+         if ("other" === OE && "qualcomm" === (0, lE.normaliseGpuVendor)(mE.vendor)) return "windows_qualcomm";
+         const XE = (0, pE.o)(mE.renderer);
+         if ("windows_amd" === OE && void 0 !== XE && ME.f.has(XE)) return "vega_igpu"
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L182-L213` → after: `L73-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L73-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L73-L81) · [Before (L182-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L182-L213)

```diff
-       let {
-         refreshToken: jk
-       } = Rk;
-       const rk = Jk(kk);
-       return rk.append("Authorization", function(kk) {
-         return `${pk} ${kk}`
-       }(jk)), rk
-     }
-     async function vk(kk) {
-       const Rk = await kk();
-       return Rk.status >= 500 && Rk.status < 600 ? kk() : Rk
-     }
- 
-     function fk(kk) {
-       return new Promise((Rk => {
-         setTimeout(Rk, kk)
- ... (16 more removed lines; see GitHub link above)
+       const XE = null === mE || void 0 === mE ? void 0 : mE.find((EE => {
+         let {
+           brand: mE
+         } = EE;
+         return "Chromium" === mE
+       }));
+       if (void 0 !== XE) {
+         const EE = Number.parseInt(XE.version, 10);
+         return Number.isFinite(EE) ? EE : null
```

#### 8. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L215-L245` → after: `L83-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L83-L85) · [Before (L215-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L215-L245)

```diff
-     }
- 
-     function sk(kk) {
-       return `${kk.appName}!${kk.appId}`
-     }
-     const uk = new Map;
- 
-     function Pk(kk, Rk) {
-       const jk = sk(kk);
-       mk(jk, Rk),
-         function(kk, Rk) {
-           const jk = gk();
-           jk && jk.postMessage({
-             key: kk,
-             fid: Rk
-           });
- ... (15 more removed lines; see GitHub link above)
+       if (/\b(Firefox|FxiOS|Edge)\//.test(EE)) return null;
+       const uE = /\bChrome\/(\d+)/.exec(EE);
+       return null === uE ? null : Number.parseInt(uE[1], 10)
```

#### 9. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L249` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L89-L91) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L249)

```diff
-       0 === uk.size && hk && (hk.close(), hk = null)
+       var EE;
+       const mE = (0, DE.j)();
+       return "windows" === (0, lE.getOperatingSystem)() ? null === mE ? null : (0, pE.s)(mE) : (0, pE.p)(null !== (EE = null === mE || void 0 === mE ? void 0 : mE.vendor) && void 0 !== EE ? EE : "")
```

#### 10. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L251-L252` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L93) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L251-L252)

```diff
-     const Wk = "firebase-installations-store";
-     let Ok = null;
+     const TE = 2592e6;
```

#### 11. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L255-L271` → after: `L96-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L96-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L96-L128) · [Before (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L255-L271)

```diff
-       return Ok || (Ok = function(kk, Rk) {
-         let {
-           blocked: jk,
-           upgrade: rk,
-           blocking: Yk,
-           terminated: Qk
-         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         const wk = indexedDB.open(kk, Rk),
-           Tk = bk(wk);
-         return rk && wk.addEventListener("upgradeneeded", (kk => {
-           rk(bk(wk.result), kk.oldVersion, kk.newVersion, bk(wk.transaction))
-         })), jk && wk.addEventListener("blocked", (() => jk())), Tk.then((kk => {
-           Qk && kk.addEventListener("close", (() => Qk())), Yk && kk.addEventListener("versionchange", (() => Yk()))
-         })).catch((() => {})), Tk
-       }("firebase-installations-database", 1, {
-         upgrade: (kk, Rk) => {
- ... (1 more removed lines; see GitHub link above)
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           override: () => null !== (0, ME.Q)(),
+           heldBack: () => cE.f,
+           os: lE.getOperatingSystem,
+           chromiumMajor: () => {
+             var EE;
+             const mE = null === (EE = navigator.userAgentData) || void 0 === EE ? void 0 : EE.brands;
+             return oE(navigator.userAgent, mE)
+           },
+           stored: EE => CE.f.getItem(EE),
+           oldIntelSeen: qE.q,
+           gpuClass: JE,
+           androidApp: () => "mobileAndroid" === UE.siteUsed,
+           gpuNames: DE.j
+         },
+         mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L273-L432` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L130-L132) · [Before (L273-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L273-L432)

```diff
-       })), Ok
-     }
-     async function kR(kk, Rk) {
-       const jk = sk(kk),
-         rk = (await Mk()).transaction(Wk, "readwrite"),
-         Yk = rk.objectStore(Wk),
-         Qk = await Yk.get(jk);
-       return await Yk.put(Rk, jk), await rk.done, Qk && Qk.fid === Rk.fid || Pk(kk, Rk.fid), Rk
-     }
-     async function RR(kk) {
-       const Rk = sk(kk),
-         jk = (await Mk()).transaction(Wk, "readwrite");
-       await jk.objectStore(Wk).delete(Rk), await jk.done
-     }
-     async function jR(kk, Rk) {
-       const jk = sk(kk),
- ... (144 more removed lines; see GitHub link above)
+         if ("unknown" === mE) return mE;
+         if (null !== mE) return eE[mE];
+         CE.f.removeItem(uE.Sc), (0, LE.c)()
```

#### 13. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L435-L449` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L135-L138) · [Before (L435-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L435-L449)

```diff
-           installation: {
-             sdkVersion: ak,
-             appId: jk.appId
-           }
-         },
-         ck = {
-           method: "POST",
-           headers: Qk,
-           body: JSON.stringify(Tk)
-         },
-         yk = await vk((() => fetch(Yk, ck)));
-       if (yk.ok) {
-         return Xk(await yk.json())
-       }
-       throw await xk("Generate Auth Token", yk)
+         at: mE,
+         reset: OE
+       };
+       return CE.f.setItem(uE.Wc, pE), OE ? "reset" : null
```

#### 14. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L451-L915` → after: `L140-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L140-L141) · [Before (L451-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L451-L915)

```diff
-     async function cR(kk) {
-       let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const rk = await jR(kk.appConfig, (rk => {
-         if (!UR(rk)) throw Hk.create("not-registered");
-         const Yk = rk.authToken;
-         if (!jk && function(kk) {
-             return 2 === kk.requestStatus && ! function(kk) {
-               const Rk = Date.now();
-               return Rk < kk.creationTime || kk.creationTime + kk.expiresIn < Rk + zk
-             }(kk)
-           }(Yk)) return rk;
-         if (1 === Yk.requestStatus) return Rk = async function(kk, Rk) {
-           let jk = await yR(kk.appConfig);
-           for (; 1 === jk.authToken.requestStatus;) await fk(100), jk = await yR(kk.appConfig);
-           const rk = jk.authToken;
-           return 0 === rk.requestStatus ? cR(kk, Rk) : rk
- ... (449 more removed lines; see GitHub link above)
+     const bE = 2e4;
+     let HE = !1;
```

#### 15. `bundles/bloxd.io/chunks/js/348.js` (Changed code · before: `L918-L921` → after: `L144-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-5d90229b4a893f9ab14108ea52b14ae2763dc7197cc4b3f8110b144e302e2d25) · [After (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/348.js#L144-L154) · [Before (L918-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/348.js#L918-L921)

```diff
-       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rk.L)();
-       kk = (0, Qk.H)(kk);
-       const Rk = (0, rk.u)(kk, DR);
-       return Rk.isInitialized() ? Rk.getImmediate() : gR(kk)
+       HE || (HE = !0, setTimeout((() => {
+         try {
+           const EE = yE();
+           null !== EE && (0, OE.g)({
+             id: "device.webgpu_off_reset",
+             value: EE
+           })
+         } catch (EE) {
+           console.error("The WebGPU setting's off reset failed", EE)
+         }
+       }), bE))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/349.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/349.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1)

#### 1. `bundles/bloxd.io/chunks/js/349.js` (Changed code · before: `L5-L4026` → after: `L4-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-88fc4929e42a362f5f3fb9288f4d60c1b80133377ee1a275763dd1b8c5020bd1) · [After (L4-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/349.js#L4-L68) · [Before (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/349.js#L5-L4026)

```diff
-     43840: (kk, Rk, jk) => {
-         jk.r(Rk), jk.d(Rk, {
-           ActionCodeOperation: () => Ck,
-           ActionCodeURL: () => OR,
-           AuthCredential: () => vR,
-           AuthErrorCodes: () => bk,
-           EmailAuthCredential: () => mR,
-           EmailAuthProvider: () => kj,
-           FacebookAuthProvider: () => Yj,
-           FactorId: () => ck,
-           GithubAuthProvider: () => wj,
-           GoogleAuthProvider: () => Qj,
-           OAuthCredential: () => gR,
-           OAuthProvider: () => rj,
-           OperationType: () => Ak,
-           PhoneAuthCredential: () => WR,
- ... (4006 more removed lines; see GitHub link above)
+   53621: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       default: () => uE
+     });
+     const uE = {
+       welcome: XE.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: XE.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: XE.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: XE.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: XE.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: XE.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: XE.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: XE.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: XE.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: XE.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: XE.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/350.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/350.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea)

#### 1. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L4)

```diff
-   43844: (kk, Rk, jk) => {
+   53982: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L6-L9)

```diff
-       VenatusHashedEmailId: () => Ak,
-       hashEmailForVenatus: () => Uk,
-       normaliseEmailForVenatus: () => yk,
-       startVenatusHashedEmailId: () => Ck
+       default: () => Ou
```

#### 3. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L11-L16` → after: `L8-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L8-L72) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L11-L16)

```diff
-     var rk = jk(1094),
-       Yk = jk(1220),
-       Qk = jk(1787),
-       wk = jk(6239),
-       Tk = jk(29),
-       ck = jk(1463);
+     var uE = XE(53986),
+       OE = XE(54032),
+       pE = XE(54034),
+       lE = XE(86),
+       UE = XE(105),
+       DE = XE(54054),
+       qE = XE(54063),
+       CE = XE(7807),
+       IE = XE(54067),
+       cE = XE(2599),
+       LE = XE(54076),
+       ME = XE(54087),
+       eE = XE.n(ME),
+       AE = XE(54040),
+       PE = XE(54045),
+       oE = XE(2001),
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L18-L21` → after: `L74-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L74-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L74-L116) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L18-L21)

```diff
-     function yk(kk) {
-       const Rk = kk.trim().toLowerCase(),
-         jk = Rk.lastIndexOf("@");
-       return "gmail.com" !== Rk.slice(jk + 1) ? Rk : `${Rk.slice(0,jk).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     function YE(EE, mE) {
+       const XE = [],
+         uE = [];
+       for (const [, lE] of EE) {
+         const EE = mE - lE.lastMoved < wE;
+         if (XE.push({
+             pos: lE.head,
+             decoration: SE.b.widget({
+               widget: new VE(lE.colour, lE.playerName, EE),
+               side: 1
+             })
+           }), lE.anchor !== lE.head) {
+           const EE = Math.min(lE.anchor, lE.head),
+             mE = Math.max(lE.anchor, lE.head);
+           uE.push({
+             from: EE,
+ ... (27 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L23-L25` → after: `L118-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L118-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L118-L176) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L23-L25)

```diff
-     async function Uk(kk) {
-       const Rk = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(yk(kk)));
-       return (0, wk.k)(new Uint8Array(Rk))
+     const kE = QE.I.define({
+       create: () => ({
+         cursors: new Map,
+         DX: SE.b.none
+       }),
+       update(EE, mE) {
+         let XE = EE.cursors,
+           uE = !1;
+         if (mE.docChanged) {
+           const EE = new Map;
+           for (const [uE, OE] of XE) EE.set(uE, {
+             ...OE,
+             anchor: mE.changes.mapPos(OE.anchor, 1),
+             head: mE.changes.mapPos(OE.head, 1)
+           });
+           XE = EE, uE = !0
+ ... (43 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L27-L29` → after: `L178-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L178-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L178-L284) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L27-L29)

```diff
-     class Ak {
-       constructor(kk, Rk, jk) {
-         this.firebaseSdk = kk, this.setHashedEmail = Rk, this.clearHashedEmail = jk, this.sentHash = null, this.latestUpdate = 0
+     const mm = QE.H.define(),
+       Xm = ["CodeLineFlash", "CodeLineFlashAgain"].map((EE => SE.b.line({
+         class: "CodeLineFlash",
+         attributes: {
+           style: `animation: ${EE} 1500ms ease-out`
+         }
+       }))),
+       um = [QE.I.define({
+         create: () => SE.b.none,
+         update(EE, mE) {
+           let XE = EE.map(mE.changes);
+           for (const uE of mE.effects)
+             if (uE.is(mm)) {
+               const EE = Xm[XE.iter().value === Xm[0] ? 1 : 0];
+               XE = null === uE.value ? SE.b.none : SE.b.set(EE.range(uE.value))
+             } return XE
+ ... (91 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L31-L35` → after: `L286-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L286-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L286-L352) · [Before (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L31-L35)

```diff
-       async onLogin(kk) {
-         const Rk = ++this.latestUpdate,
-           jk = (0, rk.g)(Yk.m, kk) ? await this.emailOf(kk) : null,
-           Qk = null === jk ? null : await Uk(jk);
-         Rk === this.latestUpdate && Qk !== this.sentHash && (this.sentHash = Qk, null === Qk ? this.clearHashedEmail() : this.setHashedEmail(Qk))
+     }
+     var lm = XE(5388),
+       Um = XE(1530);
+ 
+     function Dm(EE, mE) {
+       const {
+         t: XE
+       } = (0, Um.F)();
+       (0, HE.c)("CodeEditorInsertText", (uE => {
+         let {
+           text: OE,
+           focus: pE
+         } = uE;
+         const lE = EE.current,
+           UE = null !== lE && void 0 !== lE && lE.dom.isConnected ? function(EE, mE) {
+             if (!Em(EE)) return null;
+ ... (51 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L37-L40` → after: `L354-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L354-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L354-L376) · [Before (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L37-L40)

```diff
-       async emailOf(kk) {
-         var Rk, jk;
-         const rk = null !== (Rk = await (null === (jk = await this.firebaseSdk()) || void 0 === jk ? void 0 : jk.getCurrentUserEmail(kk))) && void 0 !== Rk ? Rk : null;
-         return null === rk && console.warn(`AD: The ${kk} login has no email to hash for Venatus`), rk
+       if ("FunctionDeclaration" === EE.name || "VariableDeclaration" === EE.name) return EE.getChildren("VariableDefinition");
+       const OE = "ExpressionStatement" === EE.name ? null === (XE = EE.getChild("AssignmentExpression")) || void 0 === XE ? void 0 : XE.firstChild : null;
+       return "VariableName" === (null === OE || void 0 === OE ? void 0 : OE.name) ? [OE] : "MemberExpression" === (null === OE || void 0 === OE ? void 0 : OE.name) && "globalThis." === mE(OE.from, OE.from + 11) && OE.lastChild ? [OE.lastChild] : []
+     }
+     var Im = XE(42089);
+     const cm = 3e3;
+ 
+     function Lm(EE) {
+       return EE >= 10 ? 5 * Math.round(EE / 5) : Math.max(1, Math.round(EE))
+     }
+ 
+     function Mm(EE) {
+       return EE < 10 ? Math.round(10 * EE) / 10 : EE < 1e3 ? Math.round(EE) : 100 * Math.round(EE / 100)
+     }
+ 
+     function em(EE) {
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L45-L51` → after: `L387-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L387-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L387-L535) · [Before (L45-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L45-L51)

```diff
-       const kk = new Ak((() => Qk.bloxdSdkManager.firebase()), (kk => {
-           window.__VM.push(((Rk, jk) => {
-             jk.Instances.userIdentityManager.setUserHashedUserEmail(kk), console.log("AD: Gave Venatus the hashed email ID", kk)
-           }))
-         }), (() => {
-           window.__VM.push(((kk, Rk) => {
-             Rk.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+       return Pm.c.get().getCurrentLanguageCode() === Pm.b.ENGLISH ? Am.m : new Map
+     }
+ 
+     function Tm(EE, mE) {
+       let {
+         agoMs: XE
+       } = EE;
+       if (null === XE || XE < 1e3) return mE("codeEditorWhatRan:justNow");
+       const {
+         unit: uE,
+         count: OE
+       } = em(XE);
+       return mE("s" === uE ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
+         count: String(OE)
+       })
+     }
+ ... (133 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L53` → after: `L537-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L537-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L537-L1012) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L53)

```diff
-         })),
+         }
+         destroy() {
+           this.unsubscribe(), window.clearInterval(this.clock)
+         }
+       })
+     }
+     class Bm extends SE.o {
+       constructor(EE, mE) {
+         super(), this.text = EE, this.className = mE
+       }
+       eq(EE) {
+         return EE.text === this.text && EE.className === this.className
+       }
+       toDOM() {
+         const EE = document.createElement("span");
+         return EE.className = this.className, EE.textContent = this.text, EE
+ ... (460 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L55-L56` → after: `L1014-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1014-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L1014-L1271) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L55-L56)

```diff
-           kk.onLogin(Rk.type).catch((kk => {
-             console.error("AD: Failed to give Venatus the hashed email ID:", kk)
+           const mE = UE.get(EE.line);
+           UE.set(EE.line, mE ? function(EE, mE) {
+             const [XE, uE] = AX(mE) > AX(EE) || AX(mE) === AX(EE) && mE.lastAt >= EE.lastAt ? [mE, EE] : [EE, mE];
+             return {
+               ...XE,
+               count: XE.kind === uE.kind ? XE.count + uE.count : XE.count,
+               lastAt: Math.max(XE.lastAt, uE.lastAt),
+               entryIds: [...XE.entryIds, ...uE.entryIds]
+             }
+           }(mE, EE) : EE)
+         };
+       let qE;
+       for (const CE of function(EE) {
+           const mE = LX(EE);
+           return EE.entries.filter((EE => EE.runId === mE))
+         }(EE)) {
+ ... (242 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/350.js` (Changed code · before: `L59-L60` → after: `L1332-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2ceaR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-e911e7391a468a17978444522eedf470b66ad5dbeba40cabf6495832ff9e2cea) · [After (L1332-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/350.js#L1332-L2088) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/350.js#L59-L60)

```diff
-         jk = ck.userContextManager.peekCurrentUserContext();
-       null !== jk && Rk(jk), Tk.l.subscribe("userContextUpdated", Rk)
+         initialSpacer: () => new iX(null),
+         domEventHandlers: {
+           mousedown: (EE, mE, XE) => {
+             const uE = ((EE, mE) => {
+               const {
+                 placed: XE,
+                 openLine: uE
+               } = EE.state.field(pE), OE = XE.find((EE => EE.lineNow === mE));
+               return !!OE && (EE.dispatch({
+                 effects: jX.of(uE === OE.line ? null : OE.line)
+               }), !0)
+             })(EE, EE.state.doc.lineAt(mE.from).number);
+             return uE && XE.preventDefault(), uE
+           }
+         }
+       })]
+ ... (741 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/351.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/351.js` (85 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df)

#### 1. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L4)

```diff
-   43858: (kk, Rk, jk) => {
+   53986: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L6-L116` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L6-L9) · [Before (L6-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L6-L116)

```diff
-       $: () => kj,
-       $d: () => ck,
-       $e: () => hj,
-       A: () => hR,
-       Ab: () => fk,
-       Ae: () => lk,
-       Bb: () => rj,
-       Bc: () => yk,
-       Bd: () => Gk,
-       Bf: () => aj,
-       C: () => Ck,
-       Cg: () => Ej,
-       D: () => QR,
-       Dc: () => PR,
-       De: () => Ak,
-       Eb: () => jj,
- ... (95 more removed lines; see GitHub link above)
+       c: () => Bm,
+       f: () => hm,
+       j: () => om,
+       m: () => DE,
```

#### 3. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L118-L144` → after: `L11-L12228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L11-L12228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L11-L12228) · [Before (L118-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L118-L144)

```diff
-       qc: () => Zk,
-       qe: () => iR,
-       qf: () => Vj,
-       rb: () => vk,
-       rc: () => wR,
-       s: () => VR,
-       se: () => RR,
-       sf: () => ij,
-       sg: () => nj,
-       tc: () => Bk,
-       td: () => Dk,
-       tf: () => cr,
-       u: () => uR,
-       ub: () => Yj,
-       uc: () => Ik,
-       ug: () => lj,
- ... (11 more removed lines; see GitHub link above)
+       r: () => qE,
+       s: () => cm
+     });
+     var uE = XE(53995),
+       OE = XE(54004),
+       pE = XE(54020);
+     class lE {
+       constructor(EE, mE, XE, uE) {
+         this.state = EE, this.pos = mE, this.explicit = XE, this.view = uE, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(EE) {
+         let mE = (0, pE.db)(this.state).resolveInner(this.pos, -1);
+         for (; mE && EE.indexOf(mE.name) < 0;) mE = mE.parent;
+         return mE ? {
+           from: mE.from,
+           to: this.pos,
+ ... (12202 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L146-L684` → after: `L12230-L12253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR12230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L12230-L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L12230-L12253) · [Before (L146-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L146-L684)

```diff
-     const rk = -2147483648,
-       Yk = 12,
-       Qk = 12,
-       wk = 4095,
-       Tk = {
-         Lifeform: 1,
-         Throwable: 2,
-         Mesh: 3,
-         Audio: 4,
-         Item: 5
-       },
-       ck = {
-         Alive: 1,
-         Crouching: 2,
-         OnGround: 4,
-         InFluid: 8,
- ... (523 more removed lines; see GitHub link above)
+ 
+     function dO() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [ZO.of(EE), tO, mp, Xp, Fm.of(!0)]
+     }
+ 
+     function aO(EE) {
+       return EE.startState.facet(ZO) != EE.state.facet(ZO)
+     }
+     const tO = rO({
+       above: !0,
+       markers(EE) {
+         let {
+           state: mE
+         } = EE, XE = mE.facet(ZO), OE = [];
+         for (let pE of mE.selection.Dc) {
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L686-L691` → after: `L12255-L12258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR12255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L12255-L12258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L12255-L12258) · [Before (L686-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L686-L691)

```diff
-       WR = {
-         BYTES: 16,
-         recipes: (kk, Rk) => kk.getUint32(Rk + 0, !0),
-         ingredients: (kk, Rk) => kk.getUint32(Rk + 4, !0),
-         craftAllTimes: (kk, Rk) => kk.getUint32(Rk + 8, !0),
-         flags: (kk, Rk) => kk.getUint32(Rk + 12, !0)
+       update(EE, mE) {
+         EE.transactions.some((EE => EE.selection)) && (mE.style.animationName = "cm-blink" == mE.style.animationName ? "cm-blink2" : "cm-blink");
+         let XE = aO(EE);
+         return XE && Ep(EE.state, mE), EE.docChanged || EE.selectionSet || XE
```

#### 6. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L693-L699` → after: `L12260-L12261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L12260-L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L12260-L12261) · [Before (L693-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L693-L699)

```diff
-       OR = {
-         BYTES: 10,
-         item: (kk, Rk) => kk.getUint16(Rk + 0, !0),
-         recipe: (kk, Rk) => kk.getUint16(Rk + 2, !0),
-         produces: (kk, Rk) => kk.getUint16(Rk + 4, !0),
-         requires: (kk, Rk) => kk.getUint16(Rk + 6, !0),
-         flags: (kk, Rk) => kk.getUint8(Rk + 8)
+       mount(EE, mE) {
+         Ep(mE.state, EE)
```

#### 7. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L702-L704` → after: `L12476-L12737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR12476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L12476-L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L12476-L12737) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L702-L704)

```diff
-         BYTES: 4,
-         amount: (kk, Rk) => kk.getUint16(Rk + 0, !0),
-         items: (kk, Rk) => kk.getUint16(Rk + 2, !0)
+         0: "null",
+         7: "bell",
+         8: "backspace",
+         10: "newline",
+         11: "vertical tab",
+         13: "carriage return",
+         27: "escape",
+         8203: "zero width space",
+         8204: "zero width non-joiner",
+         8205: "zero width joiner",
+         8206: "left-to-right mark",
+         8207: "right-to-left mark",
+         8232: "line separator",
+         8237: "left-to-right override",
+         8238: "right-to-left override",
+         8294: "left-to-right isolate",
+ ... (246 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L707-L711` → after: `L12740-L13071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR12740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L12740-L13071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L12740-L13071) · [Before (L707-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L707-L711)

```diff
-         BYTES: 8,
-         amount: (kk, Rk) => kk.getUint32(Rk + 0, !0),
-         item: (kk, Rk) => kk.getUint16(Rk + 4, !0),
-         from: (kk, Rk) => kk.getUint16(Rk + 6, !0)
-       },
+         style: "cursor: crosshair"
+       };
+ 
+     function sp() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+         [mE, XE] = Sp[EE.key || "Alt"],
+         uE = dm.fromClass(class {
+           constructor(EE) {
+             this.view = EE, this.isDown = !1
+           }
+           set(EE) {
+             this.isDown != EE && (this.isDown = EE, this.view.update([]))
+           }
+         }, {
+           eventObservers: {
+             keydown(EE) {
+ ... (316 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L713-L721` → after: `L13073-L13074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR13073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L13073-L13074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L13073-L13074) · [Before (L713-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L713-L721)

```diff
-         BYTES: 16,
-         serverId: (kk, Rk) => kk.getInt32(Rk + 0, !0),
-         len: (kk, Rk) => kk.getUint32(Rk + 4, !0),
-         kind: (kk, Rk) => kk.getUint16(Rk + 8, !0),
-         variation: (kk, Rk) => kk.getUint16(Rk + 10, !0),
-         pose: (kk, Rk) => kk.getUint8(Rk + 12),
-         meta: (kk, Rk) => kk.getUint8(Rk + 13),
-         mesh: (kk, Rk) => kk.getUint8(Rk + 14),
-         flags: (kk, Rk) => kk.getUint8(Rk + 15)
+         x: 0,
+         y: 0
```

#### 10. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L724-L750` → after: `L13483-L13493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR13483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L13483-L13493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L13483-L13493) · [Before (L724-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L724-L750)

```diff
-         BYTES: 104,
-         terrainOpaque: (kk, Rk) => kk.getUint32(Rk + 0, !0),
-         terrainTransparent: (kk, Rk) => kk.getUint32(Rk + 4, !0),
-         terrainPack: (kk, Rk) => kk.getUint32(Rk + 8, !0),
-         earthSky: (kk, Rk) => kk.getUint32(Rk + 12, !0),
-         skyMeshes: (kk, Rk) => kk.getUint32(Rk + 16, !0),
-         regular: (kk, Rk) => kk.getUint32(Rk + 20, !0),
-         thin: (kk, Rk) => kk.getUint32(Rk + 24, !0),
-         line: (kk, Rk) => kk.getUint32(Rk + 28, !0),
-         text: (kk, Rk) => kk.getUint32(Rk + 32, !0),
-         particles: (kk, Rk) => kk.getUint32(Rk + 36, !0),
-         terrainParts: (kk, Rk) => kk.getUint32(Rk + 40, !0),
-         terrainCompiling: (kk, Rk) => kk.getUint32(Rk + 44, !0),
-         ringCopiesMax: (kk, Rk) => kk.getUint32(Rk + 48, !0),
-         ringBusyWrites: (kk, Rk) => kk.getUint32(Rk + 52, !0),
-         glCalls: (kk, Rk) => kk.getUint32(Rk + 56, !0),
- ... (11 more removed lines; see GitHub link above)
+         class: "",
+         renderEmptyElements: !1,
+         elementStyle: "",
+         markers: () => uE.E.empty,
+         lineMarker: () => null,
+         widgetMarker: () => null,
+         lineMarkerChange: null,
+         initialSpacer: null,
+         updateSpacer: null,
+         domEventHandlers: {},
+         side: "before"
```

#### 11. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L752-L757` → after: `L13495-L13759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR13495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L13495-L13759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L13495-L13759) · [Before (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L752-L757)

```diff
-       rj = {
-         BYTES: 16,
-         fov: (kk, Rk) => kk.getFloat32(Rk + 0, !0),
-         baseFov: (kk, Rk) => kk.getFloat32(Rk + 4, !0),
-         aspect: (kk, Rk) => kk.getFloat32(Rk + 8, !0),
-         bodyHeading: (kk, Rk) => kk.getFloat32(Rk + 12, !0)
+       Il = uE.s.define();
+ 
+     function cl(EE) {
+       return [Ml(), Il.of({
+         ...Cl,
+         ...EE
+       })]
+     }
+     const Ll = uE.s.define({
+       combine: EE => EE.some((EE => EE))
+     });
+ 
+     function Ml(EE) {
+       let mE = [el];
+       return EE && !1 === EE.fixed && mE.push(Ll.of(!0)), mE
+     }
+ ... (249 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L759-L763` → after: `L13761-L13765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR13761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L13761-L13765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L13761-L13765) · [Before (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L759-L763)

```diff
-       Yj = {
-         BYTES: 32,
-         eye: (kk, Rk, jk) => kk.getFloat64(Rk + 0 + 8 * jk, !0),
-         heading: (kk, Rk) => kk.getFloat32(Rk + 24, !0),
-         pitch: (kk, Rk) => kk.getFloat32(Rk + 28, !0)
+       lineMarkerChange: EE => EE.startState.facet(Hl) != EE.state.facet(Hl),
+       initialSpacer: EE => new hl(jl(EE, Sl(EE.state.doc.lines))),
+       updateSpacer(EE, mE) {
+         let XE = jl(mE.view, Sl(mE.view.state.doc.lines));
+         return XE == EE.number ? EE : new hl(XE)
```

#### 13. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L765-L774` → after: `L13767-L13784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR13767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L13767-L13784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L13767-L13784) · [Before (L765-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L765-L774)

```diff
-       Qj = {
-         BYTES: 56,
-         feet: (kk, Rk, jk) => kk.getFloat64(Rk + 0 + 8 * jk, !0),
-         eyeHeight: (kk, Rk) => kk.getFloat32(Rk + 24, !0),
-         heading: (kk, Rk) => kk.getFloat32(Rk + 28, !0),
-         headingIsDrawn: (kk, Rk) => kk.getUint32(Rk + 32, !0),
-         pitch: (kk, Rk) => kk.getFloat32(Rk + 36, !0),
-         lookHeading: (kk, Rk) => kk.getFloat32(Rk + 40, !0),
-         armourWorn: (kk, Rk) => kk.getUint32(Rk + 44, !0),
-         opacity: (kk, Rk) => kk.getFloat32(Rk + 48, !0)
+       domEventHandlers: EE.facet(Hl).domEventHandlers,
+       side: "before"
+     })));
+ 
+     function Ql() {
+       let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Hl.of(EE), Ml(), zl]
+     }
+ 
+     function Sl(EE) {
+       let mE = 9;
+       for (; mE < EE;) mE = 10 * mE + 9;
+       return mE
+     }
+     const il = new class extends Ul {
+         constructor() {
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L776-L804` → after: `L13786-L13794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR13786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L13786-L13794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L13786-L13794) · [Before (L776-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L776-L804)

```diff
-       wj = 32,
-       Tj = 63,
-       cj = {
-         TickEnd: 32,
-         EntitySpawned: 33,
-         EntityDespawned: 34,
-         ChangeBlockFail: 39,
-         ChangeBlockFailEnd: 46,
-         InventoryEvent: 48,
-         HeldItemChanged: 49,
-         ShotDamage: 50,
-         EnchantOffer: 51,
-         UiEvent: 52,
-         EntityInfoChanged: 53,
-         ChunkSlot: 55,
-         PlaySound: 40,
- ... (13 more removed lines; see GitHub link above)
+       sl = Dl.compute(["selection"], (EE => {
+         let mE = [],
+           XE = -1;
+         for (let uE of EE.selection.Dc) {
+           let OE = EE.doc.lineAt(uE.head).from;
+           OE > XE && (XE = OE, mE.push(il.range(OE)))
+         }
+         return uE.E.of(mE)
+       }));
```

#### 15. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L806-L807` → after: `L13796-L14269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR13796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L13796-L14269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L13796-L14269) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L806-L807)

```diff
-     function yj(kk, Rk, jk, rk, Yk) {
-       var Qk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk, bk, Bk, Ik, dk, lk, Sk, qk, nk, Kk, ak, pk, zk, Fk;
+     function Rl() {
+       return sl
+     }
+   },
+   54025: (EE, mE, XE) => {
+     XE.d(mE, {
+       A: () => fE,
+       D: () => ME,
+       e: () => uE,
+       i: () => LE,
+       m: () => lE,
+       n: () => CE,
+       r: () => qE,
+       u: () => BE,
+       w: () => KE
+     });
+ ... (458 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L809-L860` → after: `L14271-L14742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14271-L14742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14271-L14742) · [Before (L809-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L809-L860)

```diff
-         case 32:
-           return 4 === rk && (null === (Qk = Yk.tickEnd) || void 0 === Qk || Qk.call(Yk, BR.vA(Rk, jk)), !0);
-         case 33:
-           return 12 === rk && (null === (wk = Yk.entitySpawned) || void 0 === wk || wk.call(Yk, IR.serverId(Rk, jk), IR.index(Rk, jk), IR.kind(Rk, jk)), !0);
-         case 34:
-           return 12 === rk && (null === (Tk = Yk.entityDespawned) || void 0 === Tk || Tk.call(Yk, IR.serverId(Rk, jk), IR.index(Rk, jk), IR.kind(Rk, jk)), !0);
-         case 39:
-           return !(rk < 20) && (null === (ck = Yk.changeBlockFail) || void 0 === ck || ck.call(Yk, dR.pos(Rk, jk, 0), dR.pos(Rk, jk, 1), dR.pos(Rk, jk, 2), dR.actual(Rk, jk), dR.dataLen(Rk, jk), jk + 20, rk - 20), !0);
-         case 46:
-           return 0 === rk && (null === (yk = Yk.changeBlockFailEnd) || void 0 === yk || yk.call(Yk), !0);
-         case 48:
-           return 20 === rk && (null === (Uk = Yk.inventoryEvent) || void 0 === Uk || Uk.call(Yk, lR.what(Rk, jk), lR.value(Rk, jk), lR.pos(Rk, jk, 0), lR.pos(Rk, jk, 1), lR.pos(Rk, jk, 2), lR.block(Rk, jk)), !0);
-         case 49:
-           return 4 === rk && (null === (Ak = Yk.heldItemChanged) || void 0 === Ak || Ak.call(Yk, SR.item(Rk, jk), SR.slot(Rk, jk)), !0);
-         case 50:
-           return 16 === rk && (null === (Ck = Yk.shotDamage) || void 0 === Ck || Ck.call(Yk, qR.target(Rk, jk), qR.damage(Rk, jk), qR.distance(Rk, jk), qR.crit(Rk, jk)), !0);
- ... (36 more removed lines; see GitHub link above)
+         case -2:
+           return XE < mE;
+         case -1:
+           return uE >= mE && XE < mE;
+         case 0:
+           return XE < mE && uE > mE;
+         case 1:
+           return XE <= mE && uE > mE;
+         case 2:
+           return uE > mE;
+         case 4:
+           return !0
+       }
+     }
+ 
+     function oE(EE, mE, XE, uE) {
+ ... (456 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L921` → after: `L14747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14747) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L921)

```diff
-       return Aj.buffer !== kk.buffer && (Aj = new Uint8Array(kk.buffer)), Aj
+       return EE.children.some((EE => EE instanceof AE || !EE.type.isAnonymous || SE(EE)))
```

#### 18. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L924-L927` → after: `L14751-L14765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14751-L14765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14751-L14765) · [Before (L924-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L924-L927)

```diff
-     function Ej(kk, Rk, jk) {
-       const rk = kk.HA(66, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint8(rk + 0, jk), !0
+     function sE(EE, mE) {
+       if (!EE.isAnonymous || mE instanceof AE || mE.type != EE) return 1;
+       let XE = iE.get(mE);
+       if (null == XE) {
+         XE = 1;
+         for (let uE of mE.children) {
+           if (uE.type != EE || !(uE instanceof ME)) {
+             XE = 1;
+             break
+           }
+           XE += sE(EE, uE)
+         }
+         iE.set(mE, XE)
+       }
+       return XE
```

#### 19. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L930-L933` → after: `L14768-L14797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14768-L14797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14768-L14797) · [Before (L930-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L930-L933)

```diff
-     function Gj(kk, Rk, jk) {
-       const rk = kk.HA(67, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint32(rk + 0, jk, !0), !0
+     function RE(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       let qE = 0;
+       for (let LE = uE; LE < OE; LE++) qE += sE(EE, mE[LE]);
+       let CE = Math.ceil(1.5 * qE / 8),
+         IE = [],
+         cE = [];
+       return function mE(XE, uE, OE, lE, UE) {
+         for (let qE = OE; qE < lE;) {
+           let OE = qE,
+             LE = uE[qE],
+             ME = sE(EE, XE[qE]);
+           for (qE++; qE < lE; qE++) {
+             let mE = sE(EE, XE[qE]);
+             if (ME + mE >= CE) break;
+             ME += mE
+           }
+ ... (14 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L935-L939` → after: `L14799-L14822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14799-L14822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14799-L14822) · [Before (L935-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L935-L939)

```diff
- 
-     function Lj(kk, Rk, jk) {
-       const rk = kk.HA(68, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint8(rk + 0, jk), !0
+     class BE {
+       constructor() {
+         this.map = new WeakMap
+       }
+       setBuffer(EE, mE, XE) {
+         let uE = this.map.get(EE);
+         uE || this.map.set(EE, uE = new Map), uE.set(mE, XE)
+       }
+       getBuffer(EE, mE) {
+         let XE = this.map.get(EE);
+         return XE && XE.get(mE)
+       }
+       set(EE, mE) {
+         EE instanceof hE ? this.setBuffer(EE.context.buffer, EE.index, mE) : EE instanceof TE && this.map.set(EE.tree, mE)
+       }
+       get(EE) {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L941-L946` → after: `L14824-L14867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14824-L14867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14824-L14867) · [Before (L941-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L941-L946)

```diff
- 
-     function Dj(kk, Rk, jk, rk) {
-       const Yk = kk.HA(69, Rk, 4 + rk.length);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       return Qk.setUint8(Yk + 0, jk), Cj(Qk).set(rk, Qk.byteOffset + Yk + 4), !0
+     class fE {
+       constructor(EE, mE, XE, uE) {
+         let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           pE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         this.from = EE, this.to = mE, this.tree = XE, this.offset = uE, this.open = (OE ? 1 : 0) | (pE ? 2 : 0)
+       }
+       get openStart() {
+         return (1 & this.open) > 0
+       }
+       get openEnd() {
+         return (2 & this.open) > 0
+       }
+       static addTree(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
+           XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           uE = [new fE(0, EE.length, EE, 0, !1, XE)];
+ ... (28 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L948-L953` → after: `L14869-L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14869-L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14869-L14879) · [Before (L948-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L948-L953)

```diff
- 
-     function bj(kk, Rk, jk, rk, Yk) {
-       const Qk = kk.HA(128, Rk, 4 + Yk.length);
-       if (Qk < 0) return !1;
-       const wk = kk.view;
-       return wk.setUint8(Qk + 0, jk), wk.setUint16(Qk + 2, rk, !0), Cj(wk).set(Yk, wk.byteOffset + Qk + 4), !0
+     class KE {
+       startParse(EE, mE, XE) {
+         return "string" == typeof EE && (EE = new gE(EE)), XE = XE ? XE.length ? XE.map((EE => new pE(EE.from, EE.to))) : [new pE(0, 0)] : [new pE(0, EE.length)], this.createParse(EE, mE || [], XE)
+       }
+       parse(EE, mE, XE) {
+         let uE = this.startParse(EE, mE, XE);
+         for (;;) {
+           let EE = uE.advance();
+           if (EE) return EE
+         }
+       }
```

#### 23. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L955-L959` → after: `L14881-L14962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14881-L14962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14881-L14962) · [Before (L955-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L955-L959)

```diff
- 
-     function Bj(kk, Rk, jk) {
-       const rk = kk.HA(131, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setInt32(rk + 0, jk, !0), !0
+     class gE {
+       constructor(EE) {
+         this.string = EE
+       }
+       get length() {
+         return this.string.length
+       }
+       chunk(EE) {
+         return this.string.slice(EE)
+       }
+       get lineChunks() {
+         return !1
+       }
+       read(EE, mE) {
+         return this.string.slice(EE, mE)
+       }
+ ... (66 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L962-L965` → after: `L14965-L15026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR14965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L14965-L15026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L14965-L15026) · [Before (L962-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L962-L965)

```diff
-     function Ij(kk, Rk, jk) {
-       const rk = kk.HA(132, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint32(rk + 0, jk, !0), !0
+     function DE(EE) {
+       let mE = Object.create(null);
+       for (let XE in EE) {
+         let uE = EE[XE];
+         Array.isArray(uE) || (uE = [uE]);
+         for (let EE of XE.split(" "))
+           if (EE) {
+             let XE = [],
+               OE = 2,
+               pE = EE;
+             for (let mE = 0;;) {
+               if ("..." == pE && mE > 0 && mE + 3 == EE.length) {
+                 OE = 1;
+                 break
+               }
+               let uE = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(pE);
+ ... (46 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L968-L971` → after: `L15029-L15053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15029-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15029-L15053) · [Before (L968-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L968-L971)

```diff
-     function dj(kk, Rk, jk) {
-       const rk = kk.HA(133, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint32(rk + 0, jk, !0), !0
+     function IE(EE, mE) {
+       let XE = Object.create(null);
+       for (let pE of EE)
+         if (Array.isArray(pE.tag))
+           for (let EE of pE.tag) XE[EE.id] = pE.class;
+         else XE[pE.tag.id] = pE.class;
+       let {
+         scope: uE,
+         all: OE = null
+       } = mE || {};
+       return {
+         style: EE => {
+           let mE = OE;
+           for (let uE of EE)
+             for (let EE of uE.set) {
+               let uE = XE[EE.id];
+ ... (9 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L975-L977` → after: `L15057-L15060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15057-L15060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15057-L15060) · [Before (L975-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L975-L977)

```diff
-       const rk = kk.HA(144, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint8(rk + 0, jk), !0
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EE.length,
+         pE = new LE(uE, Array.isArray(mE) ? mE : [mE], XE);
+       pE.highlightRange(EE.cursor(), uE, OE, "", pE.highlighters), pE.flush(OE)
```

#### 27. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L979-L984` → after: `L15062-L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15062-L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15062-L15227) · [Before (L979-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L979-L984)

```diff
- 
-     function Sj(kk, Rk, jk, rk, Yk) {
-       const Qk = kk.HA(145, Rk, 12);
-       if (Qk < 0) return !1;
-       const wk = kk.view;
-       return wk.setInt32(Qk + 0, jk, !0), wk.setInt32(Qk + 4, rk, !0), wk.setInt32(Qk + 8, Yk, !0), !0
+     CE.empty = new CE([], 2, null);
+     class LE {
+       constructor(EE, mE, XE) {
+         this.at = EE, this.highlighters = mE, this.span = XE, this.class = ""
+       }
+       startSpan(EE, mE) {
+         mE != this.class && (this.flush(EE), EE > this.at && (this.at = EE), this.class = mE)
+       }
+       flush(EE) {
+         EE > this.at && this.class && this.span(this.at, EE, this.class)
+       }
+       highlightRange(EE, mE, XE, OE, pE) {
+         let {
+           type: lE,
+           from: UE,
+           to: DE
+ ... (150 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L987-L991` → after: `L15340-L15349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15340-L15349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15340-L15349) · [Before (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L987-L991)

```diff
-     function qj(kk, Rk, jk, rk) {
-       const Yk = kk.HA(256, Rk, 4 + rk.length);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       return Qk.setUint16(Yk + 0, jk, !0), Cj(Qk).set(rk, Qk.byteOffset + Yk + 4), !0
+     function CE(EE, mE) {
+       return XE => {
+         let {
+           state: uE,
+           dispatch: OE
+         } = XE;
+         if (uE.readOnly) return !1;
+         let pE = EE(mE, uE);
+         return !!pE && (OE(uE.update(pE)), !0)
+       }
```

#### 29. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L994-L997` → after: `L15368-L15370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15368-L15370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15368-L15370) · [Before (L994-L997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L994-L997)

```diff
-     function nj(kk, Rk, jk) {
-       const rk = kk.HA(258, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint8(rk + 0, jk), !0
+     function ME(EE, mE) {
+       let XE = EE.languageDataAt("commentTokens", mE, 1);
+       return XE.length ? XE[0] : {}
```

#### 30. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1000-L1007` → after: `L15374-L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15374-L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15374-L15442) · [Before (L1000-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1000-L1007)

```diff
-     function Kj(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
-       const yk = kk.HA(320, Rk, 48 + ck.length);
-       if (yk < 0) return !1;
-       const Uk = kk.view;
-       Uk.setUint32(yk + 0, jk, !0), Uk.setUint16(yk + 4, rk, !0), Uk.setUint16(yk + 6, Yk, !0), Uk.setUint32(yk + 8, Qk, !0);
-       for (let Ak = 0; Ak < 3; Ak++) Uk.setFloat64(yk + 12 + 8 * Ak, wk[Ak], !0);
-       for (let Ak = 0; Ak < 3; Ak++) Uk.setFloat32(yk + 36 + 4 * Ak, Tk[Ak], !0);
-       return Cj(Uk).set(ck, Uk.byteOffset + yk + 48), !0
+     function AE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE.selection.Dc,
+         uE = XE.map((EE => ME(mE, EE.from).block));
+       if (!uE.every((EE => EE))) return null;
+       let OE = XE.map(((EE, XE) => function(EE, mE, XE, uE) {
+         let OE, pE, {
+             open: lE,
+             close: UE
+           } = mE,
+           DE = EE.sliceDoc(XE - eE, XE),
+           qE = EE.sliceDoc(uE, uE + eE),
+           CE = /\s*$/.exec(DE)[0].length,
+           IE = /^\s*/.exec(qE)[0].length,
+           cE = DE.length - CE;
+         if (DE.slice(cE - lE.length, cE) == lE && qE.slice(IE, IE + UE.length) == UE) return {
+           open: {
+ ... (53 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1010-L1017` → after: `L15445-L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15445-L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15445-L15517) · [Before (L1010-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1010-L1017)

```diff
-     function aj(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
-       const yk = kk.HA(321, Rk, 48 + ck.length);
-       if (yk < 0) return !1;
-       const Uk = kk.view;
-       Uk.setUint32(yk + 0, jk, !0), Uk.setInt32(yk + 4, rk, !0), Uk.setUint16(yk + 8, Yk, !0), Uk.setUint16(yk + 10, Qk, !0);
-       for (let Ak = 0; Ak < 3; Ak++) Uk.setFloat64(yk + 12 + 8 * Ak, wk[Ak], !0);
-       for (let Ak = 0; Ak < 3; Ak++) Uk.setFloat32(yk + 36 + 4 * Ak, Tk[Ak], !0);
-       return Cj(Uk).set(ck, Uk.byteOffset + yk + 48), !0
+     function PE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE.selection.Dc,
+         uE = [],
+         OE = -1;
+       EE: for (let {
+           from: pE,
+           to: lE
+         }
+         of XE) {
+         let EE, XE = uE.length,
+           UE = 1e9;
+         for (let DE = pE; DE <= lE;) {
+           let XE = mE.doc.lineAt(DE);
+           if (void 0 == EE && (EE = ME(mE, XE.from).line, !EE)) continue EE;
+           if (XE.from > OE && (pE == lE || lE > XE.from)) {
+             OE = XE.from;
+ ... (57 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1020-L1027` → after: `L15558-L15604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15558-L15604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15558-L15604) · [Before (L1020-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1020-L1027)

```diff
-     function pj(kk, Rk, jk, rk, Yk, Qk, wk) {
-       const Tk = kk.HA(322, Rk, 44 + wk.length);
-       if (Tk < 0) return !1;
-       const ck = kk.view;
-       ck.setUint32(Tk + 0, jk, !0), ck.setUint32(Tk + 4, rk, !0);
-       for (let yk = 0; yk < 3; yk++) ck.setFloat64(Tk + 8 + 8 * yk, Yk[yk], !0);
-       for (let yk = 0; yk < 3; yk++) ck.setFloat32(Tk + 32 + 4 * yk, Qk[yk], !0);
-       return Cj(ck).set(wk, ck.byteOffset + Tk + 44), !0
+     function HE(EE, mE) {
+       return function(XE) {
+         let {
+           state: uE,
+           dispatch: OE
+         } = XE;
+         if (!mE && uE.readOnly) return !1;
+         let pE = uE.field(bE, !1);
+         if (!pE) return !1;
+         let lE = pE.pop(EE, uE, mE);
+         return !!lE && (OE(lE), !0)
+       }
+     }
+     const hE = HE(0, !1),
+       jE = HE(1, !1),
+       zE = HE(0, !0),
+ ... (31 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1030-L1033` → after: `L15607-L15610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15607-L15610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15607-L15610) · [Before (L1030-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1030-L1033)

```diff
-     function zj(kk, Rk, jk) {
-       const rk = kk.HA(323, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint32(rk + 0, jk, !0), !0
+     function iE(EE, mE, XE, uE) {
+       let OE = mE + 1 > XE + 20 ? mE - XE - 1 : 0,
+         pE = EE.slice(OE, mE);
+       return pE.push(uE), pE
```

#### 34. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1036-L1042` → after: `L15613-L15614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15613-L15614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15613-L15614) · [Before (L1036-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1036-L1042)

```diff
-     function Fj(kk, Rk, jk, rk, Yk, Qk) {
-       const wk = kk.HA(324, Rk, 32 + Qk.length);
-       if (wk < 0) return !1;
-       const Tk = kk.view;
-       Tk.setUint32(wk + 0, jk, !0), Tk.setUint32(wk + 4, rk, !0);
-       for (let ck = 0; ck < 3; ck++) Tk.setFloat64(wk + 8 + 8 * ck, Yk[ck], !0);
-       return Cj(Tk).set(Qk, Tk.byteOffset + wk + 32), !0
+     function sE(EE, mE) {
+       return EE.length ? mE.length ? EE.concat(mE) : EE : mE
```

#### 35. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1046` → after: `L15620-L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15620-L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15620-L15625) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1046)

```diff
-       return !(kk.HA(325, Rk, 0) < 0)
+       if (EE.length) {
+         let XE = EE[EE.length - 1],
+           uE = XE.selectionsAfter.slice(Math.max(0, XE.selectionsAfter.length - BE));
+         return uE.length && uE[uE.length - 1].eq(mE) ? EE : (uE.push(mE), iE(EE, EE.length - 1, 1e9, XE.setSelAfter(uE)))
+       }
+       return [SE.selection([mE])]
```

#### 36. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1049-L1053` → after: `L15628-L15631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15628-L15631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15628-L15631) · [Before (L1049-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1049-L1053)

```diff
-     function Zj(kk, Rk, jk, rk, Yk, Qk) {
-       const wk = kk.HA(384, Rk, 16);
-       if (wk < 0) return !1;
-       const Tk = kk.view;
-       return Tk.setUint32(wk + 0, jk, !0), Tk.setUint32(wk + 4, rk, !0), Tk.setFloat32(wk + 8, Yk, !0), Tk.setFloat32(wk + 12, Qk, !0), !0
+     function KE(EE) {
+       let mE = EE[EE.length - 1],
+         XE = EE.slice();
+       return XE[EE.length - 1] = mE.setSelAfter(mE.selectionsAfter.slice(0, mE.selectionsAfter.length - 1)), XE
```

#### 37. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1056-L1062` → after: `L15634-L15646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15634-L15646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15634-L15646) · [Before (L1056-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1056-L1062)

```diff
-     function oj(kk, Rk, jk, rk, Yk, Qk, wk) {
-       const Tk = kk.HA(385, Rk, 36 + wk.length);
-       if (Tk < 0) return !1;
-       const ck = kk.view;
-       ck.setUint32(Tk + 0, jk, !0), ck.setUint32(Tk + 4, rk, !0);
-       for (let yk = 0; yk < 3; yk++) ck.setFloat64(Tk + 8 + 8 * yk, Yk[yk], !0);
-       return ck.setUint32(Tk + 32, Qk, !0), Cj(ck).set(wk, ck.byteOffset + Tk + 36), !0
+     function gE(EE, mE) {
+       if (!EE.length) return EE;
+       let XE = EE.length,
+         uE = RE;
+       for (; XE;) {
+         let OE = WE(EE[XE - 1], mE, uE);
+         if (OE.changes && !OE.changes.empty || OE.effects.length) {
+           let mE = EE.slice(0, XE);
+           return mE[XE - 1] = OE, mE
+         }
+         mE = OE.mapped, XE--, uE = OE.selectionsAfter
+       }
+       return uE.length ? [SE.selection(uE)] : RE
```

#### 38. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1065-L1072` → after: `L15649-L15722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15649-L15722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15649-L15722) · [Before (L1065-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1065-L1072)

```diff
-     function tj(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
-       const yk = kk.HA(386, Rk, 56 + ck.length);
-       if (yk < 0) return !1;
-       const Uk = kk.view;
-       Uk.setUint32(yk + 0, jk, !0), Uk.setUint8(yk + 4, rk);
-       for (let Ak = 0; Ak < 4; Ak++) Uk.setFloat32(yk + 8 + 4 * Ak, Yk[Ak], !0);
-       for (let Ak = 0; Ak < 3; Ak++) Uk.setFloat64(yk + 24 + 8 * Ak, Qk[Ak], !0);
-       return Uk.setUint32(yk + 48, wk, !0), Uk.setUint32(yk + 52, Tk, !0), Cj(Uk).set(ck, Uk.byteOffset + yk + 56), !0
+     function WE(EE, mE, XE) {
+       let uE = sE(EE.selectionsAfter.length ? EE.selectionsAfter.map((EE => EE.map(mE))) : RE, XE);
+       if (!EE.changes) return SE.selection(uE);
+       let OE = EE.changes.map(mE),
+         pE = mE.mapDesc(EE.changes, !0),
+         UE = EE.mapped ? EE.mapped.composeDesc(pE) : pE;
+       return new SE(OE, lE.H.mapEffects(EE.effects, mE), UE, EE.startSelection.map(pE), uE)
+     }
+     const xE = /^(input\.type|delete)($|\.)/;
+     class NE {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
+         this.done = EE, this.undone = mE, this.prevTime = XE, this.prevUserEvent = uE
+       }
+       isolate() {
+ ... (58 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1075-L1084` → after: `L15749-L15750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15749-L15750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15749-L15750) · [Before (L1075-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1075-L1084)

```diff
-     function Xj(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck) {
-       const yk = kk.HA(387, Rk, 56);
-       if (yk < 0) return !1;
-       const Uk = kk.view;
-       Uk.setUint32(yk + 0, jk, !0), Uk.setUint16(yk + 4, rk, !0), Uk.setUint8(yk + 6, Yk);
-       for (let Ak = 0; Ak < 3; Ak++) Uk.setFloat64(yk + 8 + 8 * Ak, Qk[Ak], !0);
-       for (let Ak = 0; Ak < 2; Ak++) Uk.setFloat32(yk + 32 + 4 * Ak, wk[Ak], !0);
-       Uk.setFloat32(yk + 40, Tk, !0);
-       for (let Ak = 0; Ak < 3; Ak++) Uk.setFloat32(yk + 44 + 4 * Ak, ck[Ak], !0);
-       return !0
+     function wE(EE, mE) {
+       return lE.m.create(EE.Dc.map(mE), EE.mainIndex)
```

#### 40. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1087-L1090` → after: `L15753-L15758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15753-L15758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15753-L15758) · [Before (L1087-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1087-L1090)

```diff
-     function xj(kk, Rk, jk) {
-       const rk = kk.HA(388, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint32(rk + 0, jk, !0), !0
+     function GE(EE, mE) {
+       return EE.update({
+         selection: mE,
+         scrollIntoView: !0,
+         userEvent: "select"
+       })
```

#### 41. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1093-L1097` → after: `L15761-L15766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15761-L15766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15761-L15766) · [Before (L1093-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1093-L1097)

```diff
-     function Jj(kk, Rk, jk, rk) {
-       const Yk = kk.HA(389, Rk, 8);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       return Qk.setInt32(Yk + 0, jk, !0), Qk.setFloat32(Yk + 4, rk, !0), !0
+     function vE(EE, mE) {
+       let {
+         state: XE,
+         dispatch: uE
+       } = EE, OE = wE(XE.selection, mE);
+       return !OE.eq(XE.selection, !0) && (uE(GE(XE, OE)), !0)
```

#### 42. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1100-L1104` → after: `L15769-L15770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15769-L15770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15769-L15770) · [Before (L1100-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1100-L1104)

```diff
-     function Nj(kk, Rk, jk, rk) {
-       const Yk = kk.HA(390, Rk, 8);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       return Qk.setInt32(Yk + 0, jk, !0), Qk.setFloat32(Yk + 4, rk, !0), !0
+     function nE(EE, mE) {
+       return lE.m.cursor(mE ? EE.to : EE.from)
```

#### 43. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1107-L1111` → after: `L15773-L15774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15773-L15774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15773-L15774) · [Before (L1107-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1107-L1111)

```diff
-     function vj(kk, Rk, jk, rk, Yk, Qk) {
-       const wk = kk.HA(391, Rk, 12);
-       if (wk < 0) return !1;
-       const Tk = kk.view;
-       return Tk.setFloat32(wk + 0, jk, !0), Tk.setFloat32(wk + 4, rk, !0), Tk.setUint8(wk + 8, Yk), Tk.setUint8(wk + 9, Qk), !0
+     function VE(EE, mE) {
+       return vE(EE, (XE => XE.empty ? EE.moveByChar(XE, mE) : nE(XE, mE)))
```

#### 44. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1114-L1117` → after: `L15777-L15778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15777-L15778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15777-L15778) · [Before (L1114-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1114-L1117)

```diff
-     function fj(kk, Rk, jk) {
-       const rk = kk.HA(392, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint32(rk + 0, jk, !0), !0
+     function YE(EE) {
+       return EE.textDirectionAt(EE.state.selection.main.head) == UE.e.LTR
```

#### 45. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1120-L1124` → after: `L15783-L15784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15783-L15784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15783-L15784) · [Before (L1120-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1120-L1124)

```diff
-     function ij(kk, Rk, jk, rk, Yk) {
-       const Qk = kk.HA(393, Rk, 12);
-       if (Qk < 0) return !1;
-       const wk = kk.view;
-       return wk.setUint32(Qk + 0, jk, !0), wk.setUint16(Qk + 4, rk, !0), wk.setFloat32(Qk + 8, Yk, !0), !0
+     function ZE(EE, mE) {
+       return vE(EE, (XE => XE.empty ? EE.moveByGroup(XE, mE) : nE(XE, mE)))
```

#### 46. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1127-L1135` → after: `L15788-L15791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15788-L15791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15788-L15791) · [Before (L1127-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1127-L1135)

```diff
-     function Vj(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk, Ak, Ck) {
-       const Ek = kk.HA(394, Rk, 60 + Ck.length);
-       if (Ek < 0) return !1;
-       const Gk = kk.view;
-       Gk.setUint32(Ek + 0, jk, !0), Gk.setUint16(Ek + 4, rk, !0), Gk.setUint8(Ek + 6, Yk), Gk.setUint8(Ek + 7, Qk);
-       for (let Lk = 0; Lk < 3; Lk++) Gk.setFloat64(Ek + 8 + 8 * Lk, wk[Lk], !0);
-       Gk.setFloat32(Ek + 32, Tk, !0), Gk.setInt32(Ek + 36, ck, !0);
-       for (let Lk = 0; Lk < 3; Lk++) Gk.setFloat32(Ek + 40 + 4 * Lk, yk[Lk], !0);
-       return Gk.setFloat32(Ek + 52, Uk, !0), Gk.setFloat32(Ek + 56, Ak, !0), Cj(Gk).set(Ck, Gk.byteOffset + Ek + 60), !0
+     function dE(EE, mE, XE) {
+       if (mE.type.prop(XE)) return !0;
+       let uE = mE.to - mE.from;
+       return uE && (uE > 2 || /[^\s,.;:]/.test(EE.sliceDoc(mE.from, mE.to))) || mE.firstChild
```

#### 47. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1139-L1141` → after: `L15795-L15802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15795-L15802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15795-L15802) · [Before (L1139-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1139-L1141)

```diff
-       const rk = kk.HA(398, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setUint32(rk + 0, jk, !0), !0
+       let uE, OE, pE = (0, DE.db)(EE).resolveInner(mE.head),
+         UE = XE ? qE.m.closedBy : qE.m.openedBy;
+       for (let lE = mE.head;;) {
+         let mE = XE ? pE.childAfter(lE) : pE.childBefore(lE);
+         if (!mE) break;
+         dE(EE, mE, UE) ? pE = mE : lE = XE ? mE.to : mE.from
+       }
+       return OE = pE.type.prop(UE) && (uE = XE ? (0, DE.V)(EE, pE.from, 1) : (0, DE.V)(EE, pE.to, -1)) && uE.matched ? XE ? uE.end.to : uE.end.from : XE ? pE.to : pE.from, lE.m.cursor(OE, XE ? -1 : 1)
```

#### 48. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1144-L1148` → after: `L15805-L15810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15805-L15810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15805-L15810) · [Before (L1144-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1144-L1148)

```diff
-     function uj(kk, Rk, jk, rk, Yk) {
-       const Qk = kk.HA(399, Rk, 12);
-       if (Qk < 0) return !1;
-       const wk = kk.view;
-       return wk.setUint32(Qk + 0, jk, !0), wk.setUint32(Qk + 4, rk, !0), wk.setFloat32(Qk + 8, Yk, !0), !0
+     function tE(EE, mE) {
+       return vE(EE, (XE => {
+         if (!XE.empty) return nE(XE, mE);
+         let uE = EE.moveVertically(XE, mE);
+         return uE.head != XE.head ? uE : EE.moveToLineBoundary(XE, mE)
+       }))
```

#### 49. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1151-L1156` → after: `L15815-L15831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15815-L15831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15815-L15831) · [Before (L1151-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1151-L1156)

```diff
-     function Pj(kk, Rk, jk) {
-       const rk = kk.HA(400, Rk, 128);
-       if (rk < 0) return !1;
-       const Yk = kk.view;
-       for (let Qk = 0; Qk < 32; Qk++) Yk.setFloat32(rk + 0 + 4 * Qk, jk[Qk], !0);
-       return !0
+     function Xm(EE) {
+       let mE, XE = EE.scrollDOM.clientHeight < EE.scrollDOM.scrollHeight - 2,
+         uE = 0,
+         OE = 0;
+       if (XE) {
+         for (let mE of EE.state.facet(UE.f.scrollMargins)) {
+           let XE = mE(EE);
+           (null === XE || void 0 === XE ? void 0 : XE.top) && (uE = Math.max(null === XE || void 0 === XE ? void 0 : XE.top, uE)), (null === XE || void 0 === XE ? void 0 : XE.bottom) && (OE = Math.max(null === XE || void 0 === XE ? void 0 : XE.bottom, OE))
+         }
+         mE = EE.scrollDOM.clientHeight - uE - OE
+       } else mE = (EE.dom.ownerDocument.defaultView || window).innerHeight;
+       return {
+         marginTop: uE,
+         marginBottom: OE,
+         selfScroll: XE,
+         height: Math.max(EE.defaultLineHeight, mE - 5)
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1159-L1162` → after: `L15834-L15853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15834-L15853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15834-L15853) · [Before (L1159-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1159-L1162)

```diff
-     function mj(kk, Rk, jk) {
-       const rk = kk.HA(448, Rk, 4);
-       if (rk < 0) return !1;
-       return kk.view.setFloat32(rk + 0, jk, !0), !0
+     function um(EE, mE) {
+       let XE, uE = Xm(EE),
+         {
+           state: OE
+         } = EE,
+         pE = wE(OE.selection, (XE => XE.empty ? EE.moveVertically(XE, mE, uE.height) : nE(XE, mE)));
+       if (pE.eq(OE.selection)) return !1;
+       if (uE.selfScroll) {
+         let mE = EE.coordsAtPos(OE.selection.main.head),
+           lE = EE.scrollDOM.getBoundingClientRect(),
+           DE = lE.top + uE.marginTop,
+           qE = lE.bottom - uE.marginBottom;
+         mE && mE.top > DE && mE.bottom < qE && (XE = UE.f.scrollIntoView(pE.main.head, {
+           y: "start",
+           yMargin: mE.top - DE
+         }))
+ ... (4 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1165-L1170` → after: `L15858-L15865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15858-L15865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15858-L15865) · [Before (L1165-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1165-L1170)

```diff
-     function hj(kk, Rk, jk, rk) {
-       const Yk = kk.HA(450, Rk, 12);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       for (let wk = 0; wk < 2; wk++) Qk.setFloat32(Yk + 0 + 4 * wk, jk[wk], !0);
-       return Qk.setUint8(Yk + 8, rk), !0
+     function lm(EE, mE, XE) {
+       let uE = EE.lineBlockAt(mE.head),
+         OE = EE.moveToLineBoundary(mE, XE);
+       if (OE.head == mE.head && OE.head != (XE ? uE.to : uE.from) && (OE = EE.moveToLineBoundary(mE, XE, !1)), !XE && OE.head == uE.from && uE.length) {
+         let XE = /^\s*/.exec(EE.state.sliceDoc(uE.from, Math.min(uE.from + 100, uE.to)))[0].length;
+         XE && mE.head != uE.from + XE && (OE = lE.m.cursor(uE.from + XE))
+       }
+       return OE
```

#### 52. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1173-L1177` → after: `L15868-L15877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15868-L15877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15868-L15877) · [Before (L1173-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1173-L1177)

```diff
-     function gj(kk, Rk, jk, rk) {
-       const Yk = kk.HA(452, Rk, 8);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       return Qk.setFloat32(Yk + 0, jk, !0), Qk.setUint8(Yk + 4, rk), !0
+     function Um(EE, mE, XE) {
+       let uE = !1,
+         OE = wE(EE.selection, (mE => {
+           let OE = (0, DE.V)(EE, mE.head, -1) || (0, DE.V)(EE, mE.head, 1) || mE.head > 0 && (0, DE.V)(EE, mE.head - 1, 1) || mE.head < EE.doc.length && (0, DE.V)(EE, mE.head + 1, -1);
+           if (!OE || !OE.end) return mE;
+           uE = !0;
+           let pE = OE.start.from == mE.head ? OE.end.to : OE.end.from;
+           return XE ? lE.m.range(mE.anchor, pE) : lE.m.cursor(pE)
+         }));
+       return !!uE && (mE(GE(EE, OE)), !0)
```

#### 53. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1180-L1184` → after: `L15880-L15885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15880-L15885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15880-L15885) · [Before (L1180-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1180-L1184)

```diff
-     function ej(kk, Rk, jk, rk, Yk) {
-       const Qk = kk.HA(454, Rk, 4);
-       if (Qk < 0) return !1;
-       const wk = kk.view;
-       return wk.setUint8(Qk + 0, jk), wk.setUint8(Qk + 1, rk), wk.setUint8(Qk + 2, Yk), !0
+     function Dm(EE, mE) {
+       let XE = wE(EE.state.selection, (EE => {
+         let XE = mE(EE);
+         return lE.m.range(EE.anchor, XE.head, XE.goalColumn, XE.bidiLevel || void 0, XE.assoc)
+       }));
+       return !XE.eq(EE.state.selection) && (EE.dispatch(GE(EE.state, XE)), !0)
```

#### 54. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1187-L1192` → after: `L15888-L15889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15888-L15889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15888-L15889) · [Before (L1187-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1187-L1192)

```diff
-     function Wj(kk, Rk, jk, rk) {
-       const Yk = kk.HA(455, Rk, 40);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       for (let wk = 0; wk < 9; wk++) Qk.setInt32(Yk + 0 + 4 * wk, jk[wk], !0);
-       return Qk.setUint32(Yk + 36, rk, !0), !0
+     function qm(EE, mE) {
+       return Dm(EE, (XE => EE.moveByChar(XE, mE)))
```

#### 55. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1195-L1199` → after: `L15894-L15895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15894-L15895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15894-L15895) · [Before (L1195-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1195-L1199)

```diff
-     function Oj(kk, Rk, jk, rk) {
-       const Yk = kk.HA(456, Rk, 8);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       return Qk.setFloat32(Yk + 0, jk, !0), Qk.setUint8(Yk + 4, rk), !0
+     function cm(EE, mE) {
+       return Dm(EE, (XE => EE.moveByGroup(XE, mE)))
```

#### 56. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1202-L1208` → after: `L15898-L15899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15898-L15899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15898-L15899) · [Before (L1202-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1202-L1208)

```diff
-     function Mj(kk, Rk, jk, rk, Yk) {
-       const Qk = kk.HA(457, Rk, 16);
-       if (Qk < 0) return !1;
-       const wk = kk.view;
-       for (let Tk = 0; Tk < 3; Tk++) wk.setInt32(Qk + 0 + 4 * Tk, jk[Tk], !0);
-       for (let Tk = 0; Tk < 3; Tk++) wk.setInt8(Qk + 12 + 1 * Tk, rk[Tk]);
-       return wk.setUint8(Qk + 15, Yk), !0
+     function Lm(EE, mE) {
+       return Dm(EE, (XE => EE.moveVertically(XE, mE)))
```

#### 57. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1211-L1216` → after: `L15904-L15905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15904-L15905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15904-L15905) · [Before (L1211-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1211-L1216)

```diff
-     function kr(kk, Rk, jk, rk) {
-       const Yk = kk.HA(458, Rk, 16);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       for (let wk = 0; wk < 3; wk++) Qk.setFloat32(Yk + 0 + 4 * wk, jk[wk], !0);
-       return Qk.setFloat32(Yk + 12, rk, !0), !0
+     function Am(EE, mE) {
+       return Dm(EE, (XE => EE.moveVertically(XE, mE, Xm(EE).height)))
```

#### 58. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1219-L1223` → after: `L15948-L15965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15948-L15965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15948-L15965) · [Before (L1219-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1219-L1223)

```diff
-     function Rr(kk, Rk, jk, rk) {
-       const Yk = kk.HA(530, Rk, 4 + rk.length);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       return Qk.setUint8(Yk + 0, jk), Cj(Qk).set(rk, Qk.byteOffset + Yk + 4), !0
+     function Hm(EE, mE) {
+       let {
+         state: XE
+       } = EE, uE = XE.selection, OE = XE.selection.Dc.slice();
+       for (let pE of XE.selection.Dc) {
+         let uE = XE.doc.lineAt(pE.head);
+         if (mE ? uE.to < EE.state.doc.length : uE.from > 0)
+           for (let XE = pE;;) {
+             let pE = EE.moveVertically(XE, mE);
+             if (pE.head < uE.from || pE.head > uE.to) {
+               OE.some((EE => EE.head == pE.head)) || OE.push(pE);
+               break
+             }
+             if (pE.head == XE.head) break;
+             XE = pE
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1226-L1230` → after: `L15968-L15997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR15968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L15968-L15997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L15968-L15997) · [Before (L1226-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1226-L1230)

```diff
-     function jr(kk, Rk, jk, rk, Yk, Qk) {
-       const wk = kk.HA(531, Rk, 12 + Qk.length);
-       if (wk < 0) return !1;
-       const Tk = kk.view;
-       return Tk.setFloat32(wk + 0, jk, !0), Tk.setFloat32(wk + 4, rk, !0), Tk.setUint32(wk + 8, Yk, !0), Cj(Tk).set(Qk, Tk.byteOffset + wk + 12), !0
+     function hm(EE, mE) {
+       if (EE.state.readOnly) return !1;
+       let XE = "delete.selection",
+         {
+           state: uE
+         } = EE,
+         OE = uE.changeByRange((uE => {
+           let {
+             from: OE,
+             to: pE
+           } = uE;
+           if (OE == pE) {
+             let lE = mE(uE);
+             lE < OE ? (XE = "delete.backward", lE = jm(EE, lE, !1)) : lE > OE && (XE = "delete.forward", lE = jm(EE, lE, !0)), OE = Math.min(OE, lE), pE = Math.max(pE, lE)
+           } else OE = jm(EE, OE, !1), pE = jm(EE, pE, !0);
+           return OE == pE ? {
+ ... (14 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1233-L1237` → after: `L16000-L16005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16000-L16005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16000-L16005) · [Before (L1233-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1233-L1237)

```diff
-     function rr(kk, Rk, jk, rk, Yk, Qk) {
-       const wk = kk.HA(532, Rk, 12 + Qk.length);
-       if (wk < 0) return !1;
-       const Tk = kk.view;
-       return Tk.setInt32(wk + 0, jk, !0), Tk.setInt32(wk + 4, rk, !0), Tk.setUint32(wk + 8, Yk, !0), Cj(Tk).set(Qk, Tk.byteOffset + wk + 12), !0
+     function jm(EE, mE, XE) {
+       if (EE instanceof UE.f)
+         for (let uE of EE.state.facet(UE.f.atomicRanges).map((mE => mE(EE)))) uE.between(mE, mE, ((EE, uE) => {
+           EE < mE && uE > mE && (mE = XE ? uE : EE)
+         }));
+       return mE
```

#### 61. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1240-L1244` → after: `L16045-L16061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16045-L16061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16045-L16061) · [Before (L1240-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1240-L1244)

```diff
-     function Yr(kk, Rk, jk, rk, Yk) {
-       const Qk = kk.HA(533, Rk, 8 + Yk.length);
-       if (Qk < 0) return !1;
-       const wk = kk.view;
-       return wk.setInt32(Qk + 0, jk, !0), wk.setInt32(Qk + 4, rk, !0), Cj(wk).set(Yk, wk.byteOffset + Qk + 8), !0
+     function Rm(EE) {
+       let mE = [],
+         XE = -1;
+       for (let uE of EE.selection.Dc) {
+         let OE = EE.doc.lineAt(uE.from),
+           pE = EE.doc.lineAt(uE.to);
+         if (uE.empty || uE.to != pE.from || (pE = EE.doc.lineAt(uE.to - 1)), XE >= OE.number) {
+           let EE = mE[mE.length - 1];
+           EE.to = pE.to, EE.Dc.push(uE)
+         } else mE.push({
+           from: OE.from,
+           to: pE.to,
+           Dc: [uE]
+         });
+         XE = pE.number + 1
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1247-L1248` → after: `L16064-L16097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16064-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16064-L16097) · [Before (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1247-L1248)

```diff
-     function Qr(kk, Rk) {
-       return !(kk.HA(576, Rk, 0) < 0)
+     function Bm(EE, mE, XE) {
+       if (EE.readOnly) return !1;
+       let uE = [],
+         OE = [];
+       for (let pE of Rm(EE)) {
+         if (XE ? pE.to == EE.doc.length : 0 == pE.from) continue;
+         let mE = EE.doc.lineAt(XE ? pE.to + 1 : pE.from - 1),
+           UE = mE.length + 1;
+         if (XE) {
+           uE.push({
+             from: pE.to,
+             to: mE.to
+           }, {
+             from: pE.from,
+             insert: mE.text + EE.lineBreak
+           });
+ ... (18 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1251-L1258` → after: `L16100-L16116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16100-L16116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16100-L16116) · [Before (L1251-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1251-L1258)

```diff
-     function wr(kk, Rk, jk, rk, Yk, Qk) {
-       const wk = kk.HA(577, Rk, 36 + Qk.length);
-       if (wk < 0) return !1;
-       const Tk = kk.view;
-       Tk.setUint8(wk + 0, jk);
-       for (let ck = 0; ck < 16; ck++) Tk.setUint8(wk + 4 + 1 * ck, rk[ck]);
-       for (let ck = 0; ck < 16; ck++) Tk.setUint8(wk + 20 + 1 * ck, Yk[ck]);
-       return Cj(Tk).set(Qk, Tk.byteOffset + wk + 36), !0
+     function fm(EE, mE, XE) {
+       if (EE.readOnly) return !1;
+       let uE = [];
+       for (let pE of Rm(EE)) XE ? uE.push({
+         from: pE.from,
+         insert: EE.doc.slice(pE.from, pE.to) + EE.lineBreak
+       }) : uE.push({
+         from: pE.to,
+         insert: EE.lineBreak + EE.doc.slice(pE.from, pE.to)
+       });
+       let OE = EE.changes(uE);
+       return mE(EE.update({
+         changes: OE,
+         selection: EE.selection.map(OE, XE ? 1 : -1),
+         scrollIntoView: !0,
+         userEvent: "input.copyline"
+ ... (1 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1261-L1265` → after: `L16120-L16169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16120-L16169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16120-L16169) · [Before (L1261-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1261-L1265)

```diff
-     function Tr(kk, Rk, jk, rk) {
-       const Yk = kk.HA(578, Rk, 4 + rk.length);
-       if (Yk < 0) return !1;
-       const Qk = kk.view;
-       return Qk.setUint8(Yk + 0, jk), Cj(Qk).set(rk, Qk.byteOffset + Yk + 4), !0
+     function gm(EE) {
+       return mE => {
+         let {
+           state: XE,
+           dispatch: uE
+         } = mE;
+         if (XE.readOnly) return !1;
+         let OE = XE.changeByRange((mE => {
+           let {
+             from: uE,
+             to: OE
+           } = mE, pE = XE.doc.lineAt(uE), UE = !EE && uE == OE && function(EE, mE) {
+             if (/\(\)|\[\]|\{\}/.test(EE.sliceDoc(mE - 1, mE + 1))) return {
+               from: mE,
+               to: mE
+             };
+ ... (34 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1268-L1272` → after: `L16172-L16185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16172-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16172-L16185) · [Before (L1268-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1268-L1272)

```diff
-     function cr(kk, Rk, jk, rk, Yk, Qk, wk, Tk) {
-       const ck = kk.HA(579, Rk, 36);
-       if (ck < 0) return !1;
-       const yk = kk.view;
-       return yk.setFloat64(ck + 0, jk, !0), yk.setFloat64(ck + 8, rk, !0), yk.setFloat64(ck + 16, Yk, !0), yk.setFloat64(ck + 24, Qk, !0), yk.setUint16(ck + 32, wk, !0), yk.setUint8(ck + 34, Tk), !0
+     function Wm(EE, mE) {
+       let XE = -1;
+       return EE.changeByRange((uE => {
+         let OE = [];
+         for (let lE = uE.from; lE <= uE.to;) {
+           let pE = EE.doc.lineAt(lE);
+           pE.number > XE && (uE.empty || uE.to > pE.from) && (mE(pE, OE, uE), XE = pE.number), lE = pE.to + 1
+         }
+         let pE = EE.changes(OE);
+         return {
+           changes: OE,
+           range: lE.m.range(pE.mapPos(uE.anchor, 1), pE.mapPos(uE.head, 1))
+         }
+       }))
```

#### 66. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1276-L1296` → after: `L16835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16835) · [Before (L1276-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1276-L1296)

```diff
-         this.core = kk, this.afterCall = Rk
-       }
-       canModify(kk, Rk, jk) {
-         const rk = this.core.Ukk(kk, Rk, jk);
-         return this.afterCall(), rk
-       }
-       terrainBlocked(kk, Rk, jk, rk, Yk) {
-         const Qk = this.core.tRk(kk, Rk, jk, rk, Yk);
-         return this.afterCall(), Qk
-       }
-       DC(kk, Rk, jk, rk) {
-         const Yk = this.core.YL(kk, Rk, jk, rk);
-         return this.afterCall(), Yk
-       }
-       blockData(kk, Rk, jk) {
-         const rk = this.core.Tkk(kk, Rk, jk);
- ... (5 more removed lines; see GitHub link above)
+         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = mE, this.timeoutMS = mE, this.callbacks.push(EE)
```

#### 67. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1298-L1300` → after: `L16837-L16848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16837-L16848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16837-L16848) · [Before (L1298-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1298-L1300)

```diff
-       hasServerTarget(kk) {
-         const Rk = this.core.okk(kk);
-         return this.afterCall(), Rk
+       KI() {
+         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
+           this.isTimeExhausted = !0;
+           var EE = this.callbacks.slice();
+           this.callbacks.length = 0, EE.forEach((EE => {
+             try {
+               EE()
+             } catch (mE) {
+               console.error("TimeoutLatch callback error:", mE)
+             }
+           }))
+         }
```

#### 68. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1302-L1304` → after: `L16850-L16851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16850-L16851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16850-L16851) · [Before (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1302-L1304)

```diff
-       entityInteractable(kk) {
-         const Rk = this.core.Kkk(kk);
-         return this.afterCall(), Rk
+       cancel() {
+         this.isCancelled = !0, this.callbacks.length = 0
```

#### 69. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1306-L1308` → after: `L16853-L16854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16853-L16854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16853-L16854) · [Before (L1306-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1306-L1308)

```diff
-       entityCrouching(kk) {
-         const Rk = this.core.Skk(kk);
-         return this.afterCall(), Rk
+       reset() {
+         this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
```

#### 70. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1310-L1312` → after: `L16856-L16857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16856-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16856-L16857) · [Before (L1310-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1310-L1312)

```diff
-       entityDrawn(kk) {
-         const Rk = this.core.qkk(kk);
-         return this.afterCall(), Rk
+       get isDone() {
+         return this.isCancelled || this.isTimeExhausted
```

#### 71. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1314-L1364` → after: `L16859-L16862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16859-L16862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16859-L16862) · [Before (L1314-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1314-L1364)

```diff
-       predictServerPosition(kk, Rk, jk, rk) {
-         const Yk = this.core.Wkk(kk, Rk, jk, rk);
-         return this.afterCall(), Yk
-       }
-       setOtherEntitySetting(kk, Rk, jk) {
-         const rk = this.core.dRk(kk, Rk, jk);
-         return this.afterCall(), rk
-       }
-       entityInfoBatch(kk) {
-         const Rk = this.core.nkk(kk);
-         return this.afterCall(), Rk
-       }
-       entityName(kk) {
-         const Rk = this.core.akk(kk);
-         return this.afterCall(), Rk
-       }
- ... (35 more removed lines; see GitHub link above)
+     }
+     class AX {
+       constructor() {
+         this.interval = null, this.latches = new Set
```

#### 72. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1366-L1368` → after: `L16864-L16865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16864-L16865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16864-L16865) · [Before (L1366-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1366-L1368)

```diff
-       selectSlot(kk) {
-         const Rk = this.core.ERk(kk);
-         return this.afterCall(), Rk
+       add(EE) {
+         this.latches.add(EE), this.start()
```

#### 73. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1370-L1372` → after: `L16867-L16868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16867-L16868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16867-L16868) · [Before (L1370-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1370-L1372)

```diff
-       closeChest() {
-         const kk = this.core.Akk();
-         return this.afterCall(), kk
+       remove(EE) {
+         this.latches.delete(EE), 0 === this.latches.size && this.stop()
```

#### 74. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1374-L1376` → after: `L16870-L16875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16870-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16870-L16875) · [Before (L1374-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1374-L1376)

```diff
-       itemAttributesBatch(kk) {
-         const Rk = this.core.fkk(kk);
-         return this.afterCall(), Rk
+       start() {
+         null === this.interval && (this.interval = setInterval((() => {
+           this.latches.forEach((EE => {
+             EE.KI(), EE.isDone && this.remove(EE)
+           }))
+         }), 1))
```

#### 75. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1378-L1380` → after: `L16877-L16878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16877-L16878) · [Before (L1378-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1378-L1380)

```diff
-       itemNames() {
-         const kk = this.core.FX();
-         return this.afterCall(), kk
+       stop() {
+         null !== this.interval && (clearInterval(this.interval), this.interval = null)
```

#### 76. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1382-L1384` → after: `L16880-L17035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR16880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L16880-L17035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L16880-L17035) · [Before (L1382-L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1382-L1384)

```diff
-       blockProps() {
-         const kk = this.core.ckk();
-         return this.afterCall(), kk
+     }
+     var PX = null,
+       oX = lE.d.define(),
+       JX = [];
+ 
+     function TX(EE) {
+       var {
+         value: mE,
+         selection: XE,
+         onChange: uE,
+         onStatistics: OE,
+         onCreateEditor: DE,
+         onUpdate: qE,
+         extensions: CE = JX,
+         autoFocus: IE,
+         theme: cE = "light",
+ ... (140 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1386-L1388` → after: `L17037-L17123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17037-L17123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17037-L17123) · [Before (L1386-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1386-L1388)

```diff
-       itemProps() {
-         const kk = this.core.Vkk();
-         return this.afterCall(), kk
+     }
+     var yX = XE(1412),
+       bX = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly",  … [truncated]
+       HX = (0, pE.forwardRef)(((EE, mE) => {
+         var {
+           className: XE,
+           value: lE = "",
+           selection: UE,
+           extensions: DE = [],
+           onChange: qE,
+           onStatistics: CE,
+           onCreateEditor: IE,
+           onUpdate: cE,
+           autoFocus: LE,
+           theme: ME = "light",
+           height: eE,
+ ... (71 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1390-L1392` → after: `L17125-L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17125-L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17125-L17135) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1390-L1392)

```diff
-       salvageRecipe(kk) {
-         const Rk = this.core.ARk(kk);
-         return this.afterCall(), Rk
+       for (; mE < arguments.length; mE++) OE(EE, arguments[mE]);
+       return EE
+     }
+ 
+     function OE(EE, mE) {
+       if ("string" == typeof mE) EE.appendChild(document.createTextNode(mE));
+       else if (null == mE);
+       else if (null != mE.nodeType) EE.appendChild(mE);
+       else {
+         if (!Array.isArray(mE)) throw new RangeError("Unsupported child node: " + mE);
+         for (var XE = 0; XE < mE.length; XE++) OE(EE, mE[XE])
```

#### 79. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1394-L1396` → after: `L17137-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17137-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17137-L17174) · [Before (L1394-L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1394-L1396)

```diff
-       craftingView(kk, Rk, jk) {
-         const rk = this.core.Lkk(kk, Rk, jk);
-         return this.afterCall(), rk
+     }
+     XE.d(mE, {
+       b: () => uE
+     })
+   },
+   54011: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+     });
+     const uE = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       OE = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       pE = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class lE {
+       constructor(EE, mE) {
+         this.rules = [];
+         let {
+ ... (22 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1398-L1400` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17176-L17177) · [Before (L1398-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1398-L1400)

```diff
-       directorView() {
-         const kk = this.core.Ikk();
-         return this.afterCall(), kk
+       getRules() {
+         return this.rules.join("\n")
```

#### 81. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1402-L1404` → after: `L17179-L17181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17179-L17181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17179-L17181) · [Before (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1402-L1404)

```diff
-       directorDefaultPose() {
-         const kk = this.core.Dkk();
-         return this.afterCall(), kk
+       static newName() {
+         let EE = pE[uE] || 1;
+         return pE[uE] = EE + 1, "\u037c" + EE.toString(36)
```

#### 82. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1406-L1408` → after: `L17183-L17186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17183-L17186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17183-L17186) · [Before (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1406-L1408)

```diff
-       directorEntity(kk) {
-         const Rk = this.core.bkk(kk);
-         return this.afterCall(), Rk
+       static mount(EE, mE, XE) {
+         let uE = EE[OE],
+           pE = XE && XE.nonce;
+         uE ? pE && uE.setNonce(pE) : uE = new DE(EE, pE), uE.mount(Array.isArray(mE) ? mE : [mE], EE)
```

#### 83. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1410-L1412` → after: `L17188-L17199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17188-L17199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17188-L17199) · [Before (L1410-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1410-L1412)

```diff
-       directorPose(kk, Rk, jk, rk, Yk, Qk) {
-         const wk = this.core.Bkk(kk, Rk, jk, rk, Yk, Qk);
-         return this.afterCall(), wk
+     }
+     let UE = new Map;
+     class DE {
+       constructor(EE, mE) {
+         let XE = EE.ownerDocument || EE,
+           uE = XE.defaultView;
+         if (!EE.head && EE.adoptedStyleSheets && uE.CSSStyleSheet) {
+           let mE = UE.get(XE);
+           if (mE) return EE[OE] = mE;
+           this.sheet = new uE.CSSStyleSheet, UE.set(XE, this)
+         } else this.styleTag = XE.createElement("style"), mE && this.styleTag.setAttribute("nonce", mE);
+         this.modules = [], EE[OE] = this
```

#### 84. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1414-L1416` → after: `L17201-L17223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17201-L17223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17201-L17223) · [Before (L1414-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1414-L1416)

```diff
-       passTimings(kk) {
-         const Rk = this.core.mkk(kk);
-         return this.afterCall(), Rk
+       mount(EE, mE) {
+         let XE = this.sheet,
+           uE = 0,
+           OE = 0;
+         for (let pE = 0; pE < EE.length; pE++) {
+           let mE = EE[pE],
+             lE = this.modules.indexOf(mE);
+           if (lE < OE && lE > -1 && (this.modules.splice(lE, 1), OE--, lE = -1), -1 == lE) {
+             if (this.modules.splice(OE++, 0, mE), XE)
+               for (let EE = 0; EE < mE.rules.length; EE++) XE.insertRule(mE.rules[EE], uE++)
+           } else {
+             for (; OE < lE;) uE += this.modules[OE++].rules.length;
+             uE += mE.rules.length, OE++
+           }
+         }
+         if (XE) mE.adoptedStyleSheets.indexOf(this.sheet) < 0 && (mE.adoptedStyleSheets = [this.sheet, ...mE.adoptedStyleSheets]);
+ ... (7 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/351.js` (Changed code · before: `L1418-L1420` → after: `L17225-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9dfR17225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-9c8226963cc1b0d06d8e6622777327de1b4c6431d3ffdb436a6bb8835b01e9df) · [After (L17225-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/351.js#L17225-L17226) · [Before (L1418-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/351.js#L1418-L1420)

```diff
-       drawCensus() {
-         const kk = this.core.lkk();
-         return this.afterCall(), kk
+       setNonce(EE) {
+         this.styleTag && this.styleTag.getAttribute("nonce") != EE && this.styleTag.setAttribute("nonce", EE)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/352.js` (dgk76.0ac415f8 → 6mv4m.1f885a5a)

- **File**: `bundles/bloxd.io/chunks/js/352.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130)

#### 1. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L4)

```diff
-   43894: (kk, Rk, jk) => {
+   53995: (EE, mE, XE) => {
```

#### 2. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L6-L8` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L6-L28) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L6-L8)

```diff
-       b: () => ck,
-       e: () => Tk,
-       g: () => wk
+       d: () => om,
+       g: () => RE,
+       ChangeSet: () => BE,
+       i: () => im,
+       m: () => wE,
+       o: () => fm,
+       s: () => nE,
+       v: () => sE,
+       x: () => Om,
+       E: () => wm,
+       B: () => Gm,
+       F: () => gm,
+       H: () => ym,
+       I: () => aE,
+       L: () => eE,
+       P: () => bm,
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L10-L12` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L30-L31) · [Before (L10-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L10-L12)

```diff
-     var rk = jk(43901),
-       Yk = jk(7800),
-       Qk = jk(43906);
+     let uE = [],
+       OE = [];
```

#### 4. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L15-L19` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L34-L43) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L15-L19)

```diff
-       return kk.payloadKind === Yk.jc.Msgpack ? (0, rk.e)(kk.payload) : void 0
-     }
- 
-     function Tk(kk, Rk) {
-       if (Rk.payloadKind === Yk.jc.Bytes || Rk.payloadKind === Yk.jc.MsgpackBin) return (0, Qk.d)(kk, Rk.payload)
+       if (EE < 768) return !1;
+       for (let mE = 0, XE = uE.length;;) {
+         let pE = mE + XE >> 1;
+         if (EE < uE[pE]) XE = pE;
+         else {
+           if (!(EE >= OE[pE])) return !0;
+           mE = pE + 1
+         }
+         if (mE == XE) return !1
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L23-L40` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L47-L52) · [Before (L23-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L23-L40)

```diff
-       return null !== kk && "object" === typeof kk
-     }
-   },
-   43912: (kk, Rk, jk) => {
-     jk.d(Rk, {
-       c: () => Ak,
-       f: () => Ck,
-       j: () => Ek,
-       l: () => Uk,
-       n: () => Dk
-     });
-     var rk = jk(7800),
-       Yk = jk(41673);
-     const Qk = new Map,
-       wk = new Set,
-       Tk = new Set;
- ... (2 more removed lines; see GitHub link above)
+       return EE >= 127462 && EE <= 127487
+     }(() => {
+       let EE = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
+       for (let mE = 0, XE = 0; mE < EE.length; mE++)(mE % 2 ? OE : uE).push(XE += EE[mE])
+     })();
+     const UE = 8205;
```

#### 6. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L43-L45` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L55-L74) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L43-L45)

```diff
-       let jk = Qk.get(kk);
-       return jk || (jk = new Set, Qk.set(kk, jk)), jk.add(Rk), () => {
-         jk.delete(Rk)
+       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? qE : CE)(EE, mE, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     }
+ 
+     function qE(EE, mE, XE) {
+       if (mE == EE.length) return mE;
+       mE && cE(EE.charCodeAt(mE)) && LE(EE.charCodeAt(mE - 1)) && mE--;
+       let uE = IE(EE, mE);
+       for (mE += ME(uE); mE < EE.length;) {
+         let OE = IE(EE, mE);
+         if (uE == UE || OE == UE || XE && pE(OE)) mE += ME(OE), uE = OE;
+         else {
+           if (!lE(OE)) break;
+           {
+             let XE = 0,
+               uE = mE - 2;
+             for (; uE >= 0 && lE(IE(EE, uE));) XE++, uE -= 2;
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/352.js` (Changed code · before: `L49-L50` → after: `L79-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458fbab21b31c042067e3ff84e97c3a8c2285f6e...build/bloxd.io/6mv4m.1f885a5a#diff-d622d5c67ed08bd57074314df3929901246e6910d7117853cd173ef2b019e130) · [After (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/6mv4m.1f885a5a/bundles/bloxd.io/chunks/js/352.js#L79-L85) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458fbab21b31c042067e3ff84e97c3a8c2285f6e/bundles/bloxd.io/chunks/js/352.js#L49-L50)

```diff
-     function Ak() {
-       return 0 !== ck
+     function CE(EE, mE, XE) {
+       for (; mE > 0;) {
+         let uE = qE(EE, mE - 2, XE);
+         if (uE < mE) return uE;
+         mE--
+       }
+       return 0
```
