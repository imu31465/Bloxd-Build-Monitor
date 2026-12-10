# Changed — Bundle Modifications Report (Part 018 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `18 / 76` (**289** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/275.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/275.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896)

#### 65. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L832-L834` → after: `L769-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L769-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L769-L773) · [Before (L832-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L832-L834)

```diff
-         return tt()
-       } finally {
-         Rt = null
+         return await Wr(rr)
+       } catch (or) {
+         throw new dr("fetch", rr, {
+           cause: or
+         })
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L838-L842` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L778-L779) · [Before (L838-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L838-L842)

```diff
-     function bt() {
-       const tt = Rt;
-       if (null === tt) return (0, Lt.f)();
-       const pt = (0, Lt.f)(!tt.scanned);
-       return tt.scanned = !0, pt
+     function nr(rr) {
+       Xr = rr
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L844-L852` → after: `L781-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L781-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L781-L813) · [Before (L844-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L844-L852)

```diff
-   },
-   40178: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt
-     });
-     const Lt = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
+     async function Sr(rr, Wr, or) {
+       const mr = Xr,
+         xr = null === mr ? 0 : performance.now();
+       let Vr, Zr = 0;
+       try {
+         const Wr = new Blob([rr.slice()], {
+             type: "image/png"
+           }),
+           xr = createImageBitmap(Wr, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: or
+           });
+         Zr = null === mr ? 0 : performance.now(), Vr = await xr
+       } catch (Rr) {
+         throw new dr("decode", null !== Wr && void 0 !== Wr ? Wr : `${rr.byteLength} bytes`, {
+ ... (17 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L854-L864` → after: `L815-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L815-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L815-L821) · [Before (L854-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L854-L864)

```diff
-   },
-   39677: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Ut,
-       c: () => et,
-       f: () => bt,
-       i: () => mt
-     });
-     var Lt = ht(39662),
-       Rt = ht(9);
-     const At = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
+     let Er = null;
+     const Br = new Map;
+     let Nr = 1;
+     const Ur = new Map,
+       zr = new Map,
+       Dr = new Map;
+     let pr = null;
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L867-L869` → after: `L824-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L824-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L824-L829) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L867-L869)

```diff
-       if (tt instanceof WebAssembly.RuntimeError) return !0;
-       const pt = tt instanceof Error ? tt.stack : void 0;
-       return "string" === typeof pt && At.test(pt)
+       var Wr;
+       if (Er = rr, null !== rr) {
+         null === (Wr = rr.e_) || void 0 === Wr || Wr.call(rr, Qr);
+         for (const [Wr, or] of Br) Lr(rr, Wr, or);
+         Br.clear()
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L873-L879` → after: `L833-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L833-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L833-L837) · [Before (L873-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L873-L879)

```diff
-       var Rt;
-       const bt = tt instanceof Error ? tt.name : "thrown",
-         Ut = (tt instanceof Error && null !== (Rt = tt.stack) && void 0 !== Rt ? Rt : "").split("\n").filter((tt => At.test(tt))).slice(0, 8).map((tt => tt.trim())),
-         Gt = null === pt ? "wasm memory unknown" : `wasm memory ${Math.round(pt/2**20)} MB`,
-         et = null === ht.panic ? "" : `, panic: ${(0,Lt.l)(ht.panic)}`,
-         kt = `${bt}: ${tt instanceof Error?tt.message:String(tt)}`;
-       return `${(0,Lt.q)(ht.kind,ht.refusedBytes)} ${kt} (${Gt})${et}${Ut.length>0?` | ${Ut.join(" < ")}`:""}`
+       Ur.has(Wr) && void 0 !== rr.J_ ? rr.J_(Wr, or) : rr.v_(Wr, or)
+     }
+ 
+     function lr(rr, Wr) {
+       Er ? Lr(Er, rr, Wr) : Br.set(rr, Wr)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L884-L892` → after: `L841-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L841-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L841-L848) · [Before (L884-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L884-L892)

```diff
-       var pt;
-       let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(tt instanceof Error) || !Gt.test(tt.message)) return {};
-       if (!("detached" in ht)) return {
-         arrayBufferDetached: "absent"
-       };
-       return {
-         arrayBufferDetached: (0, Rt.R)(null === (pt = (0, Rt.N)(ht, "detached")) || void 0 === pt ? void 0 : pt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
+       const Wr = Ur.get(rr);
+       void 0 === Wr || Wr.decoding || (Wr.decoding = !0, Sr(Wr.bytes, Wr.url, Wr.orientation).then((or => {
+         Wr.decoding = !1, Ur.get(rr) === Wr ? (Wr.failures = 0, lr(rr, or)) : or.close()
+       }), (or => {
+         Wr.decoding = !1, Wr.failures++, 1 === Wr.failures && console.warn(`shellImages: decoding image ${rr} again failed; trying again until it decodes`, or), setTimeout((() => {
+           Qr(rr)
+         }), Math.min(Vr * 2 ** (Wr.failures - 1), Zr))
+       })))
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L897-L906` → after: `L852-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L852-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L852-L888) · [Before (L897-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L897-L906)

```diff
-       let pt = "[object Object]";
-       try {
-         pt = String(tt)
-       } catch {}
-       if ("[object Object]" !== pt) return pt;
-       try {
-         var ht, Lt;
-         return null !== (ht = null === (Lt = JSON.stringify(tt)) || void 0 === Lt ? void 0 : Lt.slice(0, kt)) && void 0 !== ht ? ht : pt
-       } catch {
-         return pt
+       const Wr = Nr++;
+       return lr(Wr, rr), Wr
+     }
+     async function ar(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mr.G,
+         xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (Vr && "string" === typeof Wr && function() {
+           if (null === pr) {
+             if ("undefined" === typeof window) return !1;
+             let rr = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === rr) try {
+               rr = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             pr = "off" !== rr
+           }
+ ... (21 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L909-L921` → after: `L892-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L892-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L892-L911) · [Before (L909-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L909-L921)

```diff
-   },
-   39662: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Lt,
-       h: () => At,
-       l: () => Gt,
-       o: () => bt,
-       q: () => Rt
-     });
-     const Lt = /^alloc_failed (\d+) bytes$/;
- 
-     function Rt(tt, pt) {
-       return At(tt, pt) ? `trap=alloc_failed ${pt} bytes` : `trap=${tt}`
+     async function Cr(rr, Wr, or, mr) {
+       const Vr = "string" === typeof rr ? rr : null,
+         Zr = await gr(rr, Wr),
+         dr = await Sr(Zr, Vr, or),
+         {
+           width: Rr,
+           height: Xr
+         } = dr,
+         nr = Nr++;
+       return mr && Rr * Xr * 4 >= xr && Ur.set(nr, {
+         bytes: Zr.slice(),
+         url: Vr,
+         orientation: or,
+         decoding: !1,
+         failures: 0
+       }), lr(nr, dr), {
+ ... (4 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L925` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L915-L916) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L925)

```diff
-       return "unreachable" === tt && pt > 0
+       const or = Dr.get(Wr);
+       void 0 !== or && (!or.holders.delete(rr) || or.holders.size > 0) || wr(Wr)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L928-L943` → after: `L919-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L919-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L919-L921) · [Before (L928-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L928-L943)

```diff
-     function bt(tt, pt, ht) {
-       const Lt = function(tt) {
-         return tt instanceof WebAssembly.RuntimeError ? /unreachable/i.test(tt.message) ? "unreachable" : /out of bounds/i.test(tt.message) ? "out_of_bounds" : "runtime_error" : (tt instanceof RangeError || tt instanceof Error && "InternalError" === tt.name) && /call stack|recurs … [truncated]
-       }(tt);
-       if ("unreachable" !== Lt) return {
-         kind: Lt,
-         panic: null,
-         refusedBytes: 0
-       };
-       const Rt = pt(),
-         At = ht();
-       return {
-         kind: Lt,
-         panic: At > 0 ? null : Rt,
-         refusedBytes: At
-       }
+     function fr(rr) {
+       const Wr = Dr.get(rr);
+       void 0 !== Wr && Wr.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${rr} is shared: releaseHeldImage releases it once its last holder does`) : wr(rr)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/275.js` (Changed code · before: `L948` → after: `L925-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896R925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-4d32e92e4df15562c654f3ab6df4115ce5b5fcb4db9261b3285294c3b05ff896) · [After (L925-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/275.js#L925-L930) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/275.js#L948)

```diff
-       return tt.replace(/\s*\n\s*/g, " / ").slice(0, Ut)
+       var Wr;
+       const or = Dr.get(rr);
+       void 0 !== or && (Dr.delete(rr), zr.get(or.key) === or && zr.delete(or.key)), Ur.delete(rr);
+       const mr = Br.get(rr);
+       if (mr) return mr.close(), void Br.delete(rr);
+       null === (Wr = Er) || void 0 === Wr || Wr.q_(rr)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/276.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/276.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651)

#### 1. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/276.js#L4)

```diff
-   39743: (tt, pt, ht) => {
+   39599: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/276.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/276.js#L6-L10)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => Ut,
-       ITEM_SPRITES: () => At,
-       ITEM_SPRITES_WITHOUT_FILE: () => bt,
-       ITEM_SPRITE_RUNS: () => Rt,
-       MAX_SPRITE_ITEM_ID: () => Lt
+       rasterNametag: () => Zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/276.js` (Changed code · before: `L12-L16` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-73afcbf58743160579b96c85e58a4922e295e028cbd6c9535c03a7d25767e651) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/276.js#L8-L74) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/276.js#L12-L16)

```diff
-     const Lt = 10217,
-       Rt = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       At = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       bt = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Ut = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var mr = or(39603),
+       xr = or(39607),
+       Vr = or(39682);
+     async function Zr(rr) {
+       var Wr;
+       await Vr.m.load();
+       const or = {
+           name: rr.name,
+           info: null,
+           colour: null !== (Wr = rr.nameColour) && void 0 !== Wr ? Wr : "default",
+           ranks: rr.ranks,
+           effects: [],
+           health: null,
+           Cg: null,
+           hideNameSeed: null,
+           player: !rr.isYou && void 0 === rr.relation
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/277.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/277.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592)

#### 1. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L2)

```diff
- export const ids = [277, 279];
+ export const ids = [277];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L4-L7)

```diff
-   39781: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => et,
-       g: () => Gt
+   42472: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       openMobLineupPreview: () => Hr,
+       openMobPreview: () => qr,
+       openPetPreview: () => ur
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L12` → after: `L10-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L10-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L10-L62) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L9-L12)

```diff
-     var Lt = ht(39771),
-       Rt = ht(39763);
-     const At = 16,
-       bt = 40;
+     var mr = or(41195),
+       xr = or(41502),
+       Vr = or(42477),
+       Zr = or(41782),
+       dr = or(41790),
+       Rr = or(41660),
+       gr = or(42484),
+       Xr = or(43342),
+       nr = or(43349),
+       Sr = or(40212),
+       Er = or(42486),
+       Br = or(42500),
+       Nr = or(42508),
+       Ur = or(42513),
+       zr = or(42648),
+       Dr = or(42527),
+ ... (37 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L14-L16` → after: `L64-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L64-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L64-L84) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L14-L16)

```diff
- 
-     function Gt(tt) {
-       const pt = kt({
+     const cr = {},
+       br = new Map;
+ 
+     function Gr() {
+       if (null !== hr) return hr;
+       const rr = document.createElement("canvas");
+       rr.classList.add("MobPreviewCanvas");
+       const Wr = new mr.e(rr, !0, {
+         preserveDrawingBuffer: !0
+       });
+       Wr.K4 = (0, pr.f)().Yn.engine.K4;
+       const or = new xr.e(Wr);
+       or.clearColor = new Zr.f(0, 0, 0, 0), or.ambientColor = new Zr.d(1, 1, 1);
+       const gr = new Vr.b("XE", Math.PI / 2, Math.PI / 2, 1, dr.l.Zero(), or),
+         Xr = new Rr.c("light", new dr.l(-.1, 1, -.3), or);
+       return Xr.diffuse = new Zr.d(1, 1, 1), Xr.specular = new Zr.d(1, 1, 1), Xr.groundColor = new Zr.d(.5, .5, .5), or.onBeforeCameraRenderObservable.add((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L18-L36` → after: `L86-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L86-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L86-L104) · [Before (L18-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L18-L36)

```diff
-         x: 0,
-         width: tt.width
-       }, bt);
-       if (null === pt || !(0, Lt.b)(pt.pixels)) return null;
-       const ht = new Uint8Array(pt.cols * pt.rows);
-       for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt] = 0 !== pt.pixels[4 * Lt + 3] ? 1 : 0;
-       return {
-         cols: pt.cols,
-         rows: pt.rows,
-         drawn: ht
-       }
-     }
- 
-     function et(tt) {
-       const pt = kt((0, Rt.b)(tt), At);
-       return null !== pt && (0, Lt.b)(pt.pixels)
- ... (3 more removed lines; see GitHub link above)
+         camera: gr
+       }, hr
+     }
+ 
+     function tr(rr) {
+       return cr[rr] ??= (0, Ur.l)(rr, Gr().xx, !0).catch((Wr => {
+         throw delete cr[rr], Wr
+       })), cr[rr]
+     }
+ 
+     function er(rr) {
+       let Wr = br.get(rr);
+       return Wr || (Wr = Ar.n[rr].loadModel(Gr().xx, !1).then((rr => (rr.YF(!1), rr)), (Wr => {
+         throw br.delete(rr), Wr
+       })), br.set(rr, Wr)), Wr
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L38-L53` → after: `L106-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L106-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L106-L314) · [Before (L38-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L38-L53)

```diff
-         canvas: ht,
-         x: Lt,
-         width: Rt
-       } = tt;
-       if (0 === Rt || 0 === ht.height) return null;
-       if (Ut ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === Ut) return null;
-       const At = Ut.canvas;
-       At.height = Math.min(ht.height, pt), At.width = Math.max(1, Math.round(Rt * At.height / ht.height));
-       const bt = Ut;
-       return bt.imageSmoothingQuality = "high", bt.drawImage(ht, Lt, 0, Rt, ht.height, 0, 0, At.width, At.height), {
-         cols: At.width,
-         rows: At.height,
-         pixels: bt.getImageData(0, 0, At.width, At.height).data
-       }
+         mobType: xr,
+         variation: Vr,
+         animation: Zr
+       } = rr, Rr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, zr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Lr = arguments.length > 3 ? arguments[3] : void 0;
+       const lr = null !== (Wr = null === Rr || void 0 === Rr ? void 0 : Rr.size) && void 0 !== Wr ? Wr : 1,
+         Or = null !== (or = null === Rr || void 0 === Rr ? void 0 : Rr.cosmetics) && void 0 !== or ? or : [],
+         kr = null !== (mr = null === Rr || void 0 === Rr ? void 0 : Rr.eC) && void 0 !== mr ? mr : null;
+       let hr = !1,
+         cr = null,
+         br = null;
+       const {
+         engine: Ir,
+         xx: vr
+       } = Gr(), Mr = vr.onBeforeRenderObservable.add((() => {
+         var rr;
+         null === (rr = br) || void 0 === rr || rr.render(Ir.getDeltaTime())
+ ... (193 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L56` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L317-L327) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L56)

```diff
-   39785: (tt, pt, ht) => {
+   39720: (rr, Wr, or) => {
+     function mr(rr) {
+       let Wr = Vr[rr];
+       const or = rr.split(" ");
+       if (or.splice(or.length - 2, 2), or.length > 0) {
+         const rr = or.join(" "),
+           mr = xr[rr];
+         mr && (Wr = mr)
+       }
+       return Wr
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L59` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L330) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L59)

```diff
-       g: () => Ut
+       f: () => mr
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L61-L135` → after: `L332-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L332-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L332-L349) · [Before (L61-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L61-L135)

```diff
-     var Lt = ht(752),
-       Rt = ht(4218);
-     const At = 30,
-       bt = 1e4;
- 
-     function Ut(tt, pt, ht) {
-       for (const bt of Lt.y) {
-         var At;
-         tt.setCosmetic(bt, null !== (At = pt.cosmetics[bt]) && void 0 !== At ? At : (0, Rt.d)(bt))
-       }
-       const Ut = Promise.all(Lt.y.map((pt => tt.untilDrawn(pt)))).then((() => !0)),
-         Gt = new Promise((tt => {
-           setTimeout((() => {
-             ht((() => {
-               tt(!1)
-             }))
- ... (59 more removed lines; see GitHub link above)
+     const xr = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/277.js` (Changed code · before: `L137-L343` → after: `L351-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c78a0f0179be4fcc5ef63c7c859a646faf811d549723cecaae5e9a1bf9059592) · [After (L351-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/277.js#L351-L356) · [Before (L137-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/277.js#L137-L343)

```diff
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: At.x
-       },
-       Kt = bt.e * Gt.f / Gt.e;
- 
-     function it(tt, pt, ht, Gt) {
-       const Tt = Rt.j.openCharacter(tt, "player");
-       let Ot = !1,
-         rt = !1,
-         it = null,
-         qt = {
-           alpha: Lt.e.player.yaw,
-           beta: Lt.e.player.pitch
-         };
-       let ot = null,
- ... (191 more removed lines; see GitHub link above)
+         "Wood Helmet": [163, 120, 69],
+         "Wood Chestplate": [163, 120, 69],
+         "Wood Leggings": [163, 120, 69],
+         "Wood Boots": [163, 120, 69],
+         "Wood Gauntlets": [163, 120, 69]
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/278.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/278.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L2)

```diff
- export const ids = [278, 279];
+ export const ids = [278];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L4-L20) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L4)

```diff
-   39781: (tt, pt, ht) => {
+   41982: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => mr,
+       h: () => xr
+     });
+     const mr = "The world isn't loaded, so no blocks can be seen.",
+       xr = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42003: (rr, Wr, or) => {
+     function mr(rr) {
+       return !(!rr.lobbyLeaderboardInfo && !rr.lobbyManage)
+     }
+     or.d(Wr, {
+       b: () => mr
+     })
+   },
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L7` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L23-L25) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L7)

```diff
-       g: () => Gt
+       g: () => pr,
+       i: () => Dr,
+       l: () => Ur
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L9-L23` → after: `L27-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L27-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L27-L65) · [Before (L9-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L9-L23)

```diff
-     var Lt = ht(39771),
-       Rt = ht(39763);
-     const At = 16,
-       bt = 40;
-     let Ut = null;
- 
-     function Gt(tt) {
-       const pt = kt({
-         canvas: tt,
-         x: 0,
-         width: tt.width
-       }, bt);
-       if (null === pt || !(0, Lt.b)(pt.pixels)) return null;
-       const ht = new Uint8Array(pt.cols * pt.rows);
-       for (let Lt = 0; Lt < ht.length; Lt++) ht[Lt] = 0 !== pt.pixels[4 * Lt + 3] ? 1 : 0;
+     var mr = or(25),
+       xr = or(41939),
+       Vr = or(39879),
+       Zr = or(41947),
+       dr = or(41926),
+       Rr = or(41956),
+       gr = or(41967);
+ 
+     function Xr(rr) {
+       var Wr, or;
+       const mr = (0, Vr.i)();
+       return mr ? null === (Wr = (0, xr.c)(mr.api, rr[0], rr[1], rr[2])) || void 0 === Wr || null === (or = Wr.persisted) || void 0 === or ? void 0 : or.shared : void 0
+     }
+ 
+     function nr(rr) {
+       return `${rr[0]},${rr[1]},${rr[2]}`
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L25-L54` → after: `L67-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L67-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L67-L177) · [Before (L25-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L25-L54)

```diff
-         cols: pt.cols,
-         rows: pt.rows,
-         drawn: ht
-       }
-     }
- 
-     function et(tt) {
-       const pt = kt((0, Rt.b)(tt), At);
-       return null !== pt && (0, Lt.b)(pt.pixels)
-     }
- 
-     function kt(tt, pt) {
-       let {
-         canvas: ht,
-         x: Lt,
-         width: Rt
- ... (14 more removed lines; see GitHub link above)
+         ...rr,
+         type: Wr,
+         ironChest: or
+       }
+     }
+ 
+     function zr(rr) {
+       const Wr = Xr(rr),
+         or = null === Wr || void 0 === Wr ? void 0 : Wr.ownerDbId,
+         mr = function(rr) {
+           var Wr;
+           let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xr(rr);
+           const mr = nr(rr),
+             xr = Sr.get(mr);
+           return xr ? xr.lastOpened < (null !== (Wr = null === or || void 0 === or ? void 0 : or.passkeyLastUpdated) && void 0 !== Wr ? Wr : 0) ? (Sr.delete(mr), null) : [...xr.tR] : null
+         }(rr, Wr);
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L56` → after: `L179-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L179-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L179-L536) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L56)

```diff
-   39785: (tt, pt, ht) => {
+   41972: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Rr,
+       i: () => Zr,
+       k: () => dr
+     });
+     var mr = or(41910),
+       xr = or(6985),
+       Vr = or(39879);
+ 
+     function Zr() {
+       var rr;
+       const Wr = null === (rr = (0, Vr.i)()) || void 0 === rr ? void 0 : rr.api.localId;
+       return void 0 === Wr || Wr === mr.ld ? null : String(Wr)
+     }
+ 
+ ... (342 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L59` → after: `L539-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L539-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L539-L542) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L59)

```diff
-       g: () => Ut
+       e: () => Fr,
+       g: () => Cr,
+       h: () => Qr,
+       k: () => Lr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L61-L75` → after: `L544-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L544-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L544-L619) · [Before (L61-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L61-L75)

```diff
-     var Lt = ht(752),
-       Rt = ht(4218);
-     const At = 30,
-       bt = 1e4;
- 
-     function Ut(tt, pt, ht) {
-       for (const bt of Lt.y) {
-         var At;
-         tt.setCosmetic(bt, null !== (At = pt.cosmetics[bt]) && void 0 !== At ? At : (0, Rt.d)(bt))
-       }
-       const Ut = Promise.all(Lt.y.map((pt => tt.untilDrawn(pt)))).then((() => !0)),
-         Gt = new Promise((tt => {
-           setTimeout((() => {
-             ht((() => {
-               tt(!1)
+     var mr = or(41991),
+       xr = or(400),
+       Vr = or(2347),
+       Zr = or(2358),
+       dr = or(5636),
+       Rr = or(40608),
+       gr = or(1587),
+       Xr = or(39879),
+       nr = or(7020),
+       Sr = or(3903),
+       Er = or(41926),
+       Br = or(41932),
+       Nr = or(41970);
+     let Ur = null;
+ 
+     function zr(rr) {
+ ... (60 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L77-L80` → after: `L621-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L621-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L621-L717) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L77-L80)

```diff
-           }), bt)
-         }));
-       return Promise.race([Ut, Gt])
-     }
+           }
+         }(),
+         crafting: Nr.c.states.crafting,
+         stationItems: {
+           current() {
+             var rr;
+             return (null === (rr = lr) || void 0 === rr ? void 0 : rr.namesVersion) !== (0, dr.h)() && (lr = {
+               namesVersion: (0, dr.h)(),
+               items: {
+                 enchantable: zr((rr => {
+                   const Wr = (0, dr.e)(rr);
+                   return void 0 !== Wr && null !== Ur && Ur.enchantmentPerksOf(Wr).length > 0 || void 0
+                 })),
+                 salvageable: zr((rr => !(!Dr(rr) || null === (0, Rr.e)(rr)) || void 0))
+               }
+             }), lr.items
+ ... (81 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L82-L84` → after: `L719-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L719-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L719-L726) · [Before (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L82-L84)

```diff
-   39787: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       rasterNametag: () => bt
+   39841: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => mr,
+       g: () => Xr,
+       h: () => Zr,
+       k: () => xr,
+       n: () => dr,
+       o: () => gr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L86-L88` → after: `L728-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L728-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L728-L829) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L86-L88)

```diff
-     var Lt = ht(39795),
-       Rt = ht(39801),
-       At = ht(39902);
+     class mr extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
+       }
+     }
+ 
+     function xr(rr) {
+       return rr instanceof RangeError && /call stack/i.test(rr.message) || rr instanceof Error && "InternalError" === rr.name && /recursion/i.test(rr.message)
+     }
+     const Vr = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+ 
+     function Zr(rr) {
+       var Wr;
+       return rr instanceof WebAssembly.RuntimeError || rr instanceof mr || xr(rr) && Vr.test(null !== (Wr = rr.stack) && void 0 !== Wr ? Wr : "")
+     }
+ 
+ ... (86 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L90-L132` → after: `L831-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L831-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L831-L840) · [Before (L90-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L90-L132)

```diff
-       var pt;
-       await At.i.load();
-       const ht = {
-           name: tt.name,
-           info: null,
-           colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
-           ranks: tt.ranks,
-           effects: [],
-           health: null,
-           ub: null,
-           hideNameSeed: null,
-           player: !tt.isYou && void 0 === tt.relation
-         },
-         bt = document.createElement("canvas");
-       bt.getContext("2d", {
-         willReadFrequently: !0
- ... (27 more removed lines; see GitHub link above)
+       const Wr = Vr;
+       if ((null === Wr || void 0 === Wr ? void 0 : Wr.running) !== rr) throw new Error("the core's session has ended");
+       const or = await Sr(Wr.shell.audio).catch((rr => {
+         throw new mr(rr)
+       }));
+       if (null !== Zr) return Zr;
+       if (Vr !== Wr || rr.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (Zr = or.startGameHost(rr, Wr.shell), null === Zr) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return Zr
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/278.js` (Changed code · before: `L135-L232` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098fR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-c9075e30ced0dcd7dbb0cf786bd47b84f1eceb74a8881c189f69542bf2de098f) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/278.js#L843) · [Before (L135-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/278.js#L135-L232)

```diff
-       return "js"
-     }
- 
-     function Ot() {
-       return () => {}
-     }
- 
-     function rt() {
-       return new Promise((tt => {
-         requestAnimationFrame((() => {
-           tt()
-         }))
-       }))
-     }
-     const ft = {
-       resize: () => {},
- ... (82 more removed lines; see GitHub link above)
+       null !== Zr && (null !== Rr ? Rr.endGameHost(Zr) : Zr.closeGame()), Zr = null, Vr = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/279.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/279.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef)

#### 1. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/279.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/279.js#L4)

```diff
-   39787: (tt, pt, ht) => {
+   39988: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/279.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/279.js#L6)

```diff
-       rasterNametag: () => bt
+       default: () => Qr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L8-L11` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L48) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/279.js#L8-L11)

```diff
-     var Lt = ht(39795),
-       Rt = ht(39801),
-       At = ht(39902);
-     async function bt(tt) {
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(1820),
+       Zr = or(1240),
+       dr = or(125),
+       Rr = or(1329),
+       gr = or(1733),
+       Xr = or(1806),
+       nr = or(5892),
+       Sr = or(1644),
+       Er = or(5832),
+       Br = or(1425);
+     const Nr = 2;
+ 
+     function Ur(rr) {
+       return "firstPartyGame" === rr.type ? {
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L13-L23` → after: `L50-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L50-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/279.js#L50-L61) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/279.js#L13-L23)

```diff
-       await At.i.load();
-       const ht = {
-           name: tt.name,
-           info: null,
-           colour: null !== (pt = tt.nameColour) && void 0 !== pt ? pt : "default",
-           ranks: tt.ranks,
-           effects: [],
-           health: null,
-           ub: null,
-           hideNameSeed: null,
-           player: !tt.isYou && void 0 === tt.relation
+       let {
+         category: or,
+         title: mr,
+         tintColour: xr,
+         layout: Vr,
+         gameCount: Zr,
+         games: dr,
+         landscape: Rr = !1
+       } = rr;
+       const gr = null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.slice(0, Zr)) && void 0 !== Wr ? Wr : [],
+         nr = {
+           "--custom-game-place-tint": xr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L25-L27` → after: `L63-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L63-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/279.js#L63-L167) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/279.js#L25-L27)

```diff
-         bt = document.createElement("canvas");
-       bt.getContext("2d", {
-         willReadFrequently: !0
+         Er = Vr.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
+         Ur = Vr.bigTiles ? 1 : Nr;
+       return (0, Br.jsxs)("div", {
+         className: "CustomGamePlacePanel AnimFadeIn",
+         style: nr,
+         children: [(0, Br.jsx)("h2", {
+           className: "CustomGamePlacePanelHeading",
+           children: (0, Br.jsxs)(Xr.LinkPreserveSearch, {
+             to: `/custom-games/${encodeURIComponent(or)}`,
+             className: "CustomGamePlacePanelTitle SmallTextBold",
+             children: [(0, Br.jsx)("span", {
+               children: mr
+             }), (0, Br.jsx)(Sr.e, {
+               name: "arrow-up"
+             })]
+           })
+ ... (89 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/279.js` (Changed code · before: `L29-L34` → after: `L169-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716efR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-64a4cbaebd21b4e05de9c65c4705ccda67c98d25501b3d001a9698d3ef3716ef) · [After (L169-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/279.js#L169-L212) · [Before (L29-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/279.js#L29-L34)

```diff
-       const [Ut, Gt] = (0, Rt.b)((0, Rt.f)(Lt.d.Nametag, ht), bt, !0);
-       return 0 === Ut || 0 === Gt ? null : {
-         src: bt.toDataURL("image/png"),
-         width: Ut,
-         height: Gt
-       }
+       const Nr = dr.c[Er],
+         Ur = Zr.b[Er],
+         zr = null !== (rr = null === Sr || void 0 === Sr ? void 0 : Sr[Er]) && void 0 !== rr ? rr : null,
+         pr = Lr[Er],
+         Qr = Ur.map(((rr, or) => {
+           var mr;
+           return {
+             id: rr.id,
+             category: rr.category,
+             title: Wr(rr.displayTranslationKey),
+             tintColour: rr.tintColour,
+             layout: pr[or],
+             gameCount: rr.maxGames,
+             games: null !== (mr = null === zr || void 0 === zr ? void 0 : zr[rr.id]) && void 0 !== mr ? mr : null
+           }
+         }));
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/280.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/280.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L4)

```diff
-   39932: (tt, pt, ht) => {
+   40013: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L6-L7)

```diff
-       b: () => Ut,
-       d: () => bt
+       c: () => zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L9-L102` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L8-L18) · [Before (L9-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L9-L102)

```diff
-     var Lt = ht(5683);
-     let Rt = null,
-       At = null;
- 
-     function bt() {
-       return At ??= ht.e(276).then((() => ht(39743))).then((tt => {
-         let {
-           ITEM_SPRITES: pt,
-           ITEM_SPRITES_WITHOUT_FILE: ht,
-           ITEM_FILES_WITHOUT_SPRITE: At
-         } = tt;
-         Rt = function(tt, pt, ht) {
-           const Rt = new Set,
-             At = (0, Lt.p)(pt);
-           let bt = 0;
-           for (const [Lt, Ut] of tt.entries()) Lt === At[bt] ? bt++ : Rt.add(Ut);
- ... (78 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(40019),
+       dr = or(4122),
+       Rr = or(4129);
+     const gr = new Map([
+       [Rr.lb, () => or.e(320).then((() => or(52857))).then((rr => rr.default))]
+     ]);
+     var Xr = or(1644),
+       nr = or(1425);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L130-L152` → after: `L23-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L23-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L23-L40) · [Before (L130-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L130-L152)

```diff
-       return "string" === typeof tt && Mt && null !== (pt = Dt.get(tt.toLowerCase())) && void 0 !== pt ? pt : null
-     }
- 
-     function Xt(tt) {
-       return Ct.add(tt), () => {
-         Ct.delete(tt)
-       }
-     }
-   },
-   39821: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Rt,
-       d: () => bt
-     });
-     var Lt = ht(10481);
- 
- ... (7 more removed lines; see GitHub link above)
+       const [or, xr] = (0, mr.useState)(null);
+       return (0, mr.useEffect)((() => {
+         if (null === rr || Sr.has(rr) || ! function(rr) {
+             return gr.has(rr)
+           }(rr)) return;
+         let Wr = !0;
+         return async function(rr) {
+           const Wr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gr).get(rr);
+           return Wr ? Wr().catch((Wr => (console.error(`Failed to load achievement art for ${rr}`, Wr), null))) : null
+         }(rr).then((or => {
+           null !== or && (Sr.set(rr, or), Wr && xr({
+             scope: rr,
+             art: or
+           }))
+         })), () => {
+           Wr = !1
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L154-L156` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L42-L43) · [Before (L154-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L154-L156)

```diff
-     const At = new Map([
-       ["trophy", Rt(Lt.e)]
-     ]);
+     const Br = 128;
+     let Nr = 0;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L159-L160` → after: `L46-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L46-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L46-L101) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L159-L160)

```diff
-       var pt;
-       return null !== (pt = At.get(tt)) && void 0 !== pt ? pt : null
+       let {
+         src: Wr,
+         silhouette: or
+       } = rr;
+       const [xr] = (0, mr.useState)((() => Nr++)), [Vr, Zr] = (0, mr.useState)(!1);
+       if (Vr) return null;
+       const dr = `AchievementArtOutline${xr}${or?"Silhouette":""}`;
+       return (0, nr.jsxs)("svg", {
+         className: "AchievementIconArt",
+         viewBox: "-8 -8 144 144",
+         children: [(0, nr.jsxs)("filter", {
+           id: dr,
+           colorInterpolationFilters: "sRGB",
+           children: [(0, nr.jsx)("feComponentTransfer", {
+             in: or ? "SourceAlpha" : "SourceGraphic",
+             result: "art",
+ ... (40 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L163` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L141) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L163)

```diff
-   39905: (tt, pt, ht) => {
+   40026: (rr, Wr, or) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L165-L166` → after: `L143-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L143-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L143-L152) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L165-L166)

```diff
-       c: () => kt,
-       g: () => Gt,
+       B: () => Nr,
+       D: () => gr,
+       H: () => Sr,
+       L: () => Er,
+       P: () => nr,
+       T: () => Fr,
+       d: () => Kr,
+       e: () => Lr,
+       f: () => Rr,
+       h: () => zr,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L168` → after: `L154-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L154-L159) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L168)

```diff
-       l: () => et
+       l: () => Qr,
+       m: () => Dr,
+       n: () => pr,
+       r: () => Zr,
+       u: () => Ur,
+       x: () => lr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L170-L173` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L161-L163) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L170-L173)

```diff
-     var Lt = ht(2403);
-     let Rt = null,
-       At = 0;
-     const bt = new Set;
+     var mr = or(4129),
+       xr = or(4122),
+       Vr = or(4692);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L175-L176` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L165-L166) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L175-L176)

```diff
-     function Ut() {
-       return Rt
+     function Zr(rr, Wr) {
+       return rr(`achievements:set_${Wr}`)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L179-L180` → after: `L178-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L178-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L178-L187) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L179-L180)

```diff
-     function Gt() {
-       return At
+     function Rr(rr, Wr, or) {
+       let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const Vr = rr(dr[Wr], {
+         game: Zr(rr, or),
+         minutes: mr.l
+       });
+       return null === xr ? Vr : rr("achievements:countsInWithMaxPerMinute", {
+         where: Vr,
+         max: xr
+       })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L183-L185` → after: `L190-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L190-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L190-L204) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L183-L185)

```diff
-     function et(tt) {
-       Rt = tt, At++, (0, Lt.b)();
-       for (const pt of bt) pt()
+     function gr(rr, Wr, or, Vr) {
+       const dr = Vr.filter((rr => {
+         var Wr;
+         return (null === (Wr = (0, xr.k)(rr)) || void 0 === Wr ? void 0 : Wr.scope) === or
+       })).length;
+       if (or === mr.lb) return 1 === dr ? rr("achievements:toastBackfillAccountOne") : rr("achievements:toastBackfillAccountMany", {
+         count: dr.toLocaleString(Wr)
+       });
+       const Rr = Zr(rr, or);
+       return 1 === dr ? rr("achievements:toastBackfillOne", {
+         game: Rr
+       }) : rr("achievements:toastBackfillMany", {
+         count: dr.toLocaleString(Wr),
+         game: Rr
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L188-L189` → after: `L207-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L207-L213) · [Before (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L188-L189)

```diff
-     function kt(tt) {
-       bt.add(tt)
+     function Xr(rr, Wr, or) {
+       const mr = or.amount.toLocaleString(Wr);
+       return 1 === or.amount ? rr(`achievements:reward_${or.currency}_one`, {
+         count: mr
+       }) : rr(`achievements:reward_${or.currency}_many`, {
+         count: mr
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L201-L204` → after: `L216-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L216-L220) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L201-L204)

```diff
-     function bt() {
-       return Rt ??= ht.e(83).then((() => ht(46e3))).catch((tt => {
-         throw Rt = null, tt
-       })), Rt
+     function nr(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
+       return or <= 0 || null === (0, Vr.e)(mr) ? null : rr("achievements:seasonPassXp", {
+         xp: or.toLocaleString(Wr)
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L207-L213` → after: `L223-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L223-L227) · [Before (L207-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L207-L213)

```diff
-     function Ut() {
-       return At ??= Promise.all([bt(), (0, Lt.d)()]).then((tt => {
-         let [pt] = tt;
-         return pt
-       }), (tt => {
-         throw At = null, tt
-       })), At
+     function Sr(rr, Wr, or, mr) {
+       const xr = nr(rr, Wr, or),
+         Vr = null === xr ? [] : [xr];
+       for (const Zr of mr) Vr.push(Xr(rr, Wr, Zr));
+       return Vr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L242-L243` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L230-L240) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L242-L243)

```diff
-     function ft(tt) {
-       return "object" !== typeof tt || null === tt || Array.isArray(tt) ? void 0 : tt
+     function Er(rr, Wr, or, mr, xr) {
+       const Vr = Sr(rr, Wr, or, mr);
+       if (0 === Vr.length) return null;
+       const dr = 1 === Vr.length ? Vr[0] : rr("achievements:claimAnd", {
+         first: Vr.slice(0, -1).join(", "),
+         last: Vr.at(-1)
+       });
+       return null === xr ? dr : rr("achievements:toastClaimIn", {
+         what: dr,
+         game: Zr(rr, xr)
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L248-L252` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L244) · [Before (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L248-L252)

```diff
-       return "string" === typeof tt ? (0, Gt.o)(tt, pt) : pt
-     }
- 
-     function qt(tt) {
-       return it(tt.width, kt)
+       return rr(`achievements:difficulty_${Wr}`)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L256-L442` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L248) · [Before (L256-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L256-L442)

```diff
-       var ht;
-       const Lt = null !== (ht = tt.applyTo) && void 0 !== ht ? ht : "both";
-       return "both" === Lt || Lt === pt
-     }
- 
-     function It(tt) {
-       const pt = qt(tt);
-       return "glow" === tt.style ? pt * mt : Math.ceil(pt / 2) + 1
-     }
- 
-     function Qt(tt, pt, ht) {
-       var Lt, kt;
-       const Qt = null !== (Lt = ft(tt.info)) && void 0 !== Lt ? Lt : {},
-         Yt = "string" === typeof tt.name ? tt.name : "",
-         Bt = Qt.subtitle;
-       if (Array.isArray(Qt.content) && 0 === Qt.content.length && !(Array.isArray(Bt) && Bt.length > 0)) return null;
- ... (171 more removed lines; see GitHub link above)
+       return Wr.hidden ? rr("achievements:secretTitle") : Wr.definition.title
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L446-L451` → after: `L252-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L252-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L252-L254) · [Before (L446-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L446-L451)

```diff
-       const ht = "number" === typeof tt ? tt : "string" === typeof tt ? Number(tt.replace("px", "")) : NaN;
-       return Number.isFinite(ht) && ht > 0 ? ht : pt
-     }
- 
-     function Tt(tt) {
-       return kt(tt) ? tt : void 0
+       return rr("achievements:tier", {
+         tier: `${Wr.index}/${Wr.count}`
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L454-L456` → after: `L257-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L257-L260) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L454-L456)

```diff
-     function Ot(tt) {
-       const pt = "number" === typeof tt ? Lt.z[tt] : tt;
-       return "string" === typeof pt && Object.hasOwn(Lt.j, pt) ? Lt.j[pt] : void 0
+     function zr(rr, Wr) {
+       return Wr.hidden ? Wr.definition.hint ? rr("achievements:secretHint", {
+         hint: Wr.definition.hint
+       }) : "" : Wr.definition.description
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L460` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L264) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L460)

```diff
-       return "string" === typeof tt ? tt : kt(tt) ? "string" === typeof tt.translationKey ? pt.translate(tt.translationKey, tt.params).map((tt => "string" === typeof tt ? tt : tt.icon)).join("") : "string" === typeof tt.entityName ? pt.shownPlayerName(tt.entityName) : "" : void 0 … [truncated]
+       return null !== Wr.unlockedAt || Wr.hidden || null === Wr.progressLimit ? null : rr(`achievements:progressLimit_${Wr.progressLimit}`)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L463-L518` → after: `L267-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L267-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L267-L276) · [Before (L463-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L463-L518)

```diff
-     function ft(tt, pt, ht, Lt) {
-       if (!Array.isArray(tt)) return [];
-       const At = [];
-       for (const et of tt) {
-         var bt, Gt;
-         if (kt(et) && "chatTag" in et) {
-           At.push({
-             kind: "rank",
-             rank: et
-           });
-           continue
-         }
-         if (kt(et) && "icon" in et && !("mainRGB" in et)) {
-           const tt = Tt(et.style);
-           At.push({
-             kind: "icon",
- ... (40 more removed lines; see GitHub link above)
+     function pr(rr, Wr, or) {
+       const mr = rr(`achievements:rarity_${or.tier}`);
+       if (or.percent > 0 && or.percent < .1) return rr("achievements:rarityUnderTenth", {
+         tier: mr
+       });
+       const xr = or.percent < 1 ? 1 : 0;
+       return rr("achievements:rarityLine", {
+         tier: mr,
+         percent: (Math.floor(or.percent * 10 ** xr) / 10 ** xr).toLocaleString(Wr, {
+           maximumFractionDigits: xr
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L520-L525` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L278) · [Before (L520-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L520-L525)

```diff
-       }
-       return At
-     }
- 
-     function Kt(tt) {
-       return void 0 !== tt && "rank" !== tt.kind
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L529-L531` → after: `L282-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L282-L286) · [Before (L529-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L529-L531)

```diff
-       const ht = Kt(tt),
-         Lt = Kt(pt);
-       return void 0 === tt && !Lt || !ht && void 0 === pt ? 0 : ht !== Lt ? .5 * Ut.HORIZONTAL_PADDING : 0
+       return new Date(1e3 * Wr).toLocaleDateString(rr, {
+         day: "numeric",
+         month: "short",
+         year: "numeric"
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L534-L535` → after: `L289-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L289-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L289-L294) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L534-L535)

```diff
-     function qt(tt) {
-       return "rank" === tt.kind ? Ut.DEFAULT_FONT_SIZE : tt.size
+     function Lr(rr, Wr) {
+       return new Date(Wr).toLocaleDateString(rr, {
+         month: "short",
+         year: "numeric",
+         timeZone: "UTC"
+       })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L539-L542` → after: `L298-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L298-L300) · [Before (L539-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L539-L542)

```diff
-       return "icon" === tt.kind ? tt.size : "rank" === tt.kind ? tt.rank.icon === Lt.m ? At.c + Ut.HORIZONTAL_PADDING : function(tt, pt) {
-         const ht = pt.rankIcon(tt.rank.icon);
-         return ht ? Gt * (ht.width / ht.height) : Gt
-       }(tt, ht) + Ut.HORIZONTAL_PADDING : (ht.glyphsShown(tt.text), pt.font = et(tt.size), pt.measureText(tt.text).width)
+       return rr(`achievements:timeLeft_${or.unit}`, {
+         count: or.count.toLocaleString(Wr)
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L546-L640` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L304-L306) · [Before (L546-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L546-L640)

```diff
-       if (0 === tt.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let Lt = 0;
-       for (const bt of tt) Lt = Math.max(Lt, qt(bt));
-       const Rt = [];
-       let At = it(void 0, tt[0]);
-       for (let bt = 0; bt < tt.length; bt++) {
-         const Lt = At;
-         At += ot(tt[bt], pt, ht), At += it(tt[bt], tt[bt + 1]), Rt.push({
-           x: Lt,
-           width: At - Lt
-         })
-       }
- ... (79 more removed lines; see GitHub link above)
+       return rr("achievements:endsIn", {
+         time: lr(rr, Wr, or)
+       })
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L643-L644` → after: `L309-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L309-L314) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L643-L644)

```diff
-     function Mt(tt, pt, ht, Lt, Rt, At) {
-       tt.save(), tt.translate(ht, Lt), tt.scale(Rt, Rt), tt.fillStyle = At, tt.fill(pt), tt.restore()
+     function Fr(rr, Wr, or) {
+       return rr("achievements:levelProgress", {
+         value: or.xpIntoLevel.toLocaleString(Wr),
+         target: or.xpForNextLevel.toLocaleString(Wr),
+         next: (or.level + 1).toLocaleString(Wr)
+       })
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L647` → after: `L317-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L317-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L317-L321) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L647)

```diff
-   39902: (tt, pt, ht) => {
+   39999: (rr, Wr, or) => {
+     const mr = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_ … [truncated]
+     (0, or(1329).b)(mr)
+   },
+   40036: (rr, Wr, or) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L649` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L323) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L649)

```diff
-       b: () => hp,
+       c: () => Lr,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L651-L657` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L325) · [Before (L651-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L651-L657)

```diff
-       h: () => Et,
-       i: () => Jt,
-       k: () => tp,
-       l: () => pp,
-       o: () => mp,
-       p: () => St,
-       r: () => ct
+       h: () => lr
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L659-L694` → after: `L327-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L327-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L327-L340) · [Before (L659-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L659-L694)

```diff
-     var Lt = ht(6370),
-       Rt = ht(6395),
-       At = ht(37457),
-       bt = ht(5678),
-       Ut = ht(5675),
-       Gt = ht(1699),
-       et = ht(39804),
-       kt = ht(97),
-       mt = ht(1472),
-       Tt = ht(39826),
-       Ot = ht(39905),
-       rt = ht(432),
-       ft = ht(39913);
-     const Kt = "Jetbrains Mono",
-       it = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       qt = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
- ... (20 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1952),
+       Vr = or.n(xr),
+       Zr = or(684),
+       dr = or(699),
+       Rr = or(2136),
+       gr = or(1793),
+       Xr = or(1972),
+       nr = or(1966),
+       Sr = or(1267);
+     const Er = new(Vr())({
+         ttl: 6e4,
+         max: 100
+       }),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L747` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L344) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L747)

```diff
-       Ht++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Dt.clear(), Mt.clear(), Ct = !1, Vt = "all") : "none" === Vt && (Vt = "notBoards");
+       Er.clear();
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L821-L822` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L349-L350) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L821-L822)

```diff
-       if ("none" === Vt || null === tt) return;
-       tt(yt, "all" === Vt ? 0 : Nt, new Uint8Array(0)) && (Vt = "none")
+       var Wr, or, mr;
+       return `${null!==(Wr=rr.playerUrlId)&&void 0!==Wr?Wr:""}|${null!==(or=rr.playerLowerCaseName)&&void 0!==or?or:""}|${null!==(mr=rr.achScope)&&void 0!==mr?mr:""}|${!0===rr.achAll}`
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L824-L825` → after: `L352-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L352-L354) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L824-L825)

```diff
-     const Lp = new Map,
-       Rp = new Map;
+     const zr = new Set([420, 435]),
+       Dr = new WeakSet;
+     const pr = 1500;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L827-L829` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L356-L357) · [Before (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L827-L829)

```diff
-     function Ap(tt, pt, ht) {
-       var Lt;
-       const Rt = ht ? `${tt}#${ht.join(",")}` : tt,
+     function Kr(rr, Wr) {
+       const or = Ur(Wr),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L831-L840` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L359-L360) · [Before (L831-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L831-L840)

```diff
-       if (At) return At.image;
-       const bt = {
-         image: null !== (Lt = Rp.get(Rt)) && void 0 !== Lt ? Lt : null
-       };
-       return Lp.set(Rt, bt), pt().then((async tt => {
-         if (null === tt) return null;
-         const pt = new Image;
-         pt.crossOrigin = "anonymous", pt.src = tt, await pt.decode();
-         const Lt = await createImageBitmap(pt);
-         if (!ht) return Lt;
+       if ((null === mr || void 0 === mr ? void 0 : mr.userContext) === rr) return mr.response;
+       const xr = async function(rr, Wr) {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L842-L851` → after: `L362-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L362-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L362-L367) · [Before (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L842-L851)

```diff
-           return function(tt, pt) {
-             let [ht, Lt, Rt] = pt;
-             const At = (0, et.d)(tt.width, tt.height),
-               {
-                 canvas: bt
-               } = At;
-             return At.drawImage(tt, 0, 0), At.globalCompositeOperation = "multiply", At.fillStyle = `rgb(${ht}, ${Lt}, ${Rt})`, At.fillRect(0, 0, bt.width, bt.height), At.globalCompositeOperation = "destination-in", At.drawImage(tt, 0, 0), bt
-           }(Lt, ht)
-         } finally {
-           Lt.close()
+           return await rr()
+         } catch (mr) {
+           var or;
+           if (!(mr instanceof Zr.e) || 429 !== mr.httpCode) throw mr;
+           if (await (0, dr.L)((0, Xr.h)(Math.max(pr, null !== (or = mr.retryAfterMs) && void 0 !== or ? or : 0))), !Wr()) throw Dr.add(mr), mr;
+           return rr()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L853-L869` → after: `L369-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L369-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L369-L388) · [Before (L853-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L853-L869)

```diff
-       })).then((tt => {
-         Lp.get(Rt) === bt && Rp.delete(Rt), tt !== bt.image && (bt.image = tt, St(!1))
-       }), (pt => {
-         console.warn(`[bloxd-wasm-client] text icon ${tt} did not load`, pt), Lp.get(Rt) === bt && (Lp.delete(Rt), Rp.delete(Rt), null !== bt.image && St(!1))
-       })), bt.image
-     }(0, Ot.c)((() => {
-       Rp.clear();
-       for (const [tt, {
-           image: pt
-         }] of Lp) null !== pt && Rp.set(tt, pt);
-       Lp.clear(), St(!1)
-     }));
-     const bp = new Set(Lt.c),
-       Up = new Set(["CubeBlock", "SlabBlock", "StairsBlock"]);
- 
-     function Gp() {
- ... (1 more removed lines; see GitHub link above)
+       }((() => gr.e.makeSocialApiRequest("/social/get-player-achievements", rr, Wr)), (() => {
+         var rr;
+         return (null === (rr = Er.get(or)) || void 0 === rr ? void 0 : rr.response) === xr
+       })).then((rr => function(rr) {
+         var Wr, or;
+         return null === rr.achView ? rr : {
+           ...rr,
+           achReleasedScopes: null !== (Wr = rr.achReleasedScopes) && void 0 !== Wr ? Wr : [],
+           achOwnAll: null !== (or = rr.achOwnAll) && void 0 !== or ? or : null
+         }
+       }(rr)));
+       return Er.set(or, {
+         userContext: rr,
+         response: xr
+       }), xr.catch((rr => {
+         var Wr;
+ ... (4 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L873-L934` → after: `L392-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L392-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L392-L395) · [Before (L873-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L873-L934)

```diff
-       return bp.has(tt) ? Ap(`icon:${tt}`, (async () => {
-         var pt, ht;
-         return null !== (pt = null === (ht = (0, Ot.j)()) || void 0 === ht ? void 0 : ht.textureUrl(tt)) && void 0 !== pt ? pt : (await (0, jt.c)()).ingameIconUrl(tt)
-       })) : null
-     }
-     let kp = "unasked";
-     const mp = {
-       get canSeeRealPlayerNames() {
-         return kt.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return kt.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return xt
-       },
- ... (46 more removed lines; see GitHub link above)
+       return rr.urlId ? {
+         playerUrlId: rr.urlId
+       } : {
+         playerLowerCaseName: rr.name.toLowerCase()
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/280.js` (Changed code · before: `L948` → after: `L400-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bd79462126ff5294473a115ebf634580235ec42f57ca4d48d0accb1f9c68d8e9) · [After (L400-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/280.js#L400-L453) · [Before (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/280.js#L948)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
+       const {
+         userContext: Wr,
+         isUserContextUpdating: or
+       } = (0, Sr.d)(), xr = null === rr || void 0 === rr ? void 0 : rr.playerUrlId, Vr = null === rr || void 0 === rr ? void 0 : rr.playerLowerCaseName, Zr = null === rr || void 0 === rr ? void 0 : rr.achScope, dr = null === rr || void 0 === rr ? void 0 : rr.achAll, Rr = rr && Ur … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [nr, Er] = (0, mr.useState)(0);
+       return (0, mr.useEffect)((() => {
+         const rr = () => {
+           Er((rr => rr + 1))
+         };
+         return Br.add(rr), () => {
+           Br.delete(rr)
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L4-L13)

```diff
-   39804: (tt, pt, ht) => {
-     function Lt(tt, pt, ht) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, pt).getContext("2d", ht);
-       const Lt = document.createElement("canvas");
-       return Lt.width = tt, Lt.height = pt, Lt.getContext("2d", ht)
-     }
- 
-     function Rt(tt, pt) {
-       return tt.getContext("2d", pt)
-     }
+   40021: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L16-L17` → after: `L7-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L7-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L7-L701) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L16-L17)

```diff
-       d: () => Lt
-     })
+       c: () => Sr,
+       f: () => nr
+     });
+     var mr = or(4129);
+ 
+     function xr(rr) {
+       return Number.isInteger(rr) && rr > 0 && rr <= mr.p
+     }
+ 
+     function Vr(rr, Wr, or, Vr) {
+       const Rr = (0, mr.wb)(Wr);
+       return void 0 === Wr.reward || Vr && xr(Wr.reward) || Rr.push(`reward must be an integer 1-${mr.p}, in a set with a reward`), (0, mr.rb)(rr) || Rr.push(`id must match ${mr.f} and not be a prototype key`), Wr.progress && (Object.hasOwn(or, Wr.progress.counter) || Rr.push(`pr … [truncated]
+     }
+     const Zr = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
+ 
+     function dr(rr) {
+ ... (679 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L19-L26` → after: `L703-L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L703-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L703-L720) · [Before (L19-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L19-L26)

```diff
-   39913: (tt, pt, ht) => {
-     function Lt() {
-       return ht(39921)
-     }
- 
-     function Rt() {
-       return ht(39923)
-     }
+   40043: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       f: () => Br,
+       g: () => nr
+     });
+     var mr = or(37512);
+     const xr = !1,
+       Vr = 12e3,
+       Zr = 101,
+       dr = mr.d,
+       Rr = (() => {
+         const rr = (Vr / 1e3) ** (1 / (Zr - 2)),
+           Wr = 1e3 / dr,
+           or = [0, 0];
+         for (let mr = 2; mr <= Zr; mr++) or.push(or[mr - 1] + Math.round(Wr * rr ** (mr - 2)) * dr);
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L29-L30` → after: `L723-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L723-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L723-L772) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L29-L30)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(tt)
-     }
+       return rr < Zr ? Rr[rr + 1] - Rr[rr] : Vr
+     }
+ 
+     function Xr(rr) {
+       return rr <= Zr ? Rr[Math.max(rr, 1)] : Rr[Zr] + (rr - Zr) * Vr
+     }
+ 
+     function nr(rr) {
+       let Wr;
+       if (rr >= Rr[Zr]) Wr = Zr + Math.floor((rr - Rr[Zr]) / Vr);
+       else
+         for (Wr = 1; Rr[Wr + 1] <= rr;) Wr++;
+       return {
+         level: Wr,
+         xpIntoLevel: rr - Xr(Wr),
+         xpForNextLevel: gr(Wr)
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L32-L42` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L774-L775) · [Before (L32-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L32-L42)

```diff
-       e: () => At,
-       g: () => Lt,
-       i: () => Rt
-     })
-   },
-   40175: (tt, pt, ht) => {
-     function Lt(tt) {
-       return "fetch" === tt || "timeout" === tt || "integrity" === tt ? "download" : "browser"
-     }
-     ht.d(pt, {
-       e: () => Rt,
+       b: () => Rr,
+       f: () => dr,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L46-L49` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L778) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L46-L49)

```diff
-       n: () => bt,
-       p: () => et,
-       q: () => Lt,
-       t: () => At
+       o: () => Er
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L51-L112` → after: `L780-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L780-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L780-L789) · [Before (L51-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L51-L112)

```diff
-     const Rt = "https://discord.gg/playbloxd";
- 
-     function At(tt, pt) {
-       return "download" === tt ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === tt || "noContext" === tt || "graphicsLost" === tt ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${tt}Title`,
-         help: `wasmUnsupported:${tt}Help${pt?"App":""}`,
-         helpValues: {},
- ... (46 more removed lines; see GitHub link above)
+     var mr = or(128),
+       xr = or(4122),
+       Vr = or(4129),
+       Zr = or(4119);
+     const dr = 3,
+       Rr = 64,
+       gr = 20,
+       Xr = 64,
+       nr = 1;
+     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L116-L137` → after: `L793-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L793-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L793-L814) · [Before (L116-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L116-L137)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
-     }
- 
-     function kt(tt, pt, ht) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: ht ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
- ... (6 more removed lines; see GitHub link above)
+         unlocks: (0, mr.j)(),
+         claims: (0, mr.j)(),
+         counters: (0, mr.j)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, mr.j)(),
+         companions: (0, mr.j)(),
+         announcedOutOfGame: [],
+         schema: nr,
+         unknownFields: (0, mr.j)()
+       }
+     }
+ 
+     function Er(rr) {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L140-L144` → after: `L817-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L817-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/281.js#L817-L880) · [Before (L140-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/281.js#L140-L144)

```diff
-   39921: (tt, pt, ht) => {
-     tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   39923: (tt, pt, ht) => {
-     tt.exports = ht.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   40019: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => Zr,
+       h: () => dr
+     });
+     var mr = or(4122),
+       xr = or(4129),
+       Vr = or(40021);
+     class Zr {
+       constructor(rr) {
+         this.sets = rr, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
+         const Wr = rr.filter((rr => rr.games === xr.A));
+         if (1 !== Wr.length) throw new Error(`Expected one global achievement set, got ${Wr.length}`);
+         this.globalSet = Wr[0];
+         for (const or of rr) this.add(or);
+         for (const or of this.setsByGame.values()) or.sort(((rr, Wr) => rr.games.length - Wr.games.length))
+ ... (48 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/282.js#L4)

```diff
-   44228: (tt, pt, ht) => {
+   40066: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L7` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L10) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/282.js#L6-L7)

```diff
-       d: () => Lt,
-       f: () => Rt
+       b: () => Xr,
+       f: () => dr,
+       i: () => gr,
+       j: () => Rr,
+       n: () => pr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L25` → after: `L12-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L12-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/282.js#L12-L41) · [Before (L9-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/282.js#L9-L25)

```diff
-     const Lt = "The world isn't loaded, so no blocks can be seen.",
-       Rt = "The world isn't loaded, so nothing in it can be seen."
-   },
-   43441: (tt, pt, ht) => {
-     function Lt(tt) {
-       return !(!tt.lobbyLeaderboardInfo && !tt.lobbyManage)
-     }
-     ht.d(pt, {
-       c: () => Lt
-     })
-   },
-   40909: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Rt,
-       e: () => Lt
-     });
- ... (1 more removed lines; see GitHub link above)
+     var mr = or(705),
+       xr = or(2106),
+       Vr = or(7003);
+     class Zr {
+       constructor(rr, Wr) {
+         this.width = rr, this.capacity = Wr, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(rr * Wr)
+       }
+       push(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const or = this.data,
+           mr = this.next * this.width;
+         for (let xr = 0; xr < this.width; xr++) or[mr + xr] = rr[Wr + xr];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L27-L158` → after: `L43-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L43-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/282.js#L43-L47) · [Before (L27-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/282.js#L27-L158)

```diff
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   40917: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => At,
-       e: () => Rt
-     });
-     let Lt = () => null;
- 
-     function Rt(tt) {
-       Lt = tt
-     }
- ... (116 more removed lines; see GitHub link above)
+         idle: 0,
+         pn: 1,
+         ror: 2,
+         Wor: 3,
+         LE: 4
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L161` → after: `L50-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L50-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/282.js#L50-L264) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/282.js#L161)

```diff
-         writeOnBoard(tt) {
+         none: 0,
+         skipped: 1,
+         paced: 2,
+         drawn: 3
+       },
+       Xr = {
+         lockGained: 1,
+         lockLost: 2,
+         lockError: 3,
+         visible: 4,
+         hidden: 5,
+         focus: 6,
+         blur: 7,
+         jsClient: 8,
+         wasmClient: 9,
+         droppedCopies: 10,
+ ... (199 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L163-L215` → after: `L266-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L266-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/282.js#L266-L361) · [Before (L163-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/282.js#L163-L215)

```diff
-           let {
-             pos: ht,
-             text: Lt,
-             Ie: Rt,
-             textSize: bt
-           } = tt;
-           null === (pt = (0, At.k)()) || void 0 === pt || pt.send(Ut.c.UpdateBoard, (0, Ut.Y)({
-             qe: ht,
-             oe: Lt,
-             Ie: Rt,
-             Qe: bt
-           }))
-         },
-         writeBook(tt) {
-           var pt;
-           let {
- ... (37 more removed lines; see GitHub link above)
+           const or = null !== document.pointerLockElement;
+           if (gr.n.mouseMove(rr, or), !this.topicOn) return;
+           const mr = this.tally,
+             {
+               movementX: xr,
+               movementY: Vr
+             } = rr;
+           mr.events++, mr.pointers.set(this.pointerType, (null !== (Wr = mr.pointers.get(this.pointerType)) && void 0 !== Wr ? Wr : 0) + 1);
+           const Zr = Math.max(Math.abs(xr), Math.abs(Vr));
+           mr.eventMax = Math.max(mr.eventMax, Zr), Zr > 0 && ("touch" !== this.pointerType || this.pointerMoved) && mr.pointerMoves++, Zr >= 200 && (mr.bigEvents++, this.eventOutlier(`big mousemove (${xr}, ${Vr}) at ${Sr(rr.timeStamp)} ms, lock ${or?"held":"free"}`))
+         }, this.onLockChange = () => {
+           const rr = document.pointerLockElement;
+           rr ? gr.n.lockGained() : gr.n.change(gr.b.lockLost), this.topicOn && (0, xr.k)("look", `pointer lock ${rr?`gained (${rr.tagName.toLowerCase()})`:"lost"} at ${Sr(performance.now())} ms`)
+         }, this.onLockError = () => {
+           gr.n.change(gr.b.lockError), this.topicOn && (0, xr.k)("look", `pointer lock request failed at ${Sr(performance.now())} ms`)
+         }, this.onVisibility = () => {
+ ... (80 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L219-L260` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/282.js#L365-L366) · [Before (L219-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/282.js#L219-L260)

```diff
-       const pt = null === (tt = (0, At.k)()) || void 0 === tt ? void 0 : tt.api.localId;
-       return void 0 === pt || pt === Lt.jd ? null : String(pt)
-     }
- 
-     function Ut(tt) {
-       const pt = (0, At.k)();
-       if (null !== pt) return tt(pt);
-       let ht = null;
-       const Lt = (0, Rt.v)((() => {
-         const pt = (0, At.k)();
-         null !== pt && null === ht && (Lt(), ht = tt(pt))
-       }));
-       return () => {
-         var tt;
-         Lt(), null === (tt = ht) || void 0 === tt || tt()
-       }
- ... (26 more removed lines; see GitHub link above)
+       null === (rr = Nr) || void 0 === rr || rr.endTake()
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L263-L596` → after: `L369-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L369-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/282.js#L369-L381) · [Before (L263-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/282.js#L263-L596)

```diff
-       var tt, pt;
-       return null !== (tt = null === (pt = (0, Lt.k)()) || void 0 === pt ? void 0 : pt.itemBridgeSources) && void 0 !== tt ? tt : At.c
-     }
- 
-     function Ut(tt) {
-       return {
-         current: () => bt().states[tt].current(),
-         watch: pt => (0, Rt.j)((ht => {
-           const Lt = ht.itemBridgeSources.states[tt];
-           return pt(Lt.current()), Lt.watch(pt)
-         }))
-       }
-     }
- 
-     function Gt(tt) {
-       return {
- ... (318 more removed lines; see GitHub link above)
+       var rr;
+       null === (rr = Nr) || void 0 === rr || rr.droppedCopy()
+     }
+     async function pr(rr) {
+       var Wr;
+       null === (Wr = Nr) || void 0 === Wr || Wr.takeRecords();
+       const {
+         clientHintsRead: mr,
+         debugDeviceLines: xr
+       } = await or.e(39).then((() => or(37090)));
+       await mr, gr.n.save({
+         ...rr,
+         device: xr()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/283.js#L4)

```diff
-   57772: (tt, pt, ht) => {
+   40071: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/283.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/283.js#L6-L9)

```diff
-       d: () => Kt,
-       g: () => Ut,
-       i: () => bt,
-       m: () => et
+       showInterestPopup: () => Rr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L11-L34` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L13) · [Before (L11-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/283.js#L11-L34)

```diff
-     var Lt = ht(41327),
-       Rt = ht(43006),
-       At = ht(43e3);
- 
-     function bt(tt, pt, ht, Lt) {
-       const Rt = At.w;
-       pt.fill(0), tt.gravity.toArray(pt, Rt.gravity), tt.colorDead.toArray(pt, Rt.colorDead), ht[Rt.ramp] = tt.useRampGradients ? 1 : 0;
-       const bt = tt.getColorGradients(),
-         Ut = Tt(tt, bt, "colour", Lt);
-       ht[Rt.colorCount] = Ut;
-       for (let At = 0; At < Ut; At++) {
-         var Gt;
-         const tt = bt[Ot(bt, At)];
-         pt[Rt.colorPositions + At] = tt.gradient, tt.color1.toArray(pt, Rt.color1 + 4 * At), (null !== (Gt = tt.color2) && void 0 !== Gt ? Gt : tt.color1).toArray(pt, Rt.color2 + 4 * At)
-       }
-       const et = tt.getVelocityGradients(),
- ... (8 more removed lines; see GitHub link above)
+     or(6369);
+     var mr = or(68),
+       xr = or(1604),
+       Vr = or(6371),
+       Zr = or(6048),
+       dr = or(1425);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L128-L129` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/283.js#L17) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/283.js#L128-L129)

```diff
-         urls: [...pt],
-         built: ht()
+         saved: !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L131-L439` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/283.js#L19-L22) · [Before (L131-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/283.js#L131-L439)

```diff
-       return Ut.push(et), et.built.catch((() => {
-         Ut.splice(Ut.indexOf(et), 1)
-       })), et.built
-     }
-   },
-   57766: (tt, pt, ht) => {
-     function Lt() {
-       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
-       const pt = new Set;
-       return (ht, Lt) => {
-         pt.has(ht) || (pt.add(ht), console.warn(tt + Lt))
-       }
-     }
-     ht.d(pt, {
-       c: () => Lt
-     })
- ... (293 more removed lines; see GitHub link above)
+       return xr.NotificationProvider.showCustomPopup({
+         body: Wr => (0, dr.jsx)(gr, {
+           onSave: or => {
+             rr.saved = !0, (0, Zr.p)(or), Wr()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L441-L443` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/283.js#L24) · [Before (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/283.js#L441-L443)

```diff
-           format: "rgba8unorm",
-           mipLevelCount: zt(ht, Lt),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
+           onSkip: Wr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L445-L733` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/283.js#L26-L30) · [Before (L445-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/283.js#L445-L733)

```diff
-         Ut = (pt, ht, Lt, At) => {
-           tt.queue.writeTexture({
-             texture: bt,
-             mipLevel: ht
-           }, pt, {
-             bytesPerRow: 4 * Lt,
-             rowsPerImage: At
-           }, {
-             width: Lt,
-             height: At,
-             depthOrArrayLayers: Rt
-           })
-         };
-       Ut(pt, 0, ht, Lt);
-       let Gt = 1;
-       for (const et of function*(tt, pt, ht, Lt) {
- ... (273 more removed lines; see GitHub link above)
+         middleScreenPopupClassName: "InterestPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         onClose: () => {
+           rr.saved || (0, Zr.r)("popup")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1703-L2390` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/283.js#L36-L46) · [Before (L1703-L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/283.js#L1703-L2390)

```diff
-       return void 0 !== tt.uv
-     }
- 
-     function EL(tt) {
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const ht = function(tt) {
-         if (!tt) return "fn bloxdTextureSize(bloxdSpMipLevel: f32) -> vec2u {\n\treturn vec2u(1u);\n}\nfn bloxdTexel(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> vec4f {\n\treturn vec4f(1.0);\n}\n";
-         if (aL(tt)) return function(tt) {
-           const {
-             texture: pt,
-             cells: ht,
-             layers: Lt
-           } = tt, Rt = `textureDimensions(${pt}, bloxdSpLevel)`, At = ht ? `max(vec2u(vec2f(${Rt}) / ${ht}), vec2u(1u))` : Rt, bt = ht ? `fn bloxdSpOwnTexel(bloxdSpCellIndex: f32, bloxdSpUv: vec2f, bloxdSpLevel: u32) -> vec4f {\n\tlet bloxdSpSize = ${At};\n\tlet bloxdSpIndex = u3 … [truncated]
-           let Ut;
-           if (ht)
-             if (1 === Lt.length) Ut = `\treturn bloxdSpOwnTexel(${Lt[0]}, bloxdSpUv, bloxdSpLevel);\n`;
- ... (672 more removed lines; see GitHub link above)
+       let {
+         onSave: Wr,
+         onSkip: or
+       } = rr;
+       return (0, mr.useEffect)((() => {
+         (0, Zr.m)()
+       }), []), (0, dr.jsx)(Vr.d, {
+         onSave: Wr,
+         onSkip: or,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [66, 284];
+ export const ids = [284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L8672` → after: `L4-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L140) · [Before (L4-L8672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L8672)

```diff
-   42823: (tt, pt, ht) => {
-     var Lt = {
-       "./combat_1.png": 42826,
-       "./dungeon_crumbling_crypt.png": 42835,
-       "./dungeon_frozen_hollow.png": 42843,
-       "./dungeon_wildwood_grove.png": 42852,
-       "./dungeons.png": 42859,
-       "./farming_1.png": 42863,
-       "./fishing_1.png": 42872,
-       "./hub.png": 42877,
-       "./island.png": 42882,
-       "./mining_1.png": 42884,
-       "./mining_1_bridge.png": 42891,
-       "./mining_1_gallery.png": 42893,
-       "./mining_1_hollow.png": 42899,
-       "./mining_1_village.png": 42901
- ... (8653 more removed lines; see GitHub link above)
+   40094: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => gW,
+       f: () => KW,
+       h: () => BW,
+       l: () => nW,
+       n: () => NW,
+       q: () => EW,
+       t: () => LW,
+       u: () => SW,
+       v: () => zW
+     });
+     const mr = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       xr = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       Vr = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       Zr = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+ ... (121 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8674-L8698` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L142) · [Before (L8674-L8698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8674-L8698)

```diff
-         }), (0, rR.jsxs)("div", {
-           className: "SkyblockPortalTransitTitle",
-           children: [(0, rR.jsx)("div", {
-             className: "SkyblockPortalTransitBand",
-             "aria-hidden": "true"
-           }), !Rt && (0, rR.jsx)("span", {
-             className: "SkyblockPortalTransitEyebrow",
-             children: ht("skyblockGame:portalTransitHeading")
-           }), (0, rR.jsx)("strong", {
-             className: "SkyblockPortalTransitZone",
-             children: ht(Lt.zoneNameKey)
-           })]
-         })]
-       }, Lt.token)
-     }));
- 
- ... (9 more removed lines; see GitHub link above)
+         })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8700` → after: `L144-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L144-L147) · [Before (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8700)

```diff
-     }
+     const gW = new Map([...ZW].map((rr => {
+       const Wr = Object.keys(dW).filter((Wr => Wr.startsWith(rr) && /^[A-Z]/.test(Wr.slice(rr.length))));
+       return [rr, Wr]
+     })));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8703-L8715` → after: `L150-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L150-L152) · [Before (L8703-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8703-L8715)

```diff
-       return {
-         x: tt.left + tt.width / 2,
-         y: tt.top + tt.height / 2
-       }
-     }
- 
-     function vb() {
-       var tt;
-       const pt = null === (tt = document.querySelector(".HotBar")) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
-       return pt && pt.width > 0 ? nb(pt) : {
-         x: window.innerWidth / 2,
-         y: window.innerHeight - 40
-       }
+       const Wr = RW.get(rr);
+       if (void 0 === Wr) throw new Error(`Invalid sound name ${rr} (not in any sound group)`);
+       return Wr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8719-L8753` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L156) · [Before (L8719-L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8719-L8753)

```diff
-       let {
-         items: pt,
-         origins: ht,
-         target: Lt
-       } = tt;
-       return (0, rR.jsx)("div", {
-         className: "SkyblockDailyRewardFlyingItems",
-         children: pt.map(((tt, pt) => {
-           const Rt = ht[pt];
-           return (0, rR.jsx)("span", {
-             className: "SkyblockDailyRewardFlyingItem",
-             style: {
-               left: `${Rt.x}px`,
-               top: `${Rt.y}px`,
-               "--item-dx": Lt.x - Rt.x + "px",
-               "--item-dy": Lt.y - Rt.y + "px",
- ... (19 more removed lines; see GitHub link above)
+       return XW(rr).group
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8757-L8786` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L160) · [Before (L8757-L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8757-L8786)

```diff
-       let {
-         origin: pt,
-         target: ht,
-         count: Lt
-       } = tt;
-       const Rt = [];
-       for (let At = 0; At < Lt; At++) {
-         const tt = yb(At, Lt);
-         Rt.push((0, rR.jsx)("span", {
-           className: "SkyblockDailyRewardCoin",
-           style: {
-             left: `${pt.x}px`,
-             top: `${pt.y}px`,
-             "--coin-bx": `${tt.x}px`,
-             "--coin-by": `${tt.y}px`,
-             "--coin-dx": ht.x - pt.x + "px",
- ... (14 more removed lines; see GitHub link above)
+       return XW(rr).file
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8790-L8808` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L164) · [Before (L8790-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8790-L8808)

```diff
-       let {
-         day: pt
-       } = tt;
-       const ht = Mt[pt - 1];
-       return (0, rR.jsxs)(rR.Fragment, {
-         children: [(0, rR.jsxs)("span", {
-           className: "SkyblockDailyRewardFooterReward",
-           children: [(0, rR.jsx)(eR.e, {
-             itemName: "Gold Coin",
-             amount: 0
-           }), (0, mR.e)(ht.dailyRewardCoins)]
-         }), ht.dailyRewardItems.map((tt => (0, rR.jsxs)("span", {
-           className: "SkyblockDailyRewardFooterReward",
-           children: [(0, rR.jsx)(eR.e, {
-             itemName: tt.dailyRewardItemName,
-             amount: 0
- ... (3 more removed lines; see GitHub link above)
+       return RW.has(rr)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8811-L8845` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L167-L168) · [Before (L8811-L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8811-L8845)

```diff
-     function xb(tt) {
-       let {
-         day: pt
-       } = tt;
-       const ht = jt(pt);
-       return (0, rR.jsx)("ol", {
-         className: "SkyblockDailyRewardStrip",
-         children: Mt.map(((tt, Lt) => {
-           const Rt = Lt + 1;
-           return (0, rR.jsxs)("li", {
-             className: AR()("SkyblockDailyRewardTile", {
-               Claimed: Rt < pt && Rt !== ht,
-               Today: Rt === pt,
-               Tomorrow: Rt === ht,
-               Jackpot: Rt === Ct
-             }),
- ... (19 more removed lines; see GitHub link above)
+     function BW(rr, Wr) {
+       return NW(rr).includes(Wr)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8849-L8946` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L172-L173) · [Before (L8849-L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8849-L8946)

```diff
-       let {
-         view: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, TR.A)(), Lt = (0, Dt.useRef)(null), Rt = (0, Dt.useRef)(null), [At, bt] = (0, Dt.useState)(null);
-       (0, Dt.useLayoutEffect)((() => {
-         var tt;
-         const pt = null === (tt = Lt.current) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
-         if (pt) {
-           var ht, At;
-           const tt = Array.from(null !== (ht = null === (At = Rt.current) || void 0 === At ? void 0 : At.children) && void 0 !== ht ? ht : [], (tt => nb(tt.getBoundingClientRect())));
-           bt({
-             origin: nb(pt),
-             target: Fb(),
-             itemOrigins: tt,
- ... (82 more removed lines; see GitHub link above)
+       if (!(rr in dW)) throw new Error(`Invalid sound group ${rr}`);
+       return Object.keys(dW[rr].sounds)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8948-L8957` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L175) · [Before (L8948-L8957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8948-L8957)

```diff
-     const Vb = (0, Dt.memo)((function(tt) {
-         let {
-           controller: pt
-         } = tt;
-         const ht = (0, OR.i)(Mh, pt.getSnapshot());
-         return ht ? (0, rR.jsx)(Hb, {
-           view: ht
-         }, ht.token) : null
-       })),
-       cb = "Gold Coin";
+     const UW = new Map;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8960` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L178-L179) · [Before (L8960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8960)

```diff
-       return 650 + 220 * tt
+       let Wr = UW.get(rr);
+       return void 0 === Wr && (Wr = [...RW.keys()].filter((Wr => Wr.startsWith(rr))), UW.set(rr, Wr)), Wr
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8964-L8966` → after: `L185-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L185-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L185-L193) · [Before (L8964-L8966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8964-L8966)

```diff
-       return {
-         "--letter-delay": `${zb(tt)}ms`,
-         "--letter-land": `${zb(tt)+300}ms`
+       const Wr = zW(rr),
+         or = Wr[Math.floor(Math.random() * Wr.length)];
+       if (Wr.length > 1) {
+         const Wr = function(rr, Wr) {
+           const or = `${Wr}\n${rr}`;
+           let mr = pW.get(or);
+           return void 0 === mr && (mr = zW(rr).filter((rr => RW.get(rr).group === Wr)), pW.set(or, mr)), mr
+         }(rr, RW.get(or).group);
+         Wr.length > 1 ? DW.set(or, Wr) : DW.delete(or)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8971-L9920` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L199) · [Before (L8971-L9920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L8971-L9920)

```diff
-       let {
-         letterCount: pt
-       } = tt;
-       return (0, rR.jsxs)("div", {
-         className: "SkyblockMailboxArt",
-         "aria-hidden": "true",
-         children: [(0, rR.jsx)("img", {
-           className: "SkyblockMailboxFrame",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
-           alt: ""
-         }), (0, rR.jsx)("img", {
-           className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
-           alt: ""
-         }), (0, rR.jsx)("img", {
-           className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
- ... (934 more removed lines; see GitHub link above)
+       return DW.get(rr)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L10426` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L202) · [Before (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L10426)

```diff
-   42756: (tt, pt, ht) => {
+   40100: (rr, Wr, or) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L10428` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L204) · [Before (L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L10428)

```diff
-       c: () => At,
+       e: () => mr,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L10431-L10758` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L207-L208) · [Before (L10431-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L10431-L10758)

```diff
-     var Lt = ht(432);
-     const Rt = (0, Lt.Mb)([0, 0, -1]),
-       At = [{
-         name: "S",
-         bearing: (0, Lt.Mb)([0, 0, 1])
-       }, {
-         name: "E",
-         bearing: (0, Lt.Mb)([-1, 0, 0])
-       }, {
-         name: "N",
-         bearing: Rt
-       }, {
-         name: "W",
-         bearing: (0, Lt.Mb)([1, 0, 0])
-       }]
-   },
- ... (312 more removed lines; see GitHub link above)
+     const mr = "__default",
+       xr = ["end", "stop", "playerror"];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L10761-L10775` → after: `L211-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L211-L216) · [Before (L10761-L10775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L10761-L10775)

```diff
-       let ht;
-       const At = new yt(tt, new rt(tt, pt));
-       return {
-         onCreate(tt) {
-           ht = tt,
-             function() {
-               return "undefined" !== typeof window && (tt = (0, Rt.isMobile)(), pt = (0, Lt.b)(), tt && null !== pt && xt.has(pt));
-               var tt, pt
-             }() && At.drawNoParticles()
-         },
-         onAfterRender(tt) {
-           At.onAfterRender(ht, tt)
-         },
-         onClose() {
-           At.dispose()
+       const or = () => {
+         if (function(rr) {
+             return "loaded" === rr.state() && !rr.playing() && !rr._playLock
+           }(rr)) {
+           for (const Wr of xr) rr.off(Wr, or);
+           rr.unload(), null === Wr || void 0 === Wr || Wr()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L10777` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/284.js#L218-L220) · [Before (L10777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/284.js#L10777)

```diff
-       }
+       };
+       for (const mr of xr) rr.on(mr, or);
+       or()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/285.js#L4)

```diff
-   40201: (tt, pt, ht) => {
+   40181: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L6-L20` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L16) · [Before (L6-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/285.js#L6-L20)

```diff
-       default: () => Bt
-     });
-     var Lt = ht(1330),
-       Rt = ht.n(Lt),
-       At = ht(1857),
-       bt = ht(1324),
-       Ut = ht(123),
-       Gt = ht(1418),
-       et = ht(1762),
-       kt = ht(1847),
-       mt = ht(5976),
-       Tt = ht(1679),
-       Ot = ht(5911),
-       rt = ht(1504);
-     const ft = 2;
+       PartyStripFigures: () => Nr
+     });
+     var mr = or(68),
+       xr = or(6422),
+       Vr = or(37476),
+       Zr = or(40189),
+       dr = or(40216),
+       Rr = or(6405),
+       gr = or(39570),
+       Xr = or(39577),
+       nr = or(6413);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L23-L32` → after: `L19-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/285.js#L19-L80) · [Before (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/285.js#L23-L32)

```diff
-       return "firstPartyGame" === tt.type ? {
-         type: "game",
-         gameNameWithVariation: tt.gameNameWithVariation
-       } : {
-         type: "preview",
-         preview: tt.preview
-       }
-     }
- 
-     function it(tt) {
+       return (0, gr.b)(rr)
+     }
+     class Er {
+       constructor(rr, Wr, or) {
+         this.container = rr, this.onDone = or, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.yn = () => {
+           this.frame++;
+           let rr = !1,
+             Wr = 0;
+           if (this.keys.forEach(((or, mr) => {
+               var xr;
+               if (void 0 !== nr.e.current().still(or)) return;
+               Wr++;
+               const Vr = function(rr, Wr, or) {
+                 const mr = rr.getBoundingClientRect(),
+                   xr = mr.left + Wr * mr.width / or,
+                   Vr = mr.left + (Wr + 1) * mr.width / or,
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L34-L35` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/285.js#L82-L84) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/285.js#L34-L35)

```diff
-         game: pt,
-         showPlaceholder: ht
+         people: Wr,
+         onShown: or,
+         onStills: gr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L37-L45` → after: `L86-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L86-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/285.js#L86-L219) · [Before (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/285.js#L37-L45)

```diff
-       return null !== pt ? (0, rt.jsx)(Ot.g, {
-         source: Kt(pt),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : ht ? (0, rt.jsx)(Ot.e, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       const Xr = (0, mr.useRef)(null),
+         nr = (0, mr.useRef)(or);
+       nr.current = or;
+       const Sr = (0, mr.useRef)(!1),
+         Nr = (0, mr.useRef)(null),
+         Ur = Wr.map((rr => Object.entries((0, xr.j)(rr.cosmetics)))),
+         zr = JSON.stringify(Ur),
+         Dr = (0, mr.useMemo)((() => {
+           const rr = Ur.map(((rr, Wr) => ({
+             cosmetics: rr,
+             size: 0 === Wr ? Rr.h : Rr.k,
+             eC: null,
+             animation: Zr.h,
+             lift: Rr.e
+           })));
+           return {
+ ... (118 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L50-L212` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/285.js#L224) · [Before (L50-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/285.js#L50-L212)

```diff
-       let {
-         category: ht,
-         title: Lt,
-         tintColour: Rt,
-         layout: At,
-         gameCount: bt,
-         games: Ut,
-         landscape: Gt = !1
-       } = tt;
-       const et = null !== (pt = null === Ut || void 0 === Ut ? void 0 : Ut.slice(0, bt)) && void 0 !== pt ? pt : [],
-         mt = {
-           "--custom-game-place-tint": Rt
-         },
-         Ot = At.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
-         Kt = At.bigTiles ? 1 : ft;
-       return (0, rt.jsxs)("div", {
- ... (147 more removed lines; see GitHub link above)
+       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   40222: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => it
+   53216: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       PostMatchWinners: () => Er
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L9)

```diff
-     var Lt = ht(64),
-       Rt = ht(1330),
+     var mr = or(68),
+       xr = or(1247),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L11-L45` → after: `L11-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L11-L19) · [Before (L11-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L11-L45)

```diff
-       bt = ht(40227),
-       Ut = ht(4129),
-       Gt = ht(4137);
-     const et = new Map([
-       [Gt.db, () => ht.e(355).then((() => ht(55356))).then((tt => tt.default))]
-     ]);
-     var kt = ht(1679),
-       mt = ht(1504);
-     const Tt = new Map;
- 
-     function Ot(tt) {
-       var pt;
-       const [ht, Rt] = (0, Lt.useState)(null);
-       return (0, Lt.useEffect)((() => {
-         if (null === tt || Tt.has(tt) || ! function(tt) {
-             return et.has(tt)
- ... (19 more removed lines; see GitHub link above)
+       Zr = or(37476),
+       dr = or(40189),
+       Rr = or(40216),
+       gr = or(2376),
+       Xr = or(40499),
+       nr = or(40505),
+       Sr = or(1425);
+     const Er = (0, mr.memo)((function(rr) {
+       var Wr, or;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L47-L48` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L21) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L47-L48)

```diff
-         src: pt,
-         silhouette: ht
+         view: xr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L50-L85` → after: `L23-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L23-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L23-L59) · [Before (L50-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L50-L85)

```diff
-       const [Rt] = (0, Lt.useState)((() => ft++)), [At, bt] = (0, Lt.useState)(!1);
-       if (At) return null;
-       const Ut = `AchievementArtOutline${Rt}${ht?"Silhouette":""}`;
-       return (0, mt.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, mt.jsxs)("filter", {
-           id: Ut,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, mt.jsx)("feComponentTransfer", {
-             in: ht ? "SourceAlpha" : "SourceGraphic",
-             result: "art",
-             children: (0, mt.jsx)("feFuncA", {
-               type: "table",
-               tableValues: "0 1 1 1"
-             })
- ... (20 more removed lines; see GitHub link above)
+       const Er = (0, gr.j)("players"),
+         Br = (0, mr.useRef)(null),
+         Nr = xr.winners.slice(0, (0, Xr.p)(xr)),
+         Ur = xr.winners.length - Nr.length,
+         zr = (0, mr.useMemo)((() => Nr.map((rr => ({
+           cosmetics: (0, Xr.c)(rr, Er.byId),
+           size: 1.15,
+           eC: null,
+           animation: dr.h
+         })))), [xr.Cn]),
+         Dr = (0, mr.useMemo)((() => ({
+           figures: zr,
+           shown: zr.map((() => !0))
+         })), [zr]);
+       return (0, Rr.d)(Br, Zr.f, Dr), (0, Sr.jsxs)("div", {
+         className: "PostMatchWinners",
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L87-L136` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L61-L64) · [Before (L87-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L87-L136)

```diff
-           }) : (0, mt.jsx)("feComposite", {
-             in: "art",
-             in2: "outline",
-             operator: "over"
-           })]
-         }, Ut), (0, mt.jsx)("image", {
-           href: pt,
-           width: rt,
-           height: rt,
-           filter: `url(#${Ut})`,
-           onError: () => {
-             bt(!0)
-           }
-         })]
-       })
-     }
- ... (34 more removed lines; see GitHub link above)
+           }, rr.index)))
+         }), Ur > 0 && (0, Sr.jsxs)("div", {
+           className: "PostMatchWinnersMore SmallTextBold",
+           children: ["+", Ur]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L141` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L69) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L141)

```diff
-   40239: (tt, pt, ht) => {
+   40216: (rr, Wr, or) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L143-L149` → after: `L71-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L71-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L71-L96) · [Before (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L143-L149)

```diff
-       B: () => ft,
-       C: () => et,
-       G: () => Tt,
-       K: () => Ot,
-       L: () => mt,
-       O: () => Dt,
-       d: () => It,
+       d: () => Vr
+     });
+     var mr = or(68),
+       xr = or(5164);
+ 
+     function Vr(rr, Wr, or) {
+       const Vr = (0, mr.useRef)(null),
+         {
+           width: Zr,
+           height: dr
+         } = (0, xr.d)(rr);
+       (0, mr.useEffect)((() => {
+         const or = Wr(rr.current);
+         return Vr.current = or, () => {
+           or.close(), Vr.current = null
+         }
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L151-L159` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L98) · [Before (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L151-L159)

```diff
-       h: () => Gt,
-       j: () => it,
-       k: () => rt,
-       m: () => Bt,
-       n: () => qt,
-       q: () => ot,
-       t: () => bt,
-       v: () => Kt,
-       y: () => Yt
+       h: () => Rr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L161-L163` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L100-L101) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L161-L163)

```diff
-     var Lt = ht(4137),
-       Rt = ht(4129),
-       At = ht(4659);
+     var mr = or(40200),
+       xr = or(40192);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L166-L204` → after: `L104-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L104-L111) · [Before (L166-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L166-L204)

```diff
-       return tt(`achievements:set_${pt}`)
-     }
-     const Ut = {
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
-     };
- 
-     function Gt(tt, pt, ht) {
-       let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const At = tt(Ut[pt], {
-         game: bt(tt, ht),
- ... (23 more removed lines; see GitHub link above)
+       let [or, mr, xr] = rr;
+       return [0, .5, 1].map((rr => ({
+         timeFraction: rr,
+         rotation: {
+           EZ: "catmull-rom-spline",
+           point: [or, mr, xr + (.5 === rr ? Wr : 0)]
+         }
+       })))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L208-L213` → after: `L115-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L115-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L115-L144) · [Before (L208-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L208-L213)

```diff
-       const Lt = ht.amount.toLocaleString(pt);
-       return 1 === ht.amount ? tt(`achievements:reward_${ht.currency}_one`, {
-         count: Lt
-       }) : tt(`achievements:reward_${ht.currency}_many`, {
-         count: Lt
-       })
+       return {
+         RZ: 3200,
+         loop: !0,
+         XZ: {
+           Root: {
+             timeline: [0, .5, 1].map((rr => ({
+               timeFraction: rr,
+               position: {
+                 EZ: "catmull-rom-spline",
+                 point: [0, .5 === rr ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((rr => ({
+               timeFraction: rr,
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L215-L241` → after: `L146-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L146-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L146-L158) · [Before (L215-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L215-L241)

```diff
- 
-     function mt(tt, pt, ht) {
-       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return ht <= 0 || null === (0, At.e)(Lt) ? null : tt("achievements:seasonPassXp", {
-         xp: ht.toLocaleString(pt)
-       })
-     }
- 
-     function Tt(tt, pt, ht, Lt) {
-       const Rt = mt(tt, pt, ht),
-         At = null === Rt ? [] : [Rt];
-       for (const bt of Lt) At.push(kt(tt, pt, bt));
-       return At
-     }
- 
-     function Ot(tt, pt, ht, Lt, Rt) {
- ... (11 more removed lines; see GitHub link above)
+     const dr = Zr([0, 0, 0], [0, 0, 0], .07),
+       Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
+       gr = Zr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Xr = Zr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
+       Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
+   },
+   40192: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr,
+       f: () => Vr
+     });
+     const mr = new WeakMap;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L244-L345` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L161) · [Before (L244-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L244-L345)

```diff
-       return tt(`achievements:difficulty_${pt}`)
-     }
- 
-     function ft(tt, pt) {
-       return pt.hidden ? tt("achievements:secretTitle") : pt.definition.title
-     }
- 
-     function Kt(tt, pt) {
-       return tt("achievements:tier", {
-         tier: `${pt.index}/${pt.count}`
-       })
-     }
- 
-     function it(tt, pt) {
-       return pt.hidden ? pt.definition.hint ? tt("achievements:secretHint", {
-         hint: pt.definition.hint
- ... (86 more removed lines; see GitHub link above)
+       return mr.set(rr, Wr), rr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L349-L453` → after: `L165-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/286.js#L165-L166) · [Before (L349-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/286.js#L349-L453)

```diff
-       var pt, ht, Lt;
-       return `${null!==(pt=tt.playerUrlId)&&void 0!==pt?pt:""}|${null!==(ht=tt.playerLowerCaseName)&&void 0!==ht?ht:""}|${null!==(Lt=tt.achScope)&&void 0!==Lt?Lt:""}|${!0===tt.achAll}`
-     }
-     const it = new Set([420, 435]),
-       qt = new WeakSet;
-     const ot = 1500;
- 
-     function It(tt, pt) {
-       const ht = Kt(pt),
-         Lt = Ot.get(ht);
-       if ((null === Lt || void 0 === Lt ? void 0 : Lt.userContext) === tt) return Lt.response;
-       const Rt = async function(tt, pt) {
-         try {
-           return await tt()
-         } catch (Lt) {
-           var ht;
- ... (89 more removed lines; see GitHub link above)
+       var Wr;
+       return null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   40231: (tt, pt, ht) => {
+   40203: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L7-L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L7-L8)

```diff
-       f: () => Tt,
-       i: () => mt
+       i: () => Zr,
+       m: () => xr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L10-L23` → after: `L10-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L10-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L64) · [Before (L10-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L23)

```diff
-     var Lt = ht(4137);
- 
-     function Rt(tt) {
-       return Number.isInteger(tt) && tt > 0 && tt <= Lt.s
-     }
- 
-     function At(tt, pt, ht, At) {
-       const Gt = (0, Lt.rb)(pt);
-       return void 0 === pt.reward || At && Rt(pt.reward) || Gt.push(`reward must be an integer 1-${Lt.s}, in a set with a reward`), (0, Lt.kb)(tt) || Gt.push(`id must match ${Lt.k} and not be a prototype key`), pt.progress && (Object.hasOwn(ht, pt.progress.counter) || Gt.push(`pr … [truncated]
-     }
-     const bt = "retiresAt must be an ISO time with a time zone, such as 2026-12-14T16:00:00Z";
- 
-     function Ut(tt) {
-       return void 0 === tt || /(Z|[+-]\d\d:\d\d)$/.test(tt) && !Number.isNaN(Date.parse(tt))
+     const mr = 1024,
+       xr = 16,
+       Vr = 36e4;
+     class Zr {
+       constructor(rr) {
+         this.boneCount = rr, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * rr), this.position = new Float64Array(3 * rr), this.scale = new Float64Array(3 * rr).fill(1), this.touched = new Uint8Arra … [truncated]
+       }
+       clampToLimits() {
+         for (let rr = 0; rr < this.boneCount; rr++)
+           if (0 !== this.touched[rr])
+             for (let Wr = 3 * rr; Wr < 3 * rr + 3; Wr++) {
+               const rr = this.rotation[Wr],
+                 or = this.position[Wr],
+                 Zr = this.scale[Wr];
+               rr >= -36e4 && rr <= Vr || (this.rotation[Wr] = Rr(rr, Vr)), or >= -1024 && or <= mr || (this.position[Wr] = Rr(or, mr)), Zr >= -xr && Zr <= xr || (this.scale[Wr] = Rr(Zr, xr, 1))
+             }
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L27-L700` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L68-L69) · [Before (L27-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L27-L700)

```diff
-       return void 0 === pt || void 0 !== tt.retiresAt && Date.parse(tt.retiresAt) <= Date.parse(pt) ? tt : {
-         ...tt,
-         retiresAt: pt
-       }
-     }
-     const et = function(tt) {
-         var pt, ht, et, kt, mt;
-         const Tt = null !== (pt = tt.counters) && void 0 !== pt ? pt : {},
-           Ot = function(tt) {
-             const pt = [],
-               ht = tt.scope === Lt.db;
-             (0, Lt.kb)(tt.scope) || pt.push(`scope must match ${Lt.k} and not be a prototype key`), ht !== (tt.games === Lt.y) ? pt.push(`games is "${Lt.y}" exactly for the ${Lt.db} set`) : 0 === tt.games.length && pt.push("games must list at least one analytics id"), Number.isNa … [truncated]
-             const {
-               seedVersion: Rt = null
-             } = tt;
-             null === Rt || Number.isInteger(Rt) && Rt > 0 || pt.push("seedVersion must be a positive integer");
- ... (658 more removed lines; see GitHub link above)
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(rr) ? or : Math.min(Wr, Math.max(-Wr, rr))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L703-L772` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L72) · [Before (L703-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L703-L772)

```diff
-   40255: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Rt,
-       d: () => rt,
-       g: () => mt
-     });
-     var Lt = ht(37529);
-     const Rt = !1,
-       At = 12e3,
-       bt = 101,
-       Ut = Lt.d,
-       Gt = (() => {
-         const tt = (At / 1e3) ** (1 / (bt - 2)),
-           pt = 1e3 / Ut,
-           ht = [0, 0];
-         for (let Lt = 2; Lt <= bt; Lt++) ht.push(ht[Lt - 1] + Math.round(pt * tt ** (Lt - 2)) * Ut);
- ... (54 more removed lines; see GitHub link above)
+   40200: (rr, Wr, or) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L775-L778` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L75) · [Before (L775-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L775-L778)

```diff
-       e: () => Ut,
-       f: () => Tt,
-       h: () => et,
-       j: () => Ot
+       e: () => dr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L780-L809` → after: `L77-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L77-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L77-L162) · [Before (L780-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L780-L809)

```diff
-     var Lt = ht(131),
-       Rt = ht(4129),
-       At = ht(4137),
-       bt = ht(4120);
-     const Ut = 3,
-       Gt = 64,
-       et = 20,
-       kt = 64,
-       mt = 1;
-     new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);
- 
-     function Tt() {
-       return {
-         unlocks: (0, Lt.g)(),
-         claims: (0, Lt.g)(),
-         counters: (0, Lt.g)(),
- ... (14 more removed lines; see GitHub link above)
+     var mr = or(40212),
+       xr = or(423),
+       Vr = or(2280),
+       Zr = or(40203);
+ 
+     function dr(rr) {
+       if ("RZ" in rr) return ar.createAnimationScript(rr);
+       return new Xr(rr).createAnimationScript()
+     }
+ 
+     function Rr(rr, Wr, or, xr) {
+       const Vr = rr.RZ <= 0 ? 1 : Wr + or * Math.max(0, xr) / rr.RZ;
+       return rr.gZ === mr.l.LoopOnLastFrame ? Vr % 1 : rr.gZ === mr.l.NoLoop && Vr >= 1 ? null : Math.min(1, Vr)
+     }
+     class gr {
+       createAnimationScript(rr) {
+ ... (70 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L811-L824` → after: `L164-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L164-L180) · [Before (L811-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L811-L824)

```diff
-           return "string" === typeof tt && (null === (pt = (0, Rt.k)(tt)) || void 0 === pt ? void 0 : pt.scope) === At.db
-         }))),
-         ht = bt.h.filter((tt => pt.has(tt)));
-       return [...new Set([...ht, ...pt])].slice(0, kt)
-     }
-   },
-   40227: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => bt,
-       g: () => Ut
-     });
-     var Lt = ht(4129),
-       Rt = ht(4137),
-       At = ht(40231);
+           Vr = null !== (dr = Wr.EZ) && void 0 !== dr ? dr : null, mr = Wr.pre, xr = Wr.post
+         } else mr = Wr, xr = Wr;
+         return {
+           timeFraction: rr,
+           EZ: this.createLerpMode(Vr),
+           pre: or(mr),
+           post: or(xr)
+         }
+       }
+       createLerpMode(rr) {
+         return null === rr ? mr.i.Linear : gr.LERP_MODE_SCHEMA_MAPPING[rr]
+       }
+     }
+     gr.LERP_MODE_SCHEMA_MAPPING = {
+       linear: mr.i.Linear,
+       "catmull-rom-spline": mr.i.CatmullRomSpline
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L827-L840` → after: `L183-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L183-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L183-L250) · [Before (L827-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L827-L840)

```diff
-         this.sets = tt, this.globalSet = void 0, this.setByScope = new Map, this.setsByGame = new Map;
-         const pt = tt.filter((tt => tt.games === Rt.y));
-         if (1 !== pt.length) throw new Error(`Expected one global achievement set, got ${pt.length}`);
-         this.globalSet = pt[0];
-         for (const ht of tt) this.add(ht);
-         for (const ht of this.setsByGame.values()) ht.sort(((tt, pt) => tt.games.length - pt.games.length))
-       }
-       add(tt) {
-         if (this.setByScope.has(tt.scope) || (0, Lt.j)(tt.scope)) throw new Error(`Achievement set scope ${tt.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(tt.scope, tt), tt.games !== Rt.y)
-           for (const ht of tt.games) {
-             var pt;
-             const Lt = null !== (pt = this.setsByGame.get(ht)) && void 0 !== pt ? pt : [];
-             Lt.push(tt), this.setsByGame.set(ht, Lt)
+         this.animationSchema = rr
+       }
+       createAnimationScript() {
+         const {
+           animation_length: rr,
+           loop: Wr,
+           bones: or
+         } = this.animationSchema;
+         return {
+           RZ: Math.round(1e3 * rr),
+           gZ: this.createLoopMode(null !== Wr && void 0 !== Wr && Wr),
+           XZ: this.createNodeSkeletonAnimationScript(null !== or && void 0 !== or ? or : null)
+         }
+       }
+       createLoopMode(rr) {
+         switch (rr) {
+ ... (52 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L842-L880` → after: `L252-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L252-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/287.js#L252-L390) · [Before (L842-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/287.js#L842-L880)

```diff
-       }
-       getAchievementSet(tt) {
-         var pt;
-         return null !== (pt = this.setByScope.get(tt)) && void 0 !== pt ? pt : null
-       }
-       getAchievementSetsForGame(tt) {
-         var pt;
-         return null !== (pt = this.setsByGame.get(tt)) && void 0 !== pt ? pt : []
-       }
-       getModeKey(tt) {
-         var pt, ht;
-         return null !== (pt = null === (ht = this.getAchievementSetsForGame(tt)[0]) || void 0 === ht ? void 0 : ht.scope) && void 0 !== pt ? pt : tt
-       }
-       getDefinition(tt) {
-         const pt = (0, Lt.k)(tt),
-           ht = pt && this.getAchievementSet(pt.scope);
- ... (23 more removed lines; see GitHub link above)
+         }(xr);
+         const Vr = [];
+         for (let gr = 0; gr < xr.length; gr++) {
+           var Zr, dr, Rr;
+           const rr = xr[gr],
+             Wr = null !== (Zr = xr[gr - 1]) && void 0 !== Zr ? Zr : rr,
+             mr = null !== (dr = xr[gr + 1]) && void 0 !== dr ? dr : rr,
+             Xr = null !== (Rr = xr[gr + 2]) && void 0 !== Rr ? Rr : mr;
+           Vr.push({
+             ...rr,
+             ...or(Wr.post, Wr.timeFraction, rr.post, rr.timeFraction, mr.pre, mr.timeFraction, Xr.pre, Xr.timeFraction)
+           })
+         }
+         return Vr
+       }
+       createAnimationFrameWithoutPrecomputes(rr, Wr, or) {
+ ... (123 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/288.js#L4)

```diff
-   40289: (tt, pt, ht) => {
+   40228: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/288.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/288.js#L6)

```diff
-       showInterestPopup: () => Gt
+       settleGuestBackupConflict: () => Er
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L8-L30` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L34) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/288.js#L8-L30)

```diff
-     ht(6563);
-     var Lt = ht(64),
-       Rt = ht(1631),
-       At = ht(6569),
-       bt = ht(6115),
-       Ut = ht(1504);
- 
-     function Gt() {
-       const tt = {
-         saved: !1
-       };
-       return Rt.NotificationProvider.showCustomPopup({
-         body: pt => (0, Ut.jsx)(et, {
-           onSave: ht => {
-             tt.saved = !0, (0, bt.q)(ht), pt()
-           },
- ... (7 more removed lines; see GitHub link above)
+     var mr = or(1323),
+       xr = or(2245),
+       Vr = or(1452),
+       Zr = or(2206),
+       dr = or(20),
+       Rr = or(2599),
+       gr = or(1343),
+       Xr = or(1070),
+       nr = or(1270),
+       Sr = or(2621);
+     async function Er() {
+       try {
+         await Zr.c;
+         const Wr = await nr.userContextManager.getCurrentUserContext(),
+           or = Xr.e.heldConflict();
+         if (null === or) return;
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L32` → after: `L36-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L36-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/288.js#L36-L57) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/288.js#L32)

```diff
-       })
+         await async function(rr, Wr) {
+           if ("reason" in Wr) {
+             var or;
+             return "hasProgress" === Wr.reason && (null === (or = Xr.e.heldConflict()) || void 0 === or ? void 0 : or.pageAccountId) !== rr.pageAccountId ? void Nr("held", rr) : (await Xr.e.settle(), void Nr("hasProgress" === Wr.reason ? "pn" : Wr.reason, rr))
+           }
+           if (!Br(await nr.userContextManager.getCurrentUserContext(), rr)) return void Nr("held", rr);
+           const {
+             backup: mr
+           } = rr;
+           Nr("yielded", rr);
+           const {
+             gameAccountReleased: xr
+           } = Wr, Vr = await (0, Sr.g)(mr, {
+             leftKeepsGameAccount: !xr,
+             gameAccountReleased: xr
+           });
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L35` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/288.js#L60) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/288.js#L35)

```diff
-     function et(tt) {
+     function Br(rr, Wr) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L37-L38` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/288.js#L62-L63) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/288.js#L37-L38)

```diff
-         onSave: pt,
-         onSkip: ht
+         whamm: or,
+         type: Vr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L40-L45` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/288.js#L65-L78) · [Before (L40-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/288.js#L40-L45)

```diff
-       return (0, Lt.useEffect)((() => {
-         (0, bt.m)()
-       }), []), (0, Ut.jsx)(At.b, {
-         onSave: pt,
-         onSkip: ht,
-         padDefaultFocus: !0
+       return or === Wr.pageAccountId && null !== Vr && (Vr === mr.c.ANONYMOUS || (0, xr.c)(Vr)) && !(0, dr.h)(dr.d.get("gameState"))
+     }
+ 
+     function Nr(rr, Wr) {
+       let {
+         unread: or,
+         pageAccountId: mr,
+         backup: xr
+       } = Wr;
+       (0, Vr.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: rr,
+         unread: or ? "1" : "0",
+         page: mr,
+         backup: xr.accountId
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4-L14` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L8) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L4-L14)

```diff
-   40308: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => kp,
-       e: () => Qp,
-       h: () => fp,
-       i: () => Tp,
-       k: () => Kp,
-       o: () => rp,
-       p: () => Yp,
-       s: () => Op,
-       u: () => qp
+   42062: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       reportShaderPackCouldntRun: () => nr,
+       reportShaderPackFailedInGame: () => Sr,
+       reportShaderPackSession: () => Er
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L16-L147` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L10-L17) · [Before (L16-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L16-L147)

```diff
-     const Lt = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       Rt = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       At = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       bt = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       Ut = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       Gt = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       et = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       kt = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       mt = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       Tt = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       Ot = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       rt = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       ft = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       Kt = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       it = JSON.parse('{"sounds":{"lavaEnter":{"src":["/sounds/generatedSounds/liquid/lavaEnter.4c0623ee7e.ogg","/sounds/generatedSounds/liquid/lavaEnter.0890be4f63.m4a"],"ms":1200},"lavaExit":{"src":["/sounds/generatedSounds/liquid/lavaExit.51ddfe025d.ogg","/sounds/generatedSoun … [truncated]
-       qt = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (116 more removed lines; see GitHub link above)
+     var mr = or(684),
+       xr = or(852),
+       Vr = or(1780),
+       Zr = or(2136),
+       dr = or(1793),
+       Rr = or(40251),
+       gr = or(1135),
+       Xr = or(5189);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L150-L152` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L20) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L150-L152)

```diff
-       const pt = ep.get(tt);
-       if (void 0 === pt) throw new Error(`Invalid sound name ${tt} (not in any sound group)`);
-       return pt
+       (0, Zr.reportClientError)("matchmake_failed", rr, mr.m[mr.m.SHADER_PACK])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L155-L160` → after: `L23-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L23-L33) · [Before (L155-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L155-L160)

```diff
-     function Tp(tt) {
-       return mp(tt).group
-     }
- 
-     function Op(tt) {
-       return mp(tt).file
+     function Sr() {
+       nr("shaderPack:failedToCompile"), Xr.shaderPackPage.loadActive().then((async rr => {
+         if (null !== rr && void 0 !== rr && rr.presetCopy) {
+           const {
+             turnOffFailedPreset: Wr
+           } = await or.e(170).then((() => or(8864)));
+           await Wr(rr.presetCopy)
+         }
+       })).catch((rr => {
+         console.error("Failed to turn off the shader pack preset", rr)
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L162-L168` → after: `L35-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L35-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L35-L45) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L162-L168)

```diff
- 
-     function rp(tt) {
-       return ep.has(tt)
-     }
- 
-     function fp(tt, pt) {
-       return Kp(tt).includes(pt)
+     async function Er(rr, Wr) {
+       var or;
+       const mr = null === (or = await Xr.shaderPackPage.preload()) || void 0 === or ? void 0 : or.listing,
+         Zr = (0, Rr.e)();
+       mr && null !== Zr && await dr.e.reportShaderPackSession(rr, {
+         packId: mr.packId,
+         sourceHash: mr.sourceHash,
+         game: (0, Vr.c)(Wr, xr.v, "other"),
+         playSessionId: Zr,
+         visitSessionId: (0, gr.getVisitSessionId)()
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L171-L173` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L67-L69) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L171-L173)

```diff
-     function Kp(tt) {
-       if (!(tt in Gp)) throw new Error(`Invalid sound group ${tt}`);
-       return Object.keys(Gp[tt].sounds)
+     function Xr() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
+       (0, Vr.h)(rr, dr)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L177-L179` → after: `L72-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L72-L73) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L177-L179)

```diff
-     function qp(tt) {
-       let pt = ip.get(tt);
-       return void 0 === pt && (pt = [...ep.keys()].filter((pt => pt.startsWith(tt))), ip.set(tt, pt)), pt
+     function nr() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).setItem(gr, !0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L184-L195` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L76-L78) · [Before (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L184-L195)

```diff
-     function Qp(tt) {
-       const pt = qp(tt),
-         ht = pt[Math.floor(Math.random() * pt.length)];
-       if (pt.length > 1) {
-         const pt = function(tt, pt) {
-           const ht = `${pt}\n${tt}`;
-           let Lt = Ip.get(ht);
-           return void 0 === Lt && (Lt = qp(tt).filter((tt => ep.get(tt).group === pt)), Ip.set(ht, Lt)), Lt
-         }(tt, ep.get(ht).group);
-         pt.length > 1 ? op.set(ht, pt) : op.delete(ht)
-       }
-       return ht
+     function Sr() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
+       return (0, Vr.b)(rr, dr)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L199-L220` → after: `L82-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/289.js#L82-L101) · [Before (L199-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/289.js#L199-L220)

```diff
-       return op.get(tt)
-     }
-   },
-   40312: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Lt,
-       g: () => At
-     });
-     const Lt = "__default",
-       Rt = ["end", "stop", "playerror"];
- 
-     function At(tt, pt) {
-       const ht = () => {
-         if (function(tt) {
-             return "loaded" === tt.state() && !tt.playing() && !tt._playLock
-           }(tt)) {
- ... (6 more removed lines; see GitHub link above)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr.j;
+       const or = (0, Vr.b)(Wr, dr),
+         Xr = function(rr) {
+           const Wr = rr.getItem(Rr);
+           return "string" !== typeof Wr ? null : Wr
+         }(Wr),
+         nr = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).getItem(gr)
+         }(Wr);
+       let Sr;
+       return Sr = null !== or && null !== Xr && (0, Vr.e)(Wr, dr) && function(rr, Wr, or) {
+           const xr = (0, mr.Zb)(rr),
+             Vr = (0, mr.Zb)(Wr),
+             Zr = (0, mr.Ub)(rr),
+             dr = (0, mr.Ub)(Wr);
+           return !(xr !== Vr || !or) || xr === Vr && Zr === dr
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L85` → after: `L4-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L603) · [Before (L4-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L85)

```diff
-   40424: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       PartyStripFigures: () => Kt
-     });
-     var Lt = ht(64),
-       Rt = ht(6633),
-       At = ht(37499),
-       bt = ht(40430),
-       Ut = ht(40461),
-       Gt = ht(6619),
-       et = ht(1026),
-       kt = ht(39749),
-       mt = ht(39763),
-       Tt = ht(6631);
- 
-     function Ot(tt) {
- ... (66 more removed lines; see GitHub link above)
+   42289: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr,
+       e: () => Zr
+     });
+     var mr = or(2336);
+     let xr = !1;
+ 
+     function Vr() {
+       xr = !0
+     }
+ 
+     function Zr() {
+       xr && (xr = !1, (0, mr.d)())
+     }
+   },
+ ... (584 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L87-L89` → after: `L605-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L605-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/290.js#L605-L609) · [Before (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/290.js#L87-L89)

```diff
-         people: pt,
-         onShown: ht,
-         onStills: et
+         deadEId: Wr,
+         killerEId: or,
+         killerLifeformType: mr,
+         withItem: xr,
+         killstreak: Vr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L91-L111` → after: `L611-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L611-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/290.js#L611-L728) · [Before (L91-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/290.js#L91-L111)

```diff
-       const kt = (0, Lt.useRef)(null),
-         mt = (0, Lt.useRef)(ht);
-       mt.current = ht;
-       const Tt = (0, Lt.useRef)(!1),
-         Ot = (0, Lt.useRef)(null),
-         Kt = pt.map((tt => Object.entries((0, Rt.j)(tt.cosmetics)))),
-         it = JSON.stringify(Kt),
-         qt = (0, Lt.useMemo)((() => {
-           const tt = Kt.map(((tt, pt) => ({
-             cosmetics: tt,
-             size: 0 === pt ? Gt.d : Gt.e,
-             bC: null,
-             animation: bt.j,
-             lift: Gt.b
-           })));
-           return {
- ... (5 more removed lines; see GitHub link above)
+       return {
+         killer: Kr({
+           eId: or,
+           lifeformType: mr
+         }),
+         victim: Kr({
+           eId: Wr
+         }),
+         withItem: xr,
+         killstreak: Vr
+       }
+     }
+ 
+     function Nr(rr) {
+       let {
+         killer: Wr,
+ ... (102 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L126-L137` → after: `L732-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L732-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/290.js#L732-L768) · [Before (L126-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/290.js#L126-L137)

```diff
-       }), [ot, it]), (0, ft.jsx)("div", {
-         className: "PartyStripFigures",
-         ref: kt
-       })
-     }))
-   },
-   40461: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => At
-     });
-     var Lt = ht(64),
-       Rt = ht(5143);
+       },
+       hr = {
+         localPos() {
+           const rr = (0, gr.i)();
+           if (null === rr) return fr;
+           const Wr = rr.api.apiView;
+           for (let or = 0; or < 3; or++) wr[or] = dr.q.localPos(Wr, 0, or);
+           return wr
+         },
+         targetedBlockPos() {
+           const rr = (0, gr.i)();
+           if (null === rr || dr.q.targetBlockId(rr.api.apiView, 0) === dr.od) return null;
+           for (let Wr = 0; Wr < 3; Wr++) Or[Wr] = dr.q.targetBlock(rr.api.apiView, 0, Wr);
+           return Or
+         }
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L140-L158` → after: `L771-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L771-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/290.js#L771-L798) · [Before (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/290.js#L140-L158)

```diff
-       const At = (0, Lt.useRef)(null),
-         {
-           width: bt,
-           height: Ut
-         } = (0, Rt.e)(tt);
-       (0, Lt.useEffect)((() => {
-         const ht = pt(tt.current);
-         return At.current = ht, () => {
-           ht.close(), At.current = null
-         }
-       }), [tt, pt]), (0, Lt.useEffect)((() => {
-         bt <= 0 || Ut <= 0 || At.current.resize(bt, Ut)
-       }), [bt, Ut]), (0, Lt.useEffect)((() => {
-         At.current.show(ht)
-       }), [ht])
-     }
- ... (3 more removed lines; see GitHub link above)
+       const mr = Zr.encode(or);
+       if (mr.length > xr.Ib) return !1;
+       const Vr = rr.memoryView(Uint8Array, rr.scratch(), mr.length, "has_effect's name");
+       return !!Vr && (Vr.set(mr), 1 === rr.queries.hasEffect(Wr, mr.length))
+     }
+ 
+     function gr(rr, Wr, or, mr) {
+       const Zr = rr.queries.blockData(Wr, or, mr);
+       if (Zr === xr.Tc) return;
+       const dr = rr.memoryView(Uint8Array, rr.scratch(), Zr, "block_data's answer");
+       return dr ? JSON.parse(Vr.decode(dr)) : void 0
+     }
+   },
+   41926: (rr, Wr, or) => {
+     or.d(Wr, {
+       B: () => Qr,
+ ... (12 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L161-L164` → after: `L803-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L803-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/290.js#L803-L841) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/290.js#L161-L164)

```diff
-       j: () => Gt
-     });
-     var Lt = ht(40442),
-       Rt = ht(40437);
+       k: () => Er,
+       n: () => Nr,
+       q: () => fr,
+       r: () => Fr,
+       v: () => br,
+       w: () => Ar,
+       y: () => ar
+     });
+     var mr = or(3647);
+     const xr = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+ ... (23 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L167-L221` → after: `L844-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L844-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/290.js#L844-L988) · [Before (L167-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/290.js#L167-L221)

```diff
-       let [ht, Lt, Rt] = tt;
-       return [0, .5, 1].map((tt => ({
-         timeFraction: tt,
-         rotation: {
-           LL: "catmull-rom-spline",
-           point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
-         }
-       })))
-     }
- 
-     function bt(tt, pt, ht) {
-       return {
-         Sh: 3200,
-         loop: !0,
-         tL: {
-           Root: {
- ... (39 more removed lines; see GitHub link above)
+       return !ArrayBuffer.isView(rr) || rr instanceof DataView ? Array.isArray(rr) ? rr.map((rr => Wr(rr))) : rr : Array.from(rr, (rr => Wr(rr)))
+     }
+ 
+     function Zr(rr) {
+       if ("string" !== typeof rr) return rr;
+       for (let Wr = 0; Wr < rr.length; Wr++) {
+         const or = rr.charCodeAt(Wr);
+         if (or >= 55296 && or <= 57343) return Rr.decode(dr.encode(rr))
+       }
+       return rr
+     }
+     const dr = new TextEncoder,
+       Rr = new TextDecoder;
+ 
+     function gr(rr) {
+       return rr
+ ... (129 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L224-L229` → after: `L991-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L991-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/290.js#L991-L994) · [Before (L224-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/290.js#L224-L229)

```diff
-       return Lt.set(tt, pt), tt
-     }
- 
-     function At(tt) {
-       var pt;
-       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
+       let or = Zr.get(Wr);
+       void 0 === or && (or = new Map, Zr.set(Wr, or));
+       let xr = or.get(rr);
+       return void 0 === xr && (xr = `${rr}${(0,mr.x)(Wr)}`, or.set(rr, xr)), xr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L9` → after: `L4-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L201) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L9)

```diff
-   57305: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       PostMatchWinners: () => Ot
-     });
-     var Lt = ht(64),
-       Rt = ht(1330),
+   40329: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Xr,
+       c: () => Rr
+     });
+     var mr = or(1776),
+       xr = or(2347),
+       Vr = or(2321);
+     const Zr = 1e4;
+     let dr = 0;
+ 
+     function Rr(rr) {
+       const Wr = ++dr;
+       return new Promise((or => {
+         const dr = Wr => {
+             Rr(), clearTimeout(gr), !1 === (null === Wr || void 0 === Wr ? void 0 : Wr.ok) && (0, mr.reportAnalyticsClick)({
+ ... (182 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L11-L19` → after: `L203-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L203-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L203-L209) · [Before (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L11-L19)

```diff
-       bt = ht(37499),
-       Ut = ht(40430),
-       Gt = ht(40461),
-       et = ht(2444),
-       kt = ht(40787),
-       mt = ht(40791),
-       Tt = ht(1504);
-     const Ot = (0, Lt.memo)((function(tt) {
-       var pt, ht;
+       Zr = or(2016),
+       dr = or(1733),
+       Rr = or(1743),
+       gr = or(1644),
+       Xr = or(1425);
+ 
+     function nr(rr) {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L21` → after: `L211-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L211-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L211-L214) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L21)

```diff
-         view: Rt
+         label: Wr,
+         icon: or,
+         placeholder: xr,
+         onSubmit: nr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L23-L41` → after: `L216-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L216-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L216-L238) · [Before (L23-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L23-L41)

```diff
-       const Ot = (0, et.i)("players"),
-         rt = (0, Lt.useRef)(null),
-         ft = Rt.winners.slice(0, (0, kt.n)(Rt)),
-         Kt = Rt.winners.length - ft.length,
-         it = (0, Lt.useMemo)((() => ft.map((tt => ({
-           cosmetics: (0, kt.d)(tt, Ot.byId),
-           size: 1.15,
-           bC: null,
-           animation: Ut.j
-         })))), [Rt.Km]),
-         qt = (0, Lt.useMemo)((() => ({
-           figures: it,
-           shown: it.map((() => !0))
-         })), [it]);
-       return (0, Gt.d)(rt, bt.g, qt), (0, Tt.jsxs)("div", {
-         className: "PostMatchWinners",
- ... (3 more removed lines; see GitHub link above)
+       const Sr = (0, mr.useRef)(null),
+         [Er, Br] = (0, mr.useState)(""),
+         [Nr, Ur] = (0, mr.useState)("Enter"),
+         [zr, Dr] = (0, mr.useState)(null);
+       (0, mr.useEffect)((() => {
+         if ("Success" !== Nr && "Error" !== Nr) return;
+         const rr = setTimeout((() => {
+           "Success" === Nr && Sr.current && (Sr.current.value = "", Br("")), Ur("Enter")
+         }), "Success" === Nr ? 1e3 : 4e3);
+         return () => {
+           clearTimeout(rr)
+         }
+       }), [Nr]);
+       const pr = () => {
+         const rr = Er.trim();
+         "" !== rr && "Enter" === Nr && (Ur("Loading"), nr(rr).then((rr => {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L43-L64` → after: `L240-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L240-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L240-L265) · [Before (L43-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L43-L64)

```diff
-         children: [(0, Tt.jsx)("div", {
-           className: "PostMatchWinnersStage",
-           children: (0, Tt.jsx)("div", {
-             className: "PostMatchWinnersFigures MobPreview",
-             ref: rt
-           })
-         }), (0, Tt.jsx)("div", {
-           className: "PostMatchWinnersNames",
-           children: ft.map((tt => (0, Tt.jsxs)("div", {
-             className: At()("PostMatchWinnersName", {
-               IsLocal: tt.isLocal
-             }),
-             children: [(0, Tt.jsx)("span", {
-               className: "PostMatchWinnersNameText SmallTextBold",
-               children: tt.name
-             }), (0, Tt.jsx)(mt.e, {
- ... (6 more removed lines; see GitHub link above)
+         children: [(0, Xr.jsxs)("div", {
+           className: Vr()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Nr}`),
+           children: ["Loading" === Nr && (0, Xr.jsx)(Rr.d, {}), "Success" === Nr && (0, Xr.jsx)(gr.e, {
+             name: "check"
+           }), "Error" === Nr && zr]
+         }), (0, Xr.jsxs)("div", {
+           className: "PlayerSearch",
+           children: [(0, Xr.jsx)(Zr.e, {
+             className: "PlayerSearchInput",
+             domRef: Sr,
+             maxLength: 32,
+             placeholderText: xr,
+             ariaLabel: xr,
+             stopPropagation: !1,
+             onValueChange: rr => {
+               Br(rr)
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L67-L69` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L268-L270) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L67-L69)

```diff
-     }))
-   },
-   40461: (tt, pt, ht) => {
+     }
+   },
+   40574: (rr, Wr, or) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L73-L74` → after: `L274-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L274-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L274-L676) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L73-L74)

```diff
-     var Lt = ht(64),
-       Rt = ht(5143);
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(1329),
+       dr = or(1644),
+       Rr = or(1425);
+     const gr = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+       },
+       Xr = ["unlisted", "public", "whitelist", "private"];
+ 
+     function nr(rr) {
+       let {
+ ... (387 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L77-L85` → after: `L679-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L679-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L679-L719) · [Before (L77-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L77-L85)

```diff
-       const At = (0, Lt.useRef)(null),
-         {
-           width: bt,
-           height: Ut
-         } = (0, Rt.e)(tt);
-       (0, Lt.useEffect)((() => {
-         const ht = pt(tt.current);
-         return At.current = ht, () => {
-           ht.close(), At.current = null
+       const xr = [],
+         Vr = [],
+         Zr = [];
+       for (const dr of rr) !dr.isError && dr.name && ("inGame" === dr.location.status && dr.location.inLobbyName === Wr || mr(or, dr.name) ? Vr.push({
+         friend: dr,
+         place: "here"
+       }) : "offline" === dr.location.status ? Zr.push({
+         friend: dr,
+         place: "offline"
+       }) : xr.push({
+         friend: dr,
+         place: "online"
+       }));
+       return [...xr, ...Vr, ...Zr]
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L87-L96` → after: `L721-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L721-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L721-L735) · [Before (L87-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L87-L96)

```diff
-       }), [tt, pt]), (0, Lt.useEffect)((() => {
-         bt <= 0 || Ut <= 0 || At.current.resize(bt, Ut)
-       }), [bt, Ut]), (0, Lt.useEffect)((() => {
-         At.current.show(ht)
-       }), [ht])
-     }
-   },
-   40430: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Tt,
+       }
+       return {
+         ...rr,
+         whitelist: rr.whitelist.filter((rr => !mr(Wr, rr)))
+       }
+     }
+ 
+     function gr(rr, Wr) {
+       const or = [];
+       for (let mr = 0; mr < rr.length; mr += Wr) or.push(rr.slice(mr, mr + Wr));
+       return or
+     }
+     or.d(Wr, {
+       c: () => dr,
+       f: () => Vr,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L98-L166` → after: `L737-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L737-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/291.js#L737-L763) · [Before (L98-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/291.js#L98-L166)

```diff
-       j: () => Gt
-     });
-     var Lt = ht(40442),
-       Rt = ht(40437);
- 
-     function At(tt, pt) {
-       let [ht, Lt, Rt] = tt;
-       return [0, .5, 1].map((tt => ({
-         timeFraction: tt,
-         rotation: {
-           LL: "catmull-rom-spline",
-           point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
-         }
-       })))
-     }
- 
- ... (53 more removed lines; see GitHub link above)
+       k: () => mr,
+       l: () => gr,
+       o: () => Zr,
+       s: () => Rr
+     })
+   },
+   40804: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Vr
+     });
+     var mr = or(68),
+       xr = or(3951);
+ 
+     function Vr() {
+       const rr = (0, xr.n)("lobbyLeaderboardInfo");
+       return (0, mr.useMemo)((() => function(rr) {
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L8)

```diff
-   40451: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Ut,
-       i: () => bt,
-       l: () => Rt
+   41191: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => gW
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L10-L40` → after: `L8-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L8-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L55) · [Before (L10-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L10-L40)

```diff
-     const Lt = 1024,
-       Rt = 16,
-       At = 36e4;
-     class bt {
-       constructor(tt) {
-         this.boneCount = tt, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * tt), this.position = new Float64Array(3 * tt), this.scale = new Float64Array(3 * tt).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let tt = 0; tt < this.boneCount; tt++)
-           if (0 !== this.touched[tt])
-             for (let pt = 3 * tt; pt < 3 * tt + 3; pt++) {
-               const tt = this.rotation[pt],
-                 ht = this.position[pt],
-                 bt = this.scale[pt];
-               tt >= -36e4 && tt <= At || (this.rotation[pt] = Gt(tt, At)), ht >= -1024 && ht <= Lt || (this.position[pt] = Gt(ht, Lt)), bt >= -Rt && bt <= Rt || (this.scale[pt] = Gt(bt, Rt, 1))
-             }
- ... (15 more removed lines; see GitHub link above)
+     or(8652);
+     var mr = or(68),
+       xr = or(41195),
+       Vr = or(41502),
+       Zr = or(41614),
+       dr = or(41660),
+       Rr = or(41667),
+       gr = or(41782),
+       Xr = or(41790),
+       nr = or(41374),
+       Sr = or(41457),
+       Er = or(41794),
+       Br = or(41805),
+       Nr = or(41816);
+ 
+     function Ur(rr) {
+ ... (32 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L42-L63` → after: `L57-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L57-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L57-L71) · [Before (L42-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L42-L63)

```diff
-       applyTo(tt, pt, ht) {
-         let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         for (let Rt = 0; Rt < this.touchedCount; Rt++) {
-           const At = this.touchedBones[Rt],
-             bt = this.boneWeight[At];
-           if (ht || 1 === this.overrides[At]) {
-             const ht = pt * Math.min(1, bt);
-             for (let pt = 3 * At; pt < 3 * At + 3; pt++) tt.rotation[pt] += (this.rotation[pt] / bt - tt.rotation[pt]) * ht, tt.position[pt] += (this.position[pt] / bt - tt.position[pt]) * ht, tt.scale[pt] += (1 + this.scaleDelta[pt] / bt - tt.scale[pt]) * ht
-           } else {
-             const ht = Lt && bt > 1 ? pt / bt : pt;
-             for (let pt = 3 * At; pt < 3 * At + 3; pt++) tt.rotation[pt] += this.rotation[pt] * ht, tt.position[pt] += this.position[pt] * ht, tt.scale[pt] *= 1 + this.scaleDelta[pt] * ht
-           }
-           tt.touched[At] = 1
-         }
-       }
-       clear() {
- ... (6 more removed lines; see GitHub link above)
+       const zr = [xr / 2, Vr / 2, Zr / 2],
+         Dr = Ur.reduce(((rr, Wr, or) => rr.concat(Wr * zr[or % 3])), []),
+         pr = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || Br.c.DEFAULTSIDE,
+         Kr = rr.faceUV || new Array(6),
+         Lr = rr.faceColors,
+         lr = [];
+       for (let Br = 0; Br < 6; Br++) void 0 === Kr[Br] && (Kr[Br] = new nr.l(0, 0, 1, 1)), Lr && void 0 === Lr[Br] && (Lr[Br] = new Sr.e(1, 1, 1, 1));
+       for (let nr = 0; nr < 6; nr++)
+         if (mr.push(Kr[nr].z, Nr.c ? 1 - Kr[nr].w : Kr[nr].w), mr.push(Kr[nr].x, Nr.c ? 1 - Kr[nr].w : Kr[nr].w), mr.push(Kr[nr].x, Nr.c ? 1 - Kr[nr].y : Kr[nr].y), mr.push(Kr[nr].z, Nr.c ? 1 - Kr[nr].y : Kr[nr].y), Lr)
+           for (let rr = 0; rr < 4; rr++) lr.push(Lr[nr].r, Lr[nr].g, Lr[nr].b, Lr[nr].a);
+       Br.c._ComputeSides(pr, Dr, Wr, or, mr, rr.frontUVs, rr.backUVs);
+       const Qr = new Br.c;
+       if (Qr.indices = Wr, Qr.positions = Dr, Qr.normals = or, Qr.uvs = mr, Lr) {
+         const rr = pr === Br.c.DOUBLESIDE ? lr.concat(lr) : lr;
+         Qr.colors = rr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L67-L69` → after: `L76-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L76-L81) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L67-L69)

```diff
-     function Gt(tt, pt) {
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(tt) ? ht : Math.min(pt, Math.max(-pt, tt))
+     function zr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const mr = new Er.e(rr, or);
+       Wr.sideOrientation = Er.e._GetDefaultSideOrientation(Wr.sideOrientation), mr._originalBuilderSideOrientation = Wr.sideOrientation;
+       return Ur(Wr).applyToMesh(mr, Wr.updatable), mr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L71-L75` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L83-L89) · [Before (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L71-L75)

```diff
-   },
-   40442: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Gt,
-       e: () => Ut
+     let Dr = !1;
+     Dr || (Dr = !0, Br.c.CreateBox = Ur, Er.e.CreateBox = function(rr, Wr) {
+       return zr(rr, {
+         size: Wr,
+         sideOrientation: arguments.length > 4 ? arguments[4] : void 0,
+         updatable: arguments.length > 3 ? arguments[3] : void 0
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L77-L80` → after: `L91-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L91-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L91-L93) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L77-L80)

```diff
-     var Lt = ht(40455),
-       Rt = ht(432),
-       At = ht(2345),
-       bt = ht(40451);
+     var pr = or(41835),
+       Kr = or(41544),
+       Lr = or(41230);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L83-L101` → after: `L96-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L96-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L96-L120) · [Before (L83-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L83-L101)

```diff
-       if ("Sh" in tt) return Mt.createAnimationScript(tt);
-       return new kt(tt).createAnimationScript()
-     }
- 
-     function Gt(tt, pt, ht, Rt) {
-       const At = tt.Sh <= 0 ? 1 : pt + ht * Math.max(0, Rt) / tt.Sh;
-       return tt.Jh === Lt.j.LoopOnLastFrame ? At % 1 : tt.Jh === Lt.j.NoLoop && At >= 1 ? null : Math.min(1, At)
-     }
-     class et {
-       createAnimationScript(tt) {
-         const {
-           Sh: pt,
-           loop: ht,
-           tL: Lt
-         } = tt;
-         return {
- ... (3 more removed lines; see GitHub link above)
+       const Wr = [],
+         or = [],
+         mr = rr.lines,
+         xr = rr.colors,
+         Vr = [];
+       let Zr = 0;
+       for (let Rr = 0; Rr < mr.length; Rr++) {
+         const rr = mr[Rr];
+         for (let mr = 0; mr < rr.length; mr++) {
+           const {
+             x: dr,
+             y: gr,
+             z: Xr
+           } = rr[mr];
+           if (or.push(dr, gr, Xr), xr) {
+             const rr = xr[Rr],
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L104-L113` → after: `L123-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L123-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L123-L142) · [Before (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L104-L113)

```diff
-       createLoopMode(tt) {
-         switch (tt) {
-           case !1:
-             return Lt.j.NoLoop;
-           case !0:
-             return Lt.j.LoopOnLastFrame;
-           case "hold-on-last-frame":
-             return Lt.j.HoldOnLastFrame
-         }
-         throw new Error(`Invalid loop mode schema: ${tt}`)
+       const dr = new Br.c;
+       return dr.indices = Wr, dr.positions = or, xr && (dr.colors = Vr), dr
+     }
+ 
+     function Qr(rr) {
+       const Wr = rr.dashSize || 3,
+         or = rr.gapSize || 1,
+         mr = rr.dashNb || 200,
+         xr = rr.points,
+         Vr = [],
+         Zr = [],
+         dr = nr.j.Zero();
+       let Rr, gr, Xr, Sr = 0,
+         Er = 0;
+       for (Xr = 0; Xr < xr.length - 1; Xr++) xr[Xr + 1].subtractToRef(xr[Xr], dr), Sr += dr.length();
+       const Nr = Sr / mr,
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L115-L118` → after: `L144-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L144-L159) · [Before (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L115-L118)

```diff
-       createNodeSkeletonAnimationScript(tt) {
-         if (null === tt) return null;
-         const pt = {};
-         for (const ht in tt) {
+       const zr = new Br.c;
+       return zr.positions = Vr, zr.indices = Zr, zr
+     }
+ 
+     function Fr(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const mr = Wr.instance,
+         xr = Wr.lines,
+         Vr = Wr.colors;
+       if (mr) {
+         const rr = mr.getVerticesData(Kr.p.PositionKind);
+         let Wr, or;
+         Vr && (Wr = mr.getVerticesData(Kr.p.ColorKind));
+         let Zr = 0,
+           dr = 0;
+         for (let mr = 0; mr < xr.length; mr++) {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L120` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L161) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L120)

```diff
-           pt[ht] = this.createNodeAnimationScript(Lt)
+           for (let xr = 0; xr < Rr.length; xr++) rr[Zr] = Rr[xr].x, rr[Zr + 1] = Rr[xr].y, rr[Zr + 2] = Rr[xr].z, Vr && Wr && (or = Vr[mr], Wr[dr] = or[xr].r, Wr[dr + 1] = or[xr].g, Wr[dr + 2] = or[xr].b, Wr[dr + 3] = or[xr].a, dr += 4), Zr += 3
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L122` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L163) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L122)

```diff
-         return pt
+         return mr.updateVerticesData(Kr.p.PositionKind, rr, !1, !1), Vr && Wr && mr.updateVerticesData(Kr.p.ColorKind, Wr, !1, !1), mr.refreshBoundingInfo(), mr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L124-L132` → after: `L165-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L165-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L165-L203) · [Before (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L124-L132)

```diff
-       createNodeAnimationScript(tt) {
-         const {
-           timeline: pt
-         } = tt, ht = pt.filter((tt => Number.isFinite(tt.timeFraction)));
-         return ht.sort(((tt, pt) => tt.timeFraction - pt.timeFraction)), {
-           rotation: this.createTimelineFromKeyframes(ht, "rotation", Ot),
-           position: this.createTimelineFromKeyframes(ht, "position", ft),
-           scale: this.createTimelineFromKeyframes(ht, "scale", ft, it)
-         }
+       const Zr = !!Vr,
+         dr = new pr.e(rr, or, null, void 0, void 0, Zr, Wr.useVertexAlpha, Wr.material);
+       return lr(Wr).applyToMesh(dr, Wr.updatable), dr
+     }
+ 
+     function ar(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const mr = Wr.colors ? [Wr.colors] : null;
+       return Fr(rr, {
+         lines: [Wr.points],
+         updatable: Wr.updatable,
+         instance: Wr.instance,
+         colors: mr,
+         useVertexAlpha: Wr.useVertexAlpha,
+         material: Wr.material
+       }, or)
+ ... (23 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L134-L141` → after: `L205-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L205-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L205-L322) · [Before (L134-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L134-L141)

```diff
-       createTimelineFromKeyframes(tt, pt, ht) {
-         let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tt => tt;
-         const Rt = [];
-         for (const et of tt) {
-           const tt = et[pt];
-           if (tt) {
-             const pt = this.createAnimationFrameWithoutPrecomputes(et.timeFraction, tt, Lt);
-             mt(pt) && Rt.push(pt)
+       const dr = new pr.e(rr, or, null, void 0, void 0, void 0, Wr.useVertexAlpha, Wr.material);
+       return Qr(Wr).applyToMesh(dr, Wr.updatable), dr._creationDataStorage = new Er.h, dr._creationDataStorage.dashSize = Zr, dr._creationDataStorage.gapSize = Vr, dr
+     }
+     let Ar = !1;
+     Ar || (Ar = !0, Br.c.CreateLineSystem = lr, Br.c.CreateDashedLines = Qr, Er.e.CreateLines = function(rr, Wr) {
+       return ar(rr, {
+         points: Wr,
+         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }, Er.e.CreateDashedLines = function(rr, Wr, or, mr, xr) {
+       return Cr(rr, {
+         points: Wr,
+         dashSize: or,
+         gapSize: mr,
+         dashNb: xr,
+ ... (102 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L144-L154` → after: `L458-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L458-L462) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L144-L154)

```diff
-         const At = [];
-         for (let et = 0; et < Rt.length; et++) {
-           var bt, Ut, Gt;
-           const tt = Rt[et],
-             pt = null !== (bt = Rt[et - 1]) && void 0 !== bt ? bt : tt,
-             Lt = null !== (Ut = Rt[et + 1]) && void 0 !== Ut ? Ut : tt,
-             kt = null !== (Gt = Rt[et + 2]) && void 0 !== Gt ? Gt : Lt;
-           At.push({
-             ...tt,
-             ...ht(pt.post, pt.timeFraction, tt.post, tt.timeFraction, Lt.pre, Lt.timeFraction, kt.pre, kt.timeFraction)
-           })
+         return Cr.current = Wr, Wr.engine.runRenderLoop((() => {
+           const rr = Wr.camera;
+           rr.fov !== Wr.targetFieldOfView && (rr.fov += (Wr.targetFieldOfView - rr.fov) * (rr.fov > Wr.targetFieldOfView ? .3 : .2), Math.abs(Wr.targetFieldOfView - rr.fov) < 5e-4 && (rr.fov = Wr.targetFieldOfView), Wr.needsRender = !0), Wr.needsRender && (Wr.xx.render(), Wr.need … [truncated]
+         })), () => {
+           Cr.current = null, Wr.engine.dispose()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L156-L170` → after: `L464-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L464-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L464-L487) · [Before (L156-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L156-L170)

```diff
-         return At
-       }
-       createAnimationFrameWithoutPrecomputes(tt, pt, ht) {
-         let Lt, Rt, At = null;
-         var bt;
-         if ("object" === typeof pt && "point" in pt) At = null !== (bt = pt.LL) && void 0 !== bt ? bt : null, Lt = pt.point, Rt = pt.point;
-         else if ("object" === typeof pt && "pre" in pt) {
-           var Ut;
-           At = null !== (Ut = pt.LL) && void 0 !== Ut ? Ut : null, Lt = pt.pre, Rt = pt.post
-         } else Lt = pt, Rt = pt;
-         return {
-           timeFraction: tt,
-           LL: this.createLerpMode(At),
-           pre: ht(Lt),
-           post: ht(Rt)
+       }), []), (0, mr.useEffect)((() => {
+         const rr = ar.current;
+         if (!rr) return;
+         const Wr = () => {
+             VW.current = !1, oW(document.pointerLockElement === rr)
+           },
+           or = () => {
+             VW.current && (VW.current = !1, xW(!1))
+           },
+           mr = Wr => {
+             const or = !IW.current.canLock && document.activeElement === rr && 0 !== (1 & Wr.buttons);
+             if (document.pointerLockElement !== rr && !or) return;
+             const mr = IW.current.mouseSensitivity * Ir.h;
+             AW((rr => function(rr, Wr, or) {
+               const mr = 2 * Math.PI;
+               return {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L172-L175` → after: `L489-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L489-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L489-L654) · [Before (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L172-L175)

```diff
-       }
-       createLerpMode(tt) {
-         return null === tt ? Lt.g.Linear : et.LERP_MODE_SCHEMA_MAPPING[tt]
-       }
+       }), []), (0, mr.useEffect)((() => {
+         const rr = Cr.current;
+         null !== rr && 0 !== Ar.width && 0 !== Ar.height && (rr.engine.resize(), rr.needsRender = !0)
+       }), [Ar.width, Ar.height]), (0, mr.useEffect)((() => {
+         const rr = Cr.current;
+         null !== rr && (rr.targetFieldOfView = cW * (KW ? Jr : 1))
+       }), [cW, KW]), (0, mr.useEffect)((() => {
+         const rr = Cr.current;
+         null !== rr && function(rr, Wr, or, mr) {
+           const xr = [],
+             Vr = [],
+             Zr = [],
+             dr = [];
+           for (let Rr = 0; Rr < Wr.count; Rr++) {
+             const rr = Wr.values[Rr],
+               gr = (0, Gr.w)(rr, or, mr);
+ ... (150 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L177-L222` → after: `L656-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L656-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L656-L671) · [Before (L177-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L177-L222)

```diff
-     et.LERP_MODE_SCHEMA_MAPPING = {
-       linear: Lt.g.Linear,
-       "catmull-rom-spline": Lt.g.CatmullRomSpline
-     };
-     class kt {
-       constructor(tt) {
-         this.animationSchema = tt
-       }
-       createAnimationScript() {
-         const {
-           animation_length: tt,
-           loop: pt,
-           bones: ht
-         } = this.animationSchema;
-         return {
-           Sh: Math.round(1e3 * tt),
- ... (30 more removed lines; see GitHub link above)
+ 
+     function XW(rr) {
+       let {
+         heading: Wr,
+         pitch: or,
+         onViewFrom: xr,
+         onTurn: Vr,
+         onFlip: Zr
+       } = rr;
+       const {
+         t: dr
+       } = (0, Or.v)(), Rr = (0, mr.useRef)(null), gr = NW({
+         heading: Wr,
+         pitch: or
+       }), Xr = UW(Wr), nr = FW(gr, Xr), Sr = xW + VW + 2, Er = mW.flatMap((rr => [1, -1].map((Wr => {
+         const or = lW(rr.direction, Wr);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L224-L226` → after: `L673-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L673-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L673-L678) · [Before (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L224-L226)

```diff
-           rotation: this.createAnimationTimeline(null !== pt && void 0 !== pt ? pt : null, ot, Ot, !0),
-           position: this.createAnimationTimeline(null !== ht && void 0 !== ht ? ht : null, Qt, ft, !1),
-           scale: this.createAnimationTimeline(null !== Lt && void 0 !== Lt ? Lt : null, Kt, ft, !1)
+           ...rr,
+           sign: Wr,
+           direction: or,
+           endX: Sr + QW(or, Xr) * xW,
+           endY: Sr - QW(or, nr) * xW,
+           depth: QW(or, gr)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L228-L250` → after: `L680-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L680-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L680-L697) · [Before (L228-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L228-L250)

```diff
-       }
-       createAnimationTimeline(tt, pt, ht, Lt) {
-         if (null === tt) return [];
-         (Array.isArray(tt) || "number" === typeof tt) && (tt = {
-           "0.0": tt
-         });
-         const Rt = Object.entries(tt).map((tt => {
-           let [ht, Lt] = tt;
-           const Rt = Number(ht) / this.animationSchema.animation_length;
-           return this.createAnimationFrameWithoutPrecomputes(Rt, Lt, pt)
-         })).filter(mt);
-         Rt.sort(((tt, pt) => tt.timeFraction - pt.timeFraction)), Lt && function(tt) {
-           for (let pt = 1; pt < tt.length; pt++) {
-             const ht = tt[pt - 1].post,
-               Lt = tt[pt],
-               Rt = Yt(Lt.pre),
- ... (7 more removed lines; see GitHub link above)
+       })))).sort(((rr, Wr) => Wr.depth - rr.depth));
+       return (0, vr.jsxs)("svg", {
+         className: "StudioHeatmap3DGizmo",
+         width: 2 * Sr,
+         height: 2 * Sr,
+         "aria-hidden": !0,
+         onPointerDown: rr => {
+           var Wr, or;
+           rr.currentTarget.setPointerCapture(rr.pointerId);
+           const mr = rr.target,
+             xr = mr.getAttribute("data-end");
+           Rr.current = {
+             pointerId: rr.pointerId,
+             x: rr.clientX,
+             y: rr.clientY,
+             travel: 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L252-L262` → after: `L699-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L699-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L699-L760) · [Before (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L252-L262)

```diff
-         }(Rt);
-         const At = [];
-         for (let et = 0; et < Rt.length; et++) {
-           var bt, Ut, Gt;
-           const tt = Rt[et],
-             pt = null !== (bt = Rt[et - 1]) && void 0 !== bt ? bt : tt,
-             Lt = null !== (Ut = Rt[et + 1]) && void 0 !== Ut ? Ut : tt,
-             kt = null !== (Gt = Rt[et + 2]) && void 0 !== Gt ? Gt : Lt;
-           At.push({
-             ...tt,
-             ...ht(pt.post, pt.timeFraction, tt.post, tt.timeFraction, Lt.pre, Lt.timeFraction, kt.pre, kt.timeFraction)
+         },
+         onPointerMove: rr => {
+           const Wr = Rr.current;
+           if (null === Wr || Wr.pointerId !== rr.pointerId) return;
+           const or = rr.clientX - Wr.x,
+             mr = rr.clientY - Wr.y;
+           Wr.x = rr.clientX, Wr.y = rr.clientY, Wr.travel += Math.abs(or) + Math.abs(mr), Wr.travel >= RW && Vr(or, mr)
+         },
+         onPointerUp: rr => {
+           const Wr = Rr.current;
+           Rr.current = null, null === Wr || Wr.pointerId !== rr.pointerId || Wr.travel >= RW || (null !== Wr.side ? xr(Wr.side) : Wr.isOnMiddle && Zr())
+         },
+         onPointerCancel: () => {
+           Rr.current = null
+         },
+         children: [Er.map(((rr, Wr) => {
+ ... (46 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L264` → after: `L762-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L762-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L762-L781) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L264)

```diff
-         }
+         })]
+       })
+     }
+ 
+     function nW(rr) {
+       var Wr, or, mr;
+       const {
+         chunkGridOrigin: xr,
+         camera: Vr
+       } = rr;
+       if (null === xr) return;
+       const Zr = [Vr.position.x, Vr.position.y, Vr.position.z],
+         dr = [0, 2].map((rr => Math.floor((Zr[rr] + xr[rr]) / wr.c.Gn))),
+         Rr = rr.chunkGridCentre;
+       if (null !== Rr && Rr.every(((rr, Wr) => rr === dr[Wr]))) return;
+       const nr = null === (Wr = null === (or = rr.chunkGrid) || void 0 === or ? void 0 : or.isVisible) || void 0 === Wr || Wr;
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L266-L280` → after: `L783-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L783-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L783-L797) · [Before (L266-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L266-L280)

```diff
-       }
-       createAnimationFrameWithoutPrecomputes(tt, pt, ht) {
-         let Lt, Rt, At = null;
-         if ("object" === typeof pt && "post" in pt) {
-           var bt;
-           At = null !== (bt = pt.lerp_mode) && void 0 !== bt ? bt : null, Rt = ht(pt.post), Lt = void 0 !== pt.pre ? ht(pt.pre) : Rt
-         } else {
-           const tt = ht(pt);
-           Rt = tt, Lt = tt
-         }
-         return {
-           timeFraction: tt,
-           LL: this.createLerpMode(At),
-           pre: Lt,
-           post: Rt
+       })), Br = -xr[1], Nr = [];
+       for (const gr of Er) Nr.push([new Xr.l(Sr[0], Br, gr), new Xr.l(Sr[Sr.length - 1], Br, gr)]);
+       for (const gr of Sr) Nr.push([new Xr.l(gr, Br, Er[0]), new Xr.l(gr, Br, Er[Er.length - 1])]);
+       const Ur = Fr("Heatmap3DChunkGrid", {
+         lines: Nr
+       }, rr.xx);
+       Ur.color = new gr.d(.45, .6, .78), Ur.nH = !1, Ur.isVisible = nr, rr.chunkGrid = Ur, rr.chunkGridCentre = dr, rr.needsRender = !0
+     }
+ 
+     function SW(rr, Wr, or, mr) {
+       rr.DH("matrix", function(rr, Wr) {
+         const or = new Float32Array(16 * Wr);
+         for (let mr = 0; mr < Wr; mr++) {
+           const Wr = 16 * mr;
+           or[Wr] = 1, or[Wr + 5] = 1, or[Wr + 10] = 1, or[Wr + 12] = rr[3 * mr], or[Wr + 13] = rr[3 * mr + 1], or[Wr + 14] = rr[3 * mr + 2], or[Wr + 15] = 1
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L282-L285` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L799-L800) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L282-L285)

```diff
-       }
-       createLerpMode(tt) {
-         return null === tt ? Lt.g.Linear : kt.LERP_MODE_SCHEMA_MAPPING[tt]
-       }
+         return or
+       }(Wr, mr), 16, !0), rr.DH("color", or, 4, !0), rr.isVisible = mr > 0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L289` → after: `L804-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L804-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L804-L831) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L289)

```diff
-       return Number.isFinite(tt.timeFraction) && Tt(tt.pre) && Tt(tt.post)
+       const {
+         camera: Wr,
+         translucent: or
+       } = rr, mr = [Wr.position.x, Wr.position.y, Wr.position.z], xr = rr.translucentSortedFrom;
+       if (null !== xr && Math.hypot(mr[0] - xr[0], mr[1] - xr[1], mr[2] - xr[2]) < sr) return;
+       rr.translucentSortedFrom = mr;
+       const Vr = new Float64Array(or.count),
+         Zr = new Uint32Array(or.count);
+       for (let gr = 0; gr < or.count; gr++) {
+         const rr = or.KE[3 * gr] - mr[0],
+           Wr = or.KE[3 * gr + 1] - mr[1],
+           xr = or.KE[3 * gr + 2] - mr[2];
+         Vr[gr] = rr * rr + Wr * Wr + xr * xr, Zr[gr] = gr
+       }
+       Zr.sort(((rr, Wr) => Vr[Wr] - Vr[rr]));
+       const dr = new Float32Array(3 * or.count),
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L293` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L835) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L293)

```diff
-       return Number.isFinite(tt[0]) && Number.isFinite(tt[1]) && Number.isFinite(tt[2])
+       return [Math.sin(rr.heading) * Math.cos(rr.pitch), -Math.sin(rr.pitch), Math.cos(rr.heading) * Math.cos(rr.pitch)]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L296-L305` → after: `L838-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L838-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L838-L839) · [Before (L296-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L296-L305)

```diff
-     function Ot(tt, pt, ht, Lt, Rt, At, bt, Ut) {
-       const Gt = At - pt,
-         et = At - Lt,
-         kt = Ut - Lt,
-         mt = [null, null, null];
-       for (let Tt = 0; Tt < mt.length; Tt++) mt[Tt] = rt(tt[Tt], ht[Tt], Rt[Tt], bt[Tt], Gt, kt);
-       return {
-         RL: et,
-         AL: mt
-       }
+     function UW(rr) {
+       return [Math.cos(rr), 0, -Math.sin(rr)]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L308` → after: `L842-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L842-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L842-L860) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L308)

```diff
-     function rt(tt, pt, ht, Lt, At, bt) {
+     function zW(rr, Wr, or) {
+       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
+         heading: rW,
+         pitch: WW
+       };
+       const xr = [rr.max[0] - rr.min[0], rr.max[1] - rr.min[1], rr.max[2] - rr.min[2]],
+         Vr = NW(mr),
+         Zr = UW(mr.heading),
+         dr = FW(Vr, Zr),
+         Rr = Math.tan(or / 2),
+         gr = Rr * Wr;
+       let Xr = 1;
+       for (const nr of [-xr[0] / 2, xr[0] / 2])
+         for (const rr of [-xr[1] / 2, xr[1] / 2])
+           for (const Wr of [-xr[2] / 2, xr[2] / 2]) {
+             const or = [nr, rr, Wr],
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L310-L312` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L862-L864) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L310-L312)

```diff
-         UL: Rt.d.computeShortestRotation(tt, ht) / At,
-         GL: Rt.d.computeShortestRotation(pt, Lt) / bt,
-         delta: Rt.d.computeShortestRotation(pt, ht)
+         position: LW([rr.min[0] + xr[0] / 2, rr.min[1] + xr[1] / 2, rr.min[2] + xr[2] / 2], lW(Vr, -Xr * oW)),
+         heading: mr.heading,
+         pitch: mr.pitch
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L316-L325` → after: `L868-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L868-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L868-L872) · [Before (L316-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L316-L325)

```diff
-     function ft(tt, pt, ht, Lt, Rt, At, bt, Ut) {
-       const Gt = At - pt,
-         et = At - Lt,
-         kt = Ut - Lt,
-         mt = [null, null, null];
-       for (let Tt = 0; Tt < mt.length; Tt++) mt[Tt] = {
-         UL: (Rt[Tt] - tt[Tt]) / Gt,
-         GL: (bt[Tt] - ht[Tt]) / kt,
-         delta: Rt[Tt] - ht[Tt]
-       };
+     function DW(rr, Wr, or) {
+       const mr = KW(rr),
+         xr = KW(or),
+         Vr = LW(rr.position, lW(Wr, -1)),
+         Zr = [0, 1, 2].reduce(((rr, Wr) => LW(rr, lW(xr[Wr], QW(Vr, mr[Wr])))), [0, 0, 0]);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L327-L328` → after: `L874-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L874-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L874-L876) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L327-L328)

```diff
-         RL: et,
-         AL: mt
+         position: LW(Wr, Zr),
+         heading: or.heading,
+         pitch: or.pitch
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L333` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L881) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L333)

```diff
-       return it("number" === typeof tt ? [tt, tt, tt] : tt)
+       return lW(LW(rr.min, rr.max), .5)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L337` → after: `L885-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L885-L887) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L337)

```diff
-       return [qt(tt[0]), qt(tt[1]), qt(tt[2])]
+       const Wr = NW(rr),
+         or = UW(rr.heading);
+       return [Wr, or, FW(Wr, or)]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L340-L341` → after: `L890-L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L890-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L890-L891) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L340-L341)

```diff
-     function qt(tt) {
-       return Number.isFinite(tt) ? Math.min(bt.l, Math.max(-bt.l, tt)) : tt
+     function LW(rr, Wr) {
+       return [rr[0] + Wr[0], rr[1] + Wr[1], rr[2] + Wr[2]]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L344-L346` → after: `L894-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L894-L895) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L344-L346)

```diff
-     function ot(tt) {
-       const [pt, ht, Lt] = tt, bt = -(0, At.f)(pt), Ut = -(0, At.f)(ht), Gt = (0, At.f)(Lt), et = Rt.d.quaternionFromEulerZYX(bt, Ut, Gt);
-       return Rt.d.eulerYXZFromQuaternion(et)
+     function lW(rr, Wr) {
+       return [rr[0] * Wr, rr[1] * Wr, rr[2] * Wr]
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L354-L355` → after: `L898-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L898-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L898-L930) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L354-L355)

```diff
-     function Qt(tt) {
-       return [-tt[0] * It, tt[1] * It, tt[2] * It]
+     function QW(rr, Wr) {
+       return rr[0] * Wr[0] + rr[1] * Wr[1] + rr[2] * Wr[2]
+     }
+ 
+     function FW(rr, Wr) {
+       return [rr[1] * Wr[2] - rr[2] * Wr[1], rr[2] * Wr[0] - rr[0] * Wr[2], rr[0] * Wr[1] - rr[1] * Wr[0]]
+     }
+   },
+   40532: (rr, Wr, or) => {
+     or.d(Wr, {
+       B: () => Xr,
+       e: () => mr,
+       h: () => xr,
+       i: () => Sr,
+       k: () => nr,
+       l: () => dr,
+ ... (17 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L359-L360` → after: `L934-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L934-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L934-L940) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L359-L360)

```diff
-       const [pt, ht, Lt] = tt;
-       return [pt >= 0 ? Math.PI - pt : -Math.PI - pt, Bt(ht + Math.PI), Bt(Lt + Math.PI)]
+       if (!Number.isFinite(rr)) return rr;
+       const Wr = rr - Vr * Math.floor(rr / Vr);
+       return Wr < Vr ? Wr : 0
+     }
+ 
+     function Xr(rr, Wr) {
+       return rr + Rr(rr, Wr)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L364` → after: `L944-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L944-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L944-L954) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L364)

```diff
-       return Rt.d.mod(tt + Math.PI, 2 * Math.PI) - Math.PI
+       return Math.max(-mr, Math.min(mr, rr))
+     }
+ 
+     function Sr(rr, Wr, or) {
+       const mr = Math.cos(Wr);
+       return or[0] = mr * Math.sin(rr), or[1] = -Math.sin(Wr), or[2] = mr * Math.cos(rr), or
+     }
+ 
+     function Er(rr, Wr, or, mr) {
+       const xr = Math.sqrt(rr * rr + or * or);
+       return xr < Zr && Math.abs(Wr) < Zr || (xr >= Zr && (mr.heading = Math.atan2(rr, or)), mr.pitch = nr(Math.atan2(-Wr, xr) + 0)), mr
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L368` → after: `L958-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L958-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L958-L962) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L368)

```diff
-       return Math.abs(Rt.d.computeShortestRotation(tt[0], pt[0])) + Math.abs(Rt.d.computeShortestRotation(tt[1], pt[1])) + Math.abs(Rt.d.computeShortestRotation(tt[2], pt[2]))
+       return Er(rr[0], rr[1], rr[2], Wr)
+     }
+ 
+     function Nr(rr, Wr, or) {
+       return Er(Wr[0] - rr[0], Wr[1] - rr[1], Wr[2] - rr[2], or)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L372` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L965) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L372)

```diff
-   40455: (tt, pt, ht) => {
+   41851: (rr, Wr, or) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L374-L377` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L967) · [Before (L374-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L374-L377)

```diff
-       b: () => bt,
-       c: () => At,
-       g: () => Lt,
-       j: () => Rt
+       c: () => Zr
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L379-L390` → after: `L969-L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L969-L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/292.js#L969-L979) · [Before (L379-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/292.js#L379-L390)

```diff
-     let Lt = function(tt) {
-         return tt[tt.Linear = 0] = "Linear", tt[tt.CatmullRomSpline = 1] = "CatmullRomSpline", tt
-       }({}),
-       Rt = function(tt) {
-         return tt[tt.NoLoop = 0] = "NoLoop", tt[tt.LoopOnLastFrame = 1] = "LoopOnLastFrame", tt[tt.HoldOnLastFrame = 2] = "HoldOnLastFrame", tt
-       }({}),
-       At = function(tt) {
-         return tt[tt.Movement = 0] = "Movement", tt[tt.Action = 1] = "Action", tt[tt.Emote = 2] = "Emote", tt[tt.Custom = 3] = "Custom", tt
-       }({}),
-       bt = function(tt) {
-         return tt[tt.Start = 0] = "Start", tt[tt.Stop = 1] = "Stop", tt
-       }({})
+     var mr = or(3903),
+       xr = or(3911);
+ 
+     function Vr() {
+       document.pointerLockElement && document.exitPointerLock()
+     }
+ 
+     function Zr() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vr;
+       (0, xr.v)(mr.h.PointerLock, mr.l.Releasing, 0, 0, 0), rr()
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/293.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/293.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22)

#### 1. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L4)

```diff
-   40476: (tt, pt, ht) => {
+   42374: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L6)

```diff
-       settleGuestBackupConflict: () => Ot
+       c: () => Rr,
+       d: () => dr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L8-L34` → after: `L9-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L9-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L9-L316) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L8-L34)

```diff
-     var Lt = ht(1410),
-       Rt = ht(2311),
-       At = ht(1532),
-       bt = ht(2266),
-       Ut = ht(22),
-       Gt = ht(2646),
-       et = ht(1429),
-       kt = ht(1159),
-       mt = ht(1348),
-       Tt = ht(2667);
-     async function Ot() {
-       try {
-         await bt.d;
-         const pt = await mt.userContextManager.getCurrentUserContext(),
-           ht = kt.e.heldConflict();
-         if (null === ht) return;
- ... (11 more removed lines; see GitHub link above)
+     var mr = or(4129),
+       xr = or(1329),
+       Vr = or(40026),
+       Zr = or(1425);
+ 
+     function dr(rr) {
+       return `AchievementDifficulty-${rr}`
+     }
+ 
+     function Rr(rr) {
+       let {
+         difficulty: Wr,
+         labelShown: or = !0
+       } = rr;
+       const {
+         t: Rr
+ ... (292 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L36-L60` → after: `L318-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L318-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L318-L390) · [Before (L36-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L36-L60)

```diff
-         await async function(tt, pt) {
-           if ("reason" in pt) {
-             var ht;
-             return "hasProgress" === pt.reason && (null === (ht = kt.e.heldConflict()) || void 0 === ht ? void 0 : ht.pageAccountId) !== tt.pageAccountId ? void ft("held", tt) : (await kt.e.settle(), void ft("hasProgress" === pt.reason ? "km" : pt.reason, tt))
-           }
-           if (!rt(await mt.userContextManager.getCurrentUserContext(), tt)) return void ft("held", tt);
-           const {
-             backup: Lt
-           } = tt;
-           ft("yielded", tt);
-           const {
-             gameAccountReleased: Rt
-           } = pt, At = await (0, Tt.l)(Lt, {
-             leftKeepsGameAccount: !Rt,
-             gameAccountReleased: Rt
-           });
- ... (9 more removed lines; see GitHub link above)
+       }
+       load() {
+         const rr = this.now();
+         this.mocked || this.fetching || null !== this.fetchedAtMs && rr - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = rr, this.fetchRarities().then((rr => {
+           this.mocked || this.set(Vr(rr))
+         }), (rr => {
+           console.error("Failed to load achievement rarities", rr)
+         })).finally((() => {
+           this.fetching = !1
+         })))
+       }
+       setMock(rr) {
+         this.mocked = !0, this.set(Vr(rr))
+       }
+       set(rr) {
+         this.rarities = rr;
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L62-L63` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L392) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L62-L63)

```diff
-         whamm: ht,
-         type: At
+         retiresAt: Wr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L65-L68` → after: `L394-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L394-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L394-L428) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L65-L68)

```diff
-       return ht === pt.pageAccountId && null !== At && (At === Lt.d.ANONYMOUS || (0, Rt.d)(At)) && !(0, Ut.d)(Ut.b.get("gameState"))
-     }
- 
-     function ft(tt, pt) {
+       return void 0 === Wr ? null : Date.parse(Wr)
+     }
+ 
+     function Er(rr) {
+       return rr.hidesCountdown ? null : Sr(rr)
+     }
+ 
+     function Br(rr, Wr) {
+       return (0, xr.ob)(rr, Wr) ? null : Er(rr)
+     }
+ 
+     function Nr(rr, Wr) {
+       let or = null;
+       for (const mr of rr.tiers) {
+         const rr = null === mr.unlockedAt ? Br(mr.definition, Wr) : null;
+         null !== rr && (null === or || rr < or) && (or = rr)
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L70-L72` → after: `L430-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L430-L431) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L70-L72)

```diff
-         unread: ht,
-         pageAccountId: Lt,
-         backup: Rt
+         definition: Vr,
+         unlockedAt: dr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L74-L78` → after: `L433-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L433-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L433-L439) · [Before (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L74-L78)

```diff
-       (0, At.logClientLineFromEveryPage)("guest_backup_conflict", {
-         outcome: tt,
-         unread: ht ? "1" : "0",
-         page: Lt,
-         backup: Rt.accountId
+       const Rr = null === dr ? Br(Vr, mr) : null,
+         gr = null === Rr ? null : nr(Rr, mr);
+       if (null !== gr) return (0, Zr.l)(rr, Wr, gr);
+       if (!(0, xr.ob)(Vr, mr)) return null;
+       const Xr = zr(Vr);
+       return null === Xr ? rr("achievements:limitedTime") : rr("achievements:limitedTimeOn", {
+         date: (0, Zr.e)(Wr, Xr)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/293.js` (Changed code · before: `L81` → after: `L442-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-d9617555a1229d3e2dd0fa6a3a6883a9f2408fded9956974696d2ef5759b5e22) · [After (L442-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/293.js#L442-L699) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/293.js#L81)

```diff
-   }
+ 
+     function pr(rr, Wr, or) {
+       const mr = Object.keys(Wr.achievements).filter((rr => (0, xr.ob)(Wr.achievements[rr], or))).map((or => (0, dr.p)(rr, Wr, or))).filter((rr => null !== rr.unlockedAt)),
+         Zr = Object.keys(Wr.counters).map((rr => ({
+           counter: rr,
+           ids: (0, xr.T)(Wr, rr)
+         })));
+       return (0, Vr.g)(mr, Zr)
+     }
+ 
+     function Kr(rr, Wr) {
+       const or = [],
+         mr = [];
+       for (const xr of rr.shown.sets) {
+         const Zr = pr(rr, xr, Wr);
+         0 !== Zr.length && ((0, Vr.E)(xr, Wr) ? or.push(...Zr) : mr.push({
+ ... (242 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/294.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/294.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79)

#### 1. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L4-L21` → after: `L4-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L4-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L488) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/294.js#L4-L21)

```diff
-   43588: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       reportShaderPackCouldntRun: () => mt,
-       reportShaderPackFailedInGame: () => Tt,
-       reportShaderPackSession: () => Ot
-     });
-     var Lt = ht(707),
-       Rt = ht(856),
-       At = ht(1809),
-       bt = ht(2215),
-       Ut = ht(1823),
-       Gt = ht(40510),
-       et = ht(1036),
-       kt = ht(5186);
- 
-     function mt(tt) {
- ... (2 more removed lines; see GitHub link above)
+   40945: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => gr
+     });
+     var mr = or(6518);
+     const xr = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+ 
+     function Vr(rr) {
+       return new Promise(((Wr, or) => {
+         rr.onsuccess = () => {
+           Wr(rr.result)
+         }, rr.onerror = () => {
+           or(rr.error)
+         }
+       }))
+     }
+ ... (469 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L24-L25` → after: `L491-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L491-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/294.js#L491-L528) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/294.js#L24-L25)

```diff
-       mt("shaderPack:failedToCompile"), kt.shaderPackPage.loadActive().then((async tt => {
-         if (null !== tt && void 0 !== tt && tt.presetCopy) {
+       return xr()('(()=>{var rr={5:(rr,Wr,or)=>{function mr(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function xr(rr){return rr instanceof Uint8Array&&(!mr()||!Buffer.isBuffer(rr))}function Vr(rr){return rr i … [truncated]
+     }
+     class Zr {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = rr, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(rr) {
+         return new Promise(((Wr, or) => {
+           var mr;
+           const xr = null !== (mr = this.worker) && void 0 !== mr ? mr : this.start();
+           if (null === xr) return void or(this.failure);
+           const Vr = this.nextId++;
+           this.waiting.set(Vr, {
+             resolve: Wr,
+             reject: or
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L27-L32` → after: `L530-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L530-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/294.js#L530-L772) · [Before (L27-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/294.js#L27-L32)

```diff
-             turnOffFailedPreset: pt
-           } = await ht.e(162).then((() => ht(9023)));
-           await pt(tt.presetCopy)
-         }
-       })).catch((tt => {
-         console.error("Failed to turn off the shader pack preset", tt)
+             id: Wr,
+             bytes: or,
+             inflatedBytes: mr
+           } = rr.data, xr = this.waiting.get(Wr);
+           this.waiting.delete(Wr), this.stopWatchdog(), this.waiting.size > 0 && (this.watchdog = this.startWatchdog()), null === xr || void 0 === xr || xr.resolve({
+             bytes: or,
+             inflatedBytes: mr
+           })
+         }, this.worker.onerror = rr => {
+           this.broke(rr.message || "it didn't load")
+         }, this.worker.onmessageerror = () => {
+           this.broke("a reply couldn't be read")
+         }, this.worker
+       }
+       startWatchdog() {
+         const rr = performance.now();
+ ... (227 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L35-L48` → after: `L775-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L775-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/294.js#L775-L801) · [Before (L35-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/294.js#L35-L48)

```diff
-     async function Ot(tt, pt) {
-       var ht;
-       const Lt = null === (ht = await kt.shaderPackPage.preload()) || void 0 === ht ? void 0 : ht.listing,
-         bt = (0, Gt.b)();
-       Lt && null !== bt && await Ut.d.reportShaderPackSession(tt, {
-         packId: Lt.packId,
-         sourceHash: Lt.sourceHash,
-         game: (0, At.g)(pt, Rt.x, "other"),
-         playSessionId: bt,
-         visitSessionId: (0, et.getVisitSessionId)()
-       })
-     }
-   },
-   40510: (tt, pt, ht) => {
+   },
+   40906: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => mr
+     });
+     class mr extends Error {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         super(rr), this.status = Wr, this.storageCode = or
+       }
+     }
+   },
+   40878: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       e: () => Vr,
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/294.js` (Changed code · before: `L51-L102` → after: `L804-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-375e626bf8c507face6e03ac563dc3ef588400b4ea5a613ff761e5f9de4c6b79) · [After (L804-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/294.js#L804-L821) · [Before (L51-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/294.js#L51-L102)

```diff
-       f: () => kt,
-       j: () => Ot,
-       m: () => mt
-     });
-     var Lt = ht(432),
-       Rt = ht(1033),
-       At = ht(1040),
-       bt = ht(39);
-     const Ut = {
-         idStorageKey: "playSessionId",
-         lastActivityStorageKey: "playSessionLastActivityMs",
-         expiryMs: 3e5
-       },
-       Gt = "playSessionGameNameWithVariation",
-       et = "wasMatchmakePlayer";
- 
- ... (36 more removed lines; see GitHub link above)
+       e: () => Rr,
+       h: () => xr,
+       i: () => Vr,
+       k: () => mr,
+       n: () => Zr
+     });
+     const mr = "/index/replay/segment-upload-url",
+       xr = "/index/replay/manifest";
+     const Vr = 65536;
+ 
+     function Zr(rr) {
+       return {
+         count: Math.ceil(rr.segmentDurationMs / rr.partDurationMs) + 1,
+         maxBytes: Math.ceil(1.5 * rr.bitrate / 8 * (rr.partDurationMs / 1e3)) + 32768
+       }
+     }
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/295.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/295.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad)

#### 1. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L4-L6)

```diff
-   45867: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       LobbyManageView: () => Ip
+   40968: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Kg,
+       i: () => yE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L14` → after: `L9-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L9-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L9-L131) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L8-L14)

```diff
-     var Lt = ht(64),
-       Rt = ht(1797),
-       At = ht(41138),
-       bt = ht(3964),
-       Ut = ht(3973),
-       Gt = ht(3941),
-       et = ht(40610);
+     const mr = "0.9.4",
+       xr = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: mr
+       };
+     var Vr = xr;
+     const Zr = "$early_access_features",
+       dr = "$active_feature_flags",
+       Rr = "$feature_flag_details",
+       gr = "$feature_flag_errors",
+       Xr = "$feature_flag_evaluated_at",
+       nr = "$feature_flag_request_id",
+       Sr = "$minimal_flag_called_events",
+       Er = "$enabled_feature_flags",
+ ... (107 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L16-L45` → after: `L133-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L133-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L133-L141) · [Before (L16-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L16-L45)

```diff
-     function kt() {
-       const [tt, pt] = (0, Lt.useState)(new Map);
-       return {
-         get: pt => tt.get(pt),
-         hold: (0, Lt.useCallback)(((tt, ht, Lt) => {
-           pt((pt => new Map(pt).set(tt, ht))), Lt.then((() => {
-             pt((pt => {
-               const ht = new Map(pt);
-               return ht.delete(tt), ht
-             }))
-           }))
-         }), [])
-       }
-     }
-     var mt = ht(1330),
-       Tt = ht.n(mt),
- ... (14 more removed lines; see GitHub link above)
+     function Eo(rr, Wr) {
+       return -1 !== rr.indexOf(Wr)
+     }
+     const Bo = function(rr) {
+         return rr.trim()
+       },
+       No = function(rr) {
+         return rr.replace(/^\$/, "")
+       };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L47-L52` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L143-L161) · [Before (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L47-L52)

```diff
-     function jt(tt, pt, ht) {
-       return pt.map((pt => {
-         if ("string" === typeof pt) return pt;
-         const Lt = "str" in pt ? pt.str : pt;
-         return "string" === typeof Lt ? Lt : "entityName" in Lt ? Lt.entityName : "translationKey" in Lt ? tt(Lt.translationKey, (0, Ot.q)(Lt.params, ht)) : ""
-       })).join("")
+     function Uo(rr) {
+       var Wr;
+       const or = [];
+       return null !== (Wr = JSON.stringify(rr, (function(rr, Wr) {
+         if ("bigint" == typeof Wr) return Wr.toString();
+         if ("function" != typeof Wr && "symbol" != typeof Wr) {
+           if (Wr instanceof Error) return {
+             name: Wr.name,
+             message: Wr.message,
+             stack: Wr.stack
+           };
+           if (Wr && "object" == typeof Wr) {
+             for (; or.length > 0 && or[or.length - 1] !== this;) or.pop();
+             if (or.includes(Wr)) return "[Circular]";
+             or.push(Wr)
+           }
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L55-L58` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L190-L195) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L55-L58)

```diff
-     function lt(tt, pt, ht, Lt, Rt) {
-       return Rt - Lt < 6e4 ? tt(`${ht}JustNow`) : tt(ht, {
-         time: (0, Ct.ib)((0, Ot.p)(pt, ht), Lt, Rt)
-       })
+     function Go(rr) {
+       return null === rr || "object" != typeof rr
+     }
+ 
+     function to(rr, Wr) {
+       return {}.toString.call(rr) === `[object ${Wr}]`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L65-L75` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L199-L208) · [Before (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L65-L75)

```diff
-       let {
-         status: pt
-       } = tt;
-       return (0, dt.jsx)("span", {
-         className: Tt()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !pt.ok
-         }),
-         children: (0, dt.jsx)(Xt.c, {
-           text: pt.text
-         })
-       })
+       switch ({}.toString.call(rr)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return vo(rr, Error)
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L79-L115` → after: `L212-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L212-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L212-L233) · [Before (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L79-L115)

```diff
-       let {
-         names: pt,
-         cap: ht,
-         filterFrom: Rt,
-         moreLabel: At,
-         reveal: bt = null,
-         renderRow: Ut
-       } = tt;
-       const {
-         t: Gt
-       } = (0, Ot.A)(), [et, kt] = (0, Lt.useState)(!1), [mt, Tt] = (0, Lt.useState)(""), ft = et || null !== bt && pt.indexOf(bt) >= ht, it = (ft || pt.length <= ht) && null !== Rt && pt.length > Rt, qt = mt.trim().toLowerCase();
-       let ot = ft ? pt : pt.slice(0, ht);
-       return it && "" !== qt && (ot = ot.filter((tt => tt.toLowerCase().includes(qt)))), (0, dt.jsxs)(dt.Fragment, {
-         children: [it && (0, dt.jsx)(st.b, {
-           className: "LobbyManageFilter",
-           placeholderText: Gt("lobbyManage:findName"),
- ... (21 more removed lines; see GitHub link above)
+       return "u" > typeof Event && vo(rr, Event)
+     }
+ 
+     function vo(rr, Wr) {
+       try {
+         return rr instanceof Wr
+       } catch (rr) {
+         return !1
+       }
+     }
+     const Mo = [!0, "true", 1, "1", "yes"],
+       Jo = rr => Eo(Mo, rr),
+       qo = [!1, "false", 0, "0", "no"];
+ 
+     function Ho(rr, Wr, or, mr, xr, Vr, Zr) {
+       try {
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L119-L142` → after: `L237-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L237-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L237-L250) · [Before (L119-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L119-L142)

```diff
-       let {
-         value: pt,
-         placeholder: ht,
-         ariaLabel: Rt,
-         maxLength: At,
-         wide: bt = !1,
-         onSave: Ut
-       } = tt;
-       const Gt = (0, Lt.useRef)(null),
-         [et, kt] = (0, Lt.useState)(0),
-         mt = (0, Lt.useRef)(!0),
-         Ot = (0, Lt.useRef)(null),
-         rt = (0, Lt.useRef)({
-           value: pt,
-           onSave: Ut
-         });
- ... (8 more removed lines; see GitHub link above)
+       return function() {
+         var Wr = this,
+           or = arguments;
+         return new Promise((function(mr, xr) {
+           var Vr = rr.apply(Wr, or);
+ 
+           function Zr(rr) {
+             Ho(Vr, mr, xr, Zr, dr, "next", rr)
+           }
+ 
+           function dr(rr) {
+             Ho(Vr, mr, xr, Zr, dr, "throw", rr)
+           }
+           Zr(void 0)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L145-L165` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L273-L275) · [Before (L145-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L145-L165)

```diff
-       return (0, Lt.useEffect)((() => {
-         null === Ot.current && Gt.current && (Gt.current.value = pt)
-       }), [pt, et]), (0, Lt.useEffect)((() => () => {
-         mt.current = !1, ft()
-       }), []), (0, dt.jsx)("div", {
-         className: Tt()("LobbyManageRuleInput", {
-           LobbyManageRuleInputWide: bt
-         }),
-         onBlur: ft,
-         children: (0, dt.jsx)(st.b, {
-           domRef: Gt,
-           defaultValue: pt,
-           placeholderText: ht,
-           ariaLabel: Rt,
-           maxLength: At,
-           onValueChange: tt => {
- ... (5 more removed lines; see GitHub link above)
+ 
+     function yo(rr, Wr, or, mr, xr) {
+       return Wr > or && (mr.warn("min cannot be greater than max."), Wr = or), Oo(rr) ? rr > or ? (mr.warn(" cannot be  greater than max: " + or + ". Using max value instead."), or) : Wr > rr ? (mr.warn(" cannot be less than min: " + Wr + ". Using min value instead."), Wr) : rr : … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L167` → after: `L277-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L277-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L277-L345) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L167)

```diff
-     const gt = ["mod", "coOwner"],
+     var io = class {
+       constructor(rr) {
+         this._buckets = {}, this._onBucketRateLimited = rr._onBucketRateLimited, this._bucketSize = yo(rr.bucketSize, 0, 100, rr._logger), this._refillRate = yo(rr.refillRate, 0, this._bucketSize, rr._logger), this._refillInterval = yo(rr.refillInterval, 0, 864e5, rr._logger)
+       }
+       _applyRefill(rr, Wr) {
+         const or = Math.floor((Wr - rr.lastAccess) / this._refillInterval);
+         or > 0 && (rr.tokens = Math.min(rr.tokens + or * this._refillRate, this._bucketSize), rr.lastAccess = rr.lastAccess + or * this._refillInterval)
+       }
+       consumeRateLimit(rr) {
+         var Wr;
+         const or = Date.now(),
+           mr = String(rr);
+         let xr = this._buckets[mr];
+         return xr ? this._applyRefill(xr, or) : (xr = {
+           tokens: this._bucketSize,
+           lastAccess: or
+ ... (53 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L169-L173` → after: `L347-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L347-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L347-L474) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L169-L173)

```diff
-         coOwner: "lobbyManage:roleCanCoOwner",
-         mod: "lobbyManage:roleCanMod",
-         coder: "lobbyManage:roleCanCoder",
-         builder: "lobbyManage:roleCanBuilder"
-       };
+         "NT3.51": "NT 3.11",
+         "NT4.0": "NT 4.0",
+         "5.0": "2000",
+         5.1: "XP",
+         5.2: "XP",
+         "6.0": "Vista",
+         6.1: "7",
+         6.2: "8",
+         6.3: "8.1",
+         6.4: "10",
+         "10.0": "10"
+       },
+       sm = function(rr, Wr, or, mr) {
+         Wr = Wr || "";
+         const xr = function(rr) {
+           return (null == rr ? void 0 : rr.brave) ? bm : null
+ ... (112 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L176-L381` → after: `L477-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L477-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L477-L508) · [Before (L176-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L176-L381)

```diff
-       var pt, ht, At;
-       let {
-         name: bt,
-         place: Ut,
-         openedIn: Gt,
-         isYou: et,
-         manage: mt,
-         hiddenNames: Tt,
-         zIndex: ft
-       } = tt;
-       const {
-         t: Kt,
-         selectedLanguage: it
-       } = (0, Ot.A)(), [qt, ot] = (0, Lt.useState)(null), {
-         state: Ct
-       } = mt, Xt = `player:${bt}`, st = (0, Qt.l)(Ut, null !== Ct.gamemodes), ut = mt.statusOf(Xt), Pt = mt.isPending(Xt), nt = kt(), vt = Date.now(), Zt = tt => {
- ... (190 more removed lines; see GitHub link above)
+       let Wr = "";
+       for (let or = 0; rr.length > or; or++) {
+         const mr = rr.charCodeAt(or);
+         if (55296 > mr || mr > 56319) Wr += 56320 > mr || mr > 57343 ? rr[or] : "\ufffd";
+         else {
+           const mr = rr.charCodeAt(or + 1);
+           56320 > mr || mr > 57343 ? Wr += "\ufffd" : (Wr += rr[or] + rr[or + 1], or++)
+         }
+       }
+       return Wr
+     }
+ 
+     function dx(rr, Wr) {
+       if (!Wr) return rr;
+       let or = [];
+       try {
+ ... (16 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L383` → after: `L510-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L510-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L510-L546) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L383)

```diff
-       })
+       }
+       return rr
+     }
+     Date, Date;
+     const Rx = 3e5;
+     var gx = class {
+       record(rr) {
+         if ("too-large" === rr.kind) return;
+         if ("retry-later" !== rr.kind) return void this.reset();
+         if (!rr.retryAfterMs) return;
+         const Wr = this.isOpen(),
+           or = Date.now(),
+           mr = Math.min(rr.retryAfterMs, Rx);
+         if (!Wr) return this._installedAt = or, void(this._until = or + mr);
+         this._until = Math.max(this._until, Math.min(or + mr, this._installedAt + Rx))
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L386-L509` → after: `L549-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L549-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L549-L559) · [Before (L386-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L386-L509)

```diff
-     function vt(tt) {
-       var pt, ht, Rt, At;
-       let {
-         manage: bt,
-         focusRequest: Ut,
-         onFocused: Gt
-       } = tt;
-       const {
-         t: et
-       } = (0, Ot.A)(), kt = (0, ot.i)("players"), mt = (0, ot.i)("hiddenPlayerNames"), Tt = (0, Lt.useRef)(null), {
-         state: ft
-       } = bt, it = null === kt.localId ? null : null !== (pt = null === (ht = kt.byId[kt.localId]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : null, [qt] = (0, Lt.useState)((() => (0, Qt.x)(ft, it))), Yt = (0, Qt.r)(qt, ft, it), [Bt, Dt] = (0, Lt.useState)(!1), M … [truncated]
-       (0, Lt.useEffect)((() => {
-         var tt, pt;
-         if (null === Ut) return;
-         const ht = null === (tt = Tt.current) || void 0 === tt ? void 0 : tt.querySelector(`[data-lobby-manage-row="${CSS.escape(Ut.name)}"]`);
- ... (108 more removed lines; see GitHub link above)
+     function Sx(rr, Wr) {
+       const or = new Error(Wr);
+       try {
+         Object.defineProperty(or, "name", {
+           value: rr,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+         })
+       } catch (rr) {}
+       return or
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L522-L524` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L563) · [Before (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L522-L524)

```diff
-       const pt = new Set;
-       for (const ht of tt) pt.add(ht.toLowerCase());
-       return pt
+       return rr ? rr.split("#")[0] : rr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L528-L577` → after: `L567-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L567-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L567-L597) · [Before (L528-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L528-L577)

```diff
-       var pt, ht;
-       let {
-         state: Rt,
-         lobbyName: At,
-         listed: bt,
-         isListed: Ut,
-         ZY: Gt,
-         rC: et,
-         statusOf: kt
-       } = tt;
-       const {
-         t: mt,
-         selectedLanguage: Tt
-       } = (0, Ot.A)(), rt = (0, yt.k)(), ft = (0, ot.i)("players"), it = null === ft.localId ? null : null !== (pt = null === (ht = ft.byId[ft.localId]) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : null, qt = (0, Lt.useMemo)((() => (0, Ht.f)(rt.friends, At, Rt.her … [truncated]
-         let {
-           refused: pt,
- ... (34 more removed lines; see GitHub link above)
+       try {
+         return rr()
+       } catch (rr) {
+         return
+       }
+     }
+ 
+     function Nx(rr, Wr) {
+       const or = setTimeout(rr, Wr);
+       return null != or && or.unref && (null == or || or.unref()), or
+     }
+ 
+     function Ux(rr, Wr, or) {
+       return zx.apply(this, arguments)
+     }
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L579-L638` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L599) · [Before (L579-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L579-L638)

```diff
-       }(Yt, Qt, Mt), Xt = (tt, pt) => {
-         var ht, Lt;
-         const At = tt.toLowerCase(),
-           bt = It.get(At),
-           et = Rt.here.find((tt => tt.name.toLowerCase() === At)),
-           Ot = Rt.refused.find((tt => tt.name.toLowerCase() === At)),
-           rt = null !== (ht = null === kt || void 0 === kt ? void 0 : kt(tt)) && void 0 !== ht ? ht : null;
-         let ft = null;
-         rt ? ft = (0, dt.jsx)(Wt, {
-           status: rt
-         }) : Ot ? ft = lt(mt, Tt.code, "lobbyManage:triedToJoinAgo", Ot.at, Date.now()) : bt && et ? ft = mt("lobbyManage:friendHere") : bt ? ft = "online" === bt.place ? mt("lobbyManage:friendOnline") : mt("lobbyManage:friend") : et && (ft = mt("lobbyManage:hereStatus"));
-         let Kt = null !== (Lt = null === bt || void 0 === bt ? void 0 : bt.friend) && void 0 !== Lt ? Lt : (0, Dt.f)(tt, null);
-         return !bt && null !== et && void 0 !== et && et.id && (Kt = (0, Bt.h)(et.id, et.name).playerSocialPreview), (0, dt.jsx)(ct.d, {
-           playerSocialPreview: Kt,
-           isFriend: void 0 !== bt,
-           hideFriendBadge: !0,
- ... (44 more removed lines; see GitHub link above)
+       }))).apply(this, arguments)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L642-L702` → after: `L603-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L603-L607) · [Before (L642-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L642-L702)

```diff
-       let {
-         manage: pt,
-         listing: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, Ot.A)(), At = (tt, ht) => ((0, Rt.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: tt
-       }), pt.send({
-         type: "setListing",
-         field: tt,
-         value: ht
-       }, `listing:${tt}`)), bt = tt => {
-         const ht = pt.statusOf(`listing:${tt}`);
-         return ht && !ht.ok && (0, dt.jsx)("div", {
- ... (45 more removed lines; see GitHub link above)
+       return Dx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
+         return typeof rr
+       } : function(rr) {
+         return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
+       }, Dx(rr)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L705-L716` → after: `L610-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L610-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L610-L623) · [Before (L705-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L705-L716)

```diff
-     function tp(tt) {
-       let {
-         value: pt,
-         ariaLabel: ht,
-         onSave: Rt
-       } = tt;
-       const At = (0, Lt.useRef)(null),
-         bt = (0, Lt.useRef)({
-           value: pt,
-           onSave: Rt
-         });
-       bt.current = {
+     function px(rr, Wr, or) {
+       return (Wr = function(rr) {
+         var Wr = function(rr) {
+           if ("object" != Dx(rr) || !rr) return rr;
+           var Wr = rr[Symbol.toPrimitive];
+           if (void 0 !== Wr) {
+             var or = Wr.call(rr, "string");
+             if ("object" != Dx(or)) return or;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return String(rr)
+         }(rr);
+         return "symbol" == Dx(Wr) ? Wr : Wr + ""
+       }(Wr)) in rr ? Object.defineProperty(rr, Wr, {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L718-L747` → after: `L625-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L625-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L625-L628) · [Before (L718-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L718-L747)

```diff
-         onSave: Rt
-       };
-       const Ut = (0, Lt.useRef)(null),
-         Gt = (0, Lt.useRef)(!1),
-         et = tt => {
-           Gt.current && tt.value !== bt.current.value && tt.value !== Ut.current && (Ut.current = tt.value, bt.current.onSave(tt.value))
-         };
-       return (0, Lt.useEffect)((() => {
-         At.current && document.activeElement !== At.current && (At.current.value = pt)
-       }), [pt]), (0, Lt.useEffect)((() => {
-         const tt = At.current,
-           pt = () => {
-             et(tt)
-           };
-         return tt.addEventListener("change", pt), () => {
-           tt.removeEventListener("change", pt), et(tt)
- ... (14 more removed lines; see GitHub link above)
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : rr[Wr] = or, rr
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L750-L765` → after: `L631-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L631-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L631-L639) · [Before (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L750-L765)

```diff
-     function pp(tt) {
-       let {
-         manage: pt
-       } = tt;
-       const {
-         lobbyName: ht,
-         shownLobbyName: Lt
-       } = (0, ot.i)("connectedGame");
-       return pt.state.you.canSetVisibility && null !== ht ? (0, dt.jsx)(Lp, {
-         manage: pt,
-         lobbyName: ht,
-         worldCode: null !== Lt && void 0 !== Lt ? Lt : ht
-       }, ht) : (0, dt.jsx)(Rp, {
-         manage: pt,
-         lobbyName: null !== ht && void 0 !== ht ? ht : ""
-       })
+     function Kx(rr, Wr) {
+       var or = Object.keys(rr);
+       if (Object.getOwnPropertySymbols) {
+         var mr = Object.getOwnPropertySymbols(rr);
+         Wr && (mr = mr.filter((function(Wr) {
+           return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
+         }))), or.push.apply(or, mr)
+       }
+       return or
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L769` → after: `L643-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L643-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L643-L651) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L769)

```diff
-       return tt.map((tt => tt.toLowerCase())).sort().join(",")
+       for (var Wr = 1; arguments.length > Wr; Wr++) {
+         var or = null != arguments[Wr] ? arguments[Wr] : {};
+         Wr % 2 ? Kx(Object(or), !0).forEach((function(Wr) {
+           px(rr, Wr, or[Wr])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : Kx(Object(or)).forEach((function(Wr) {
+           Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
+         }))
+       }
+       return rr
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L774-L802` → after: `L657-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L657-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L657-L671) · [Before (L774-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L774-L802)

```diff
-       let {
-         manage: ht,
-         lobbyName: At,
-         worldCode: bt
-       } = tt;
-       const {
-         t: Ut
-       } = (0, Ot.A)(), {
-         settings: Gt,
-         loading: et,
-         change: kt,
-         retry: mt,
-         refresh: Tt
-       } = (0, Nt.f)(At), rt = (0, yt.k)(), {
-         state: it
-       } = ht, qt = (0, Lt.useRef)(Gt);
- ... (13 more removed lines; see GitHub link above)
+       const or = globalThis._posthogChunkIds,
+         mr = globalThis._debugIds;
+       if (!or && !mr) return;
+       const xr = or ? Object.keys(or) : [],
+         Vr = mr ? Object.keys(mr) : [];
+       if (ax && Ax(or, xr, Qx) && Ax(mr, Vr, Fx)) return ax;
+       Qx = or ? Lx({}, or) : void 0, Fx = mr ? Lx({}, mr) : void 0, ax = {}, null !== (Wr = lx) && void 0 !== Wr || (lx = {});
+       const Zr = (Wr, or) => {
+         for (const xr of Wr) {
+           const Wr = or[xr];
+           if (!Wr) continue;
+           const Vr = null == lx ? void 0 : lx[xr];
+           if (Vr) {
+             ax[Vr] = Wr;
+             continue
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L804-L903` → after: `L673-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L673-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L673-L679) · [Before (L804-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L804-L903)

```diff
-         }), ht
-       }, Bt = (tt, pt) => {
-         null !== pt && "error" in pt && ht.showStatus(tt, {
-           ok: !1,
-           text: [Ut(pt.error)]
-         })
-       }, Dt = async tt => {
-         if (null === Gt || tt === Gt.visibility) return;
-         (0, Rt.reportAnalyticsClick)({
-           id: "lobby_manage.set_mode",
-           value: tt
-         });
-         const pt = "whitelist" === tt ? (0, Ht.e)((0, Ht.f)(rt.friends, At, it.here.map((tt => tt.name))), Vt.d.getRecentlyInvited(At), Gt.whitelist) : [],
-           ht = await Yt({
-             setVisibility: tt
-           }, (pt => ({
- ... (84 more removed lines; see GitHub link above)
+           const Zr = rr(xr);
+           for (let rr = Zr.length - 1; rr >= 0; rr--) {
+             var mr;
+             const or = null === (mr = Zr[rr]) || void 0 === mr ? void 0 : mr.filename;
+             if (or) {
+               ax[or] = Wr, lx[xr] = or;
+               break
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L905-L911` → after: `L681-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L681-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L681-L684) · [Before (L905-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L905-L911)

```diff
-           },
-           statusOf: tt => ht.statusOf(`whitelist:${tt.toLowerCase()}`)
-         }), "public" === (null === Gt || void 0 === Gt ? void 0 : Gt.visibility) && null !== it.listing && (0, dt.jsx)(Jt, {
-           manage: ht,
-           listing: it.listing
-         })]
-       })
+           }
+         }
+       };
+       return mr && Zr(Vr, mr), or && Zr(xr, or), ax
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L914-L982` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L687-L688) · [Before (L914-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L914-L982)

```diff
-     function Rp(tt) {
-       var pt;
-       let {
-         manage: ht,
-         lobbyName: Lt
-       } = tt;
-       const {
-         t: At
-       } = (0, Ot.A)(), {
-         state: bt
-       } = ht, Ut = kt(), Gt = null !== (pt = bt.whitelist) && void 0 !== pt ? pt : [];
-       return (0, dt.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, dt.jsxs)("div", {
-           className: "LobbyManageBox",
-           children: [(0, dt.jsx)(Kt.b, {
- ... (53 more removed lines; see GitHub link above)
+     function Ax(rr, Wr, or) {
+       return rr && or ? Wr.length === Object.keys(or).length && Wr.every((Wr => rr[Wr] === or[Wr])) : rr === or
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L984-L1042` → after: `L690-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L690-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L690-L699) · [Before (L984-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L984-L1042)

```diff
-     var Ap = ht(7327),
-       bp = ht(1646);
-     const Up = /[\p{Script_Extensions=Han}\p{Script_Extensions=Hiragana}\p{Script_Extensions=Katakana}\p{Script_Extensions=Hangul}\u{3000}-\u{303F}\u{FF01}-\u{FF60}\u{FFE0}-\u{FFE6}]/u;
-     const Gp = (0, Lt.memo)((function(tt) {
-       var pt;
-       let {
-         rule: ht,
-         value: Lt,
-         status: Rt,
-         pending: At,
-         hiddenNames: bt,
-         Wy: Ut,
-         onAction: Gt
-       } = tt;
-       const {
-         t: et
- ... (43 more removed lines; see GitHub link above)
+     var fx = class {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+         this.coercers = rr, this.stackParser = Wr, this.modifiers = or
+       }
+       buildFromUnknown(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const or = Wr && Wr.mechanism || {
+             handled: !0,
+             type: "generic"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1044-L1050` → after: `L701-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L701-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L701-L805) · [Before (L1044-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1044-L1050)

```diff
-           children: (0, dt.jsx)(Mt.c, {
-             options: Kt,
-             value: String(Lt),
-             disabled: At,
-             revealOnOpen: !0,
-             onChange: tt => {
-               kt(tt.value)
+           mr = this.buildCoercingContext(or, Wr, 0).apply(rr),
+           xr = this.buildParsingContext(Wr),
+           Vr = this.parseStacktrace(mr, xr);
+         return {
+           $exception_list: this.convertToExceptionList(Vr, or),
+           $exception_level: "error"
+         }
+       }
+       modifyFrames(rr) {
+         var Wr = this;
+         return uo((function*() {
+           for (const or of rr) or.stacktrace && or.stacktrace.frames && Ko(or.stacktrace.frames) && (or.stacktrace.frames = yield Wr.applyModifiers(or.stacktrace.frames));
+           return rr
+         }))()
+       }
+       coerceFallback(rr) {
+ ... (89 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1052-L1127` → after: `L807-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L807-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L807-L863) · [Before (L1052-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1052-L1127)

```diff
-           })
-         }), ("number" === ht.kind || "text" === ht.kind) && (0, dt.jsx)(Pt, {
-           value: null === Lt ? "" : String(Lt),
-           placeholder: ft,
-           ariaLabel: Tt,
-           onSave: tt => {
-             const pt = tt.trim(),
-               Lt = Number(pt);
-             return kt("number" === ht.kind && "" !== pt && Number.isFinite(Lt) ? Lt : pt)
-           }
-         }), "action" === ht.kind && (0, dt.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [Kt.length > 3 && (0, dt.jsx)(Mt.c, {
-             options: Kt,
-             value: {
-               value: "",
- ... (60 more removed lines; see GitHub link above)
+           }
+         } catch (rr) {}
+       }
+       buildCoercingContext(rr, Wr) {
+         var or = this;
+         let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+           xr = 0,
+           Vr = 0,
+           Zr = !1;
+         const dr = new Set,
+           Rr = [],
+           gr = {},
+           Xr = function(rr, Wr) {
+             let mr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+             const Xr = nr(Wr, mr),
+               Sr = Xr.apply;
+ ... (41 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1129-L1168` → after: `L865-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L865-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L865-L883) · [Before (L1129-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1129-L1168)

```diff
-           })]
-         }, tt))), (0, dt.jsxs)("div", {
-           className: "LobbyManageRuleInput",
-           children: [(0, dt.jsx)(st.b, {
-             domRef: bt,
-             placeholderText: At("lobbyManage:namePlaceholder"),
-             ariaLabel: At("lobbyManage:namePlaceholder"),
-             maxLength: 32,
-             onValueChange: tt => {
-               Gt(tt)
-             },
-             onEnter: et
-           }), (0, dt.jsx)(It.h, {
-             className: "SmallTextLight",
-             disabled: ht || "" === Ut.trim(),
-             onClick: et,
- ... (24 more removed lines; see GitHub link above)
+           },
+           nr = function(or) {
+             let mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+             return Lx(Lx({}, Wr), {}, {
+               syntheticException: 0 == or ? Wr.syntheticException : void 0,
+               mechanism: 0 == or ? rr : {},
+               apply(rr) {
+                 const Wr = Xr(rr, or, mr + 1);
+                 if (!Wr) throw gr;
+                 return Wr
+               },
+               next: rr => Xr(rr, or + 1)
+             })
+           },
+           Sr = nr(mr);
+         return Lx(Lx({}, Sr), {}, {
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1170-L1177` → after: `L885-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L885-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L885-L889) · [Before (L1170-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1170-L1177)

```diff
-         }));
-         return {
-           group: Lt,
-           title: Rt,
-           items: At
-         }
-       }))
-     }
+         })
+       }
+     };
+     const wx = /^([a-z][a-z0-9.+-]+):/i,
+       Ox = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1180-L1191` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L892-L894) · [Before (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1180-L1191)

```diff
-       return tt.flatMap((tt => {
-         let {
-           items: pt
-         } = tt;
-         return pt.flatMap((tt => {
-           let {
-             rule: pt,
-             children: ht
-           } = tt;
-           return [pt, ...ht]
-         }))
-       }))
+       if (!rr || "<anonymous>" === rr) return !1;
+       const Wr = wx.exec(rr);
+       return !Wr || Ox.includes(Wr[1].toLowerCase())
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1194-L1243` → after: `L897-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L897-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L897-L902) · [Before (L1194-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1194-L1243)

```diff
-     function Op(tt) {
-       let {
-         manage: pt,
-         rowsShown: ht
-       } = tt;
-       const {
-         t: At
-       } = (0, Ot.A)(), bt = (0, ot.i)("hiddenPlayerNames"), {
-         rules: Ut
-       } = pt.state, Gt = kt(), et = tt => {
-         const pt = Gt.get(tt.key);
-         return void 0 === pt ? tt.value : pt
-       }, mt = mp(Ut, et), [Tt] = (0, Lt.useState)((() => Tp(mt).map((tt => tt.key)))), rt = ht === 1 / 0 ? null : new Set(Tt.slice(0, ht)), ft = tt => null === rt || rt.has(tt.key), {
-         hold: it
-       } = Gt, qt = (0, Lt.useCallback)(((tt, ht) => {
-         (0, Rt.reportAnalyticsClick)({
- ... (34 more removed lines; see GitHub link above)
+     function hx(rr, Wr, or, mr, xr) {
+       const Vr = {
+         platform: rr,
+         filename: Wr,
+         function: "<anonymous>" === or ? "?" : or,
+         in_app: kx(Wr)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1245-L1274` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L904) · [Before (L1245-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1245-L1274)

```diff
-       return (0, dt.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: mt.map((tt => {
-           let {
-             group: pt,
-             title: ht,
-             items: Rt
-           } = tt;
-           const bt = Rt.filter((tt => {
-             let {
-               rule: pt
-             } = tt;
-             return ft(pt)
-           }));
-           return 0 === bt.length ? null : (0, dt.jsxs)(Lt.Fragment, {
-             children: [(0, dt.jsx)(Kt.b, {
- ... (14 more removed lines; see GitHub link above)
+       return ao(mr) || (Vr.lineno = mr), ao(xr) || (Vr.colno = xr), Vr
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1276-L1291` → after: `L906-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L906-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L906-L927) · [Before (L1276-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1276-L1291)

```diff
-     const rp = {
-         players: {
-           icon: "user-group",
-           title: "lobbyManage:players"
-         },
-         joining: {
-           icon: "door-open",
-           title: "lobbyManage:joining"
-         },
-         rules: {
-           icon: "list",
-           title: "lobbyManage:rules"
-         },
-         leaderboard: {
-           icon: "trophy",
-           title: "lobbyManage:leaderboard"
+     const cx = (rr, Wr) => {
+         const or = -1 !== rr.indexOf("safari-extension"),
+           mr = -1 !== rr.indexOf("safari-web-extension");
+         return or || mr ? [-1 !== rr.indexOf("@") ? rr.split("@")[0] : "?", or ? `safari-extension:${Wr}` : `safari-web-extension:${Wr}`] : [rr, Wr]
+       },
+       bx = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
+       Gx = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
+       tx = /\((\S*)(?::(\d+))(?::(\d+))\)/,
+       ex = (rr, Wr) => {
+         const or = bx.exec(rr);
+         if (or) {
+           const [, rr, mr, xr] = or;
+           return hx(Wr, rr, "?", +mr, +xr)
+         }
+         const mr = Gx.exec(rr);
+         if (mr) {
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1294-L1320` → after: `L930-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L930-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L930-L944) · [Before (L1294-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1294-L1320)

```diff
-       fp = 5,
-       Kp = (0, Lt.memo)((function(tt) {
-         let {
-           page: pt,
-           manage: ht,
-           leaderboard: Rt,
-           focusRequest: At,
-           onFocused: bt,
-           ruleRowsShown: Ut
-         } = tt;
-         return "leaderboard" === pt ? (0, dt.jsx)(Lt.Suspense, {
-           fallback: (0, dt.jsx)("div", {
-             className: "LobbyManageLoading",
-             children: (0, dt.jsx)(ft.b, {})
-           }),
-           children: Rt
- ... (11 more removed lines; see GitHub link above)
+       Ix = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
+       vx = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
+       Mx = (rr, Wr) => {
+         const or = Ix.exec(rr);
+         if (or) {
+           if (or[3] && or[3].indexOf(" > eval") > -1) {
+             const rr = vx.exec(or[3]);
+             rr && (or[1] = or[1] || "eval", or[3] = rr[1], or[4] = rr[2], or[5] = "")
+           }
+           let rr = or[3],
+             mr = or[1] || "?";
+           return [mr, rr] = cx(mr, rr), hx(Wr, rr, mr, or[4] ? +or[4] : void 0, or[5] ? +or[5] : void 0)
+         }
+       },
+       Jx = /\(error: (.*)\)/;
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1322-L1336` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L946-L947) · [Before (L1322-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1322-L1336)

```diff
-     function ip(tt) {
-       let {
-         page: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, Ot.A)(), Lt = rp[pt];
-       return (0, dt.jsxs)(dt.Fragment, {
-         children: [(0, dt.jsx)(rt.e, {
-           name: Lt.icon
-         }), " ", (0, dt.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: ht(Lt.title)
-         })]
-       })
+     function qx(rr, Wr) {
+       return rr.filename === Wr.filename && rr.function === Wr.function && rr.module === Wr.module && rr.lineno === Wr.lineno && rr.colno === Wr.colno
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1340-L1357` → after: `L951-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L951-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L951-L963) · [Before (L1340-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1340-L1357)

```diff
-       var pt;
-       const {
-         t: ht
-       } = (0, Ot.A)(), {
-         pages: At,
-         landing: bt
-       } = tt, Gt = (0, Lt.useRef)(null), et = (0, Lt.useRef)(null), kt = (0, Lt.useRef)(null), mt = (0, Lt.useRef)(new Map), [rt, ft] = (0, Lt.useState)(null), ot = (0, Lt.useRef)(rt), It = (0, Lt.useRef)(0), [Qt, Yt] = (0, Lt.useState)(At[0]), Bt = null !== rt && void 0 !== rt ? … [truncated]
-         const pt = Tp(mp(tt.manage.state.rules, (tt => tt.value)));
-         return Math.max(1, Math.ceil(pt.length / fp))
-       })), jt = Mt.flatMap((tt => "rules" === tt ? Array(Ct).fill(tt) : [tt])), lt = function(tt, pt) {
-         const [ht, Rt] = (0, Lt.useState)(tt), At = ht >= pt;
-         return At && ht !== 1 / 0 && Rt(1 / 0), (0, Lt.useLayoutEffect)((() => {
-           if (At) return;
-           let tt = !0;
-           return (0, qt.g)().then((() => {
-             tt && Rt((tt => tt + 1))
- ... (2 more removed lines; see GitHub link above)
+       for (let Wr = 1; 10 >= Wr; Wr++) {
+         const or = rr.length - 2 * Wr;
+         if (0 > or) break;
+         let mr = !0;
+         for (let xr = 0; Wr > xr; xr++)
+           if (!qx(rr[or + xr], rr[or + Wr + xr])) {
+             mr = !1;
+             break
+           } if (mr) {
+           for (let mr = 0; Wr > mr; mr++) rr[or + mr] = rr[or + Wr + mr];
+           return rr.length = or + Wr, {
+             start: or,
+             length: Wr
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/295.js` (Changed code · before: `L1359-L1498` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dadR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-470558c2bb94b6eaf36c970f48485879a438a6bda4e42f718666dfaf6cbe2dad) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/295.js#L965) · [Before (L1359-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/295.js#L1359-L1498)

```diff
-         }), [ht, At]), At ? 1 / 0 : ht
-       }(1, jt.length), Xt = jt.slice(0, lt), st = new Set(Xt), Wt = lt < jt.length, ut = Wt ? Xt.filter((tt => "rules" === tt)).length * fp : 1 / 0, Pt = (0, Lt.useRef)(tt.focusRequest);
-       Pt.current = tt.focusRequest;
-       const gt = tt => {
-           ot.current = tt, ft(tt)
-         },
-         Ft = () => {
-           var tt, pt;
-           Gt.current.style.scrollPaddingTop = `${null!==(tt=null===(pt=kt.current)||void 0===pt?void 0:pt.offsetHeight)&&void 0!==tt?tt:0}px`
-         },
-         nt = tt => {
-           const pt = Gt.current,
-             ht = mt.current.get(tt);
-           if (void 0 === ht) return;
-           const Lt = document.activeElement,
-             Rt = Pt.current,
- ... (124 more removed lines; see GitHub link above)
+         }
```
