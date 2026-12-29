# Changed — Bundle Modifications Report (Part 026 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `26 / 93` (**291** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/349.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/349.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab)

#### 16. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L695-L703` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L135) · [Before (L695-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L695-L703)

```diff
-       ZZ.classList.remove(sf), ZZ.style.flexBasis = ""
-     }
- 
-     function yf(ZZ, fZ, QZ) {
-       const aZ = function(ZZ, fZ, QZ) {
-         const aZ = ZZ.scrollHeight - fZ.offsetHeight - QZ;
-         return ZZ.scrollTop + ZZ.clientHeight - aZ
-       }(ZZ, fZ, QZ);
-       return aZ <= 0 ? null : Math.max(0, Math.ceil(aZ - QZ))
+       Pk = kk, ck(), (0, ik.ub)(Qk.style, kk, ""), xk()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L707` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L139) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L707)

```diff
-       null !== fZ ? (ZZ.classList.add(sf), ZZ.style.flexBasis = `${fZ}px`) : pf(ZZ)
+       kk.style.imageRendering = (0, wk.Q)(ek.pixelated)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L789-L791` → after: `L143-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L143-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L143-L149) · [Before (L789-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L789-L791)

```diff
-       return {
-         state: ZZ,
-         effect: fZ
+       const Ck = (0, Tk.l)("appManagerUpdated|clientEscMenuOptions", (() => {
+           Rk(kk, uk()), ek()
+         })),
+         Xk = (0, Gk.E)(ek),
+         Sk = (0, Vk.p)(ek);
+       return ck(), Jk.add(ek), () => {
+         Ck(), Xk(), Sk(), Jk.delete(ek)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L794-L804` → after: `L152-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L152-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L152-L189) · [Before (L794-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L794-L804)

```diff
- 
-     function Af(ZZ) {
-       return bf(nf, "dragging" === ZZ.phase ? {
-         type: "cancel"
-       } : "pending" === ZZ.phase ? {
-         type: "release"
-       } : Jf)
-     }
- 
-     function Wf(ZZ, fZ, QZ) {
-       return Math.hypot(fZ - ZZ.startX, QZ - ZZ.startY) > vf
+   },
+   44948: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       B: () => Ok,
+       b: () => Ak,
+       d: () => Uk,
+       e: () => tk,
+       f: () => Rk,
+       g: () => Bk,
+       k: () => nk,
+       n: () => hk,
+       r: () => Nk,
+       t: () => gk,
+       u: () => ke,
+       y: () => ee
+     });
+ ... (22 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L806-L808` → after: `L191-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L191-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L191-L194) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L806-L808)

```diff
- 
-     function Sf(ZZ) {
-       return String(ZZ)
+     async function Rk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xk.E,
+         Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return fk(await lk(kk, ek), "string" === typeof kk ? kk : null, Ck)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L810-L816` → after: `L196-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L196-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L196-L204) · [Before (L810-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L810-L816)

```diff
-     var Lf = QZ(13541);
-     const ef = 600,
-       Mf = 150;
- 
-     function Xf(ZZ, fZ) {
-       var QZ, aZ, sZ;
-       return "off" === (sZ = null === (QZ = document.elementFromPoint(ZZ, fZ)) || void 0 === QZ || null === (aZ = QZ.closest(`[${of}]`)) || void 0 === aZ ? void 0 : aZ.getAttribute(of)) || "row" === sZ ? sZ : null !== sZ && void 0 !== sZ && /^\d+$/.test(sZ) ? Number(sZ) : null
+     async function lk(kk, ek) {
+       if ("string" !== typeof kk) return kk;
+       try {
+         return await ek(kk)
+       } catch (Ck) {
+         throw new Uk("fetch", kk, {
+           cause: Ck
+         })
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L820-L828` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L209) · [Before (L820-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L820-L828)

```diff
-       const fZ = new AbortController;
-       window.addEventListener("click", (QZ => {
-         QZ.target instanceof Node && ZZ.contains(QZ.target) && (QZ.preventDefault(), QZ.stopPropagation()), fZ.abort()
-       }), {
-         capture: !0,
-         signal: fZ.signal
-       }), setTimeout((() => {
-         fZ.abort()
-       }), ef)
+       pk = kk
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L830-L852` → after: `L211-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L211-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L211-L222) · [Before (L830-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L830-L852)

```diff
- 
-     function Ef(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       let yZ, rZ = nf,
-         NZ = 0,
-         gZ = 0,
-         IZ = null,
-         CZ = {
-           x: ZZ.clientX,
-           y: ZZ.clientY
-         },
-         KZ = !1,
-         vZ = !1;
-       const uZ = new AbortController,
-         qZ = ZZ.target instanceof Node && ZZ.target !== fZ ? ZZ.target : null;
-       null === qZ || void 0 === qZ || qZ.addEventListener("touchmove", sZ, {
-         passive: !1,
- ... (7 more removed lines; see GitHub link above)
+     async function fk(kk, ek, Ck) {
+       const Xk = pk,
+         Sk = null === Xk ? 0 : performance.now();
+       let Tk, wk = 0;
+       try {
+         const ek = new Blob([kk.slice()], {
+             type: "image/png"
+           }),
+           Sk = createImageBitmap(ek, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: Ck
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L854-L1035` → after: `L224-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L224-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L224-L227) · [Before (L854-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L854-L1035)

```diff
-           var fZ, QZ, aZ;
-           IZ.moveTo(ZZ.x, ZZ.y);
-           const sZ = Xf(ZZ.x, ZZ.y);
-           return vZ = "number" === typeof sZ || "row" === sZ, "row" === sZ ? null : sZ
-         },
-         hZ = (ZZ, fZ) => {
-           CZ = {
-             x: ZZ,
-             y: fZ
-           }, GZ().over(QZ, zZ())
-         },
-         oZ = ZZ => {
-           const fZ = ZZ - gZ;
-           if (gZ = ZZ, NZ = requestAnimationFrame(oZ), null === aZ || !KZ || vZ) return;
-           const QZ = aZ.getBoundingClientRect(),
-             sZ = aZ.scrollTop;
- ... (166 more removed lines; see GitHub link above)
+         wk = null === Xk ? 0 : performance.now(), Tk = await Sk
+       } catch (ik) {
+         throw new Uk("decode", null !== ek && void 0 !== ek ? ek : `${kk.byteLength} bytes`, {
+           cause: ik
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1037-L1050` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L229-L230) · [Before (L1037-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1037-L1050)

```diff
-       }), {
-         signal: bZ
-       }), window.addEventListener("contextmenu", (ZZ => {
-         ZZ.preventDefault()
-       }), {
-         capture: !0,
-         signal: bZ
-       }), window.addEventListener("visibilitychange", (() => {
-         document.hidden && cZ({
-           type: "cancel"
-         })
-       }), {
-         signal: bZ
-       }), window.addEventListener("blur", (() => {
+       }
+       if (null !== Xk) try {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1052` → after: `L232-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L232-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L232-L238) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1052)

```diff
-           type: "cancel"
+           url: ek,
+           bytes: kk.byteLength,
+           width: Tk.width,
+           height: Tk.height,
+           startMs: Sk,
+           returnedMs: wk,
+           resolvedMs: performance.now()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1054-L1063` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L240-L241) · [Before (L1054-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1054-L1063)

```diff
-       }), {
-         signal: bZ
-       }), cZ({
-         type: "press",
-         pointerId: ZZ.pointerId,
-         x: ZZ.clientX,
-         y: ZZ.clientY
-       }), {
-         dispatch: cZ,
-         dragging: () => "dragging" === rZ.phase
+       } catch (Gk) {
+         console.warn("an image decode listener threw", Gk)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1066-L1223` → after: `L245-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L245-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L245-L261) · [Before (L1066-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1066-L1223)

```diff
- 
-     function tf(ZZ, fZ, QZ) {
-       const [sZ, GZ] = (0, aZ.useState)(null), [pZ, yZ] = (0, aZ.useState)(null), [rZ, NZ] = (0, aZ.useState)((() => window.matchMedia("(pointer: fine)").matches)), gZ = (0, aZ.useRef)(void 0), IZ = (0, aZ.useCallback)((() => {
-         clearTimeout(gZ.current), GZ(null), yZ(null)
-       }), []), CZ = function(ZZ, fZ) {
-         const QZ = (0, aZ.useRef)(fZ);
-         QZ.current = fZ;
-         const sZ = (0, aZ.useRef)(null),
-           GZ = (0, aZ.useCallback)((() => {
-             var ZZ;
-             null === (ZZ = sZ.current) || void 0 === ZZ || ZZ.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, aZ.useEffect)((() => GZ), [GZ]);
-         const pZ = (0, aZ.useRef)({
- ... (142 more removed lines; see GitHub link above)
+     async function Zk(kk, ek, Ck) {
+       const Xk = URL.createObjectURL(new Blob([kk.slice()], {
+         type: "image/png"
+       }));
+       try {
+         const kk = new Image;
+         return kk.src = Xk, await kk.decode(), await createImageBitmap(kk, {
+           premultiplyAlpha: "none",
+           colorSpaceConversion: "none",
+           imageOrientation: Ck
+         })
+       } catch (Sk) {
+         throw new Uk("decode", null !== ek && void 0 !== ek ? ek : `${kk.byteLength} bytes`, {
+           cause: Sk
+         })
+       } finally {
+ ... (1 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1226-L1509` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L264-L267) · [Before (L1226-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1226-L1509)

```diff
-     const Hf = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
-       Pf = .6,
-       Uf = 120,
-       kf = "creatorGames";
- 
-     function Vf(ZZ, fZ) {
-       return fZ.offsetHeight + (parseFloat(getComputedStyle(ZZ).rowGap) || 0)
-     }
- 
-     function Df(ZZ) {
-       let {
-         snapshot: fZ,
-         context: QZ,
-         openOnKey: GZ = null,
-         tabsInMenuBar: vZ
-       } = ZZ;
- ... (268 more removed lines; see GitHub link above)
+     let ak = null;
+     const qk = new Map;
+     let bk = 1;
+     const rk = new Map;
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1512-L1522` → after: `L270-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L270-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L270-L276) · [Before (L1512-L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1512-L1522)

```diff
-       const [fZ, QZ] = (0, aZ.useState)(null), [sZ, GZ] = (0, aZ.useState)(null);
-       return {
-         claiming: fZ === ZZ,
-         failed: sZ === ZZ,
-         send: fZ => {
-           QZ(ZZ), GZ(null), fZ().catch((fZ => {
-             console.warn("Couldn't claim achievements", fZ), GZ(ZZ)
-           })).finally((() => {
-             QZ((fZ => fZ === ZZ ? null : fZ))
-           }))
-         }
+       if ("undefined" === typeof window) return null;
+       const ek = new URLSearchParams(window.location.search).get(kk);
+       if (null !== ek) return ek;
+       try {
+         return window.localStorage.getItem(kk)
+       } catch {
+         return null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1608-L1653` → after: `L281-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L281-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L281-L298) · [Before (L1608-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1608-L1653)

```diff
-       const {
-         t: ZZ
-       } = (0, pZ.J)();
-       return (0, CZ.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ZZ("achievements:unverifiedHint"),
-         children: ZZ("achievements:unverified")
-       })
-     }
- 
-     function vZ(ZZ) {
-       let {
-         snapshot: fZ
-       } = ZZ;
-       const {
-         t: QZ,
- ... (30 more removed lines; see GitHub link above)
+       var kk;
+       if (void 0 === (null === (kk = ak) || void 0 === kk ? void 0 : kk.aek) || (0, Yk.k)()) return !1;
+       const ek = Mk("labImageLevels");
+       return "on" === ek || "off" === ek ? "on" === ek : (0, uk.d)()
+     }
+     let Lk = !1;
+     async function zk(kk, ek, Ck) {
+       if (!jk()) return null;
+       const Xk = Lk ? null : new Gk.d,
+         Vk = await (0, Tk.n)(kk, "flipY" === ek, Ck.bleed, Xk).catch((kk => (console.warn("[shellImages] an image's levels couldn't be asked for; it loads as a bitmap", kk), "not_sent")));
+       return "string" === typeof Vk ? (function(kk, ek) {
+         Lk || null === ek || (Lk = !0, console.warn(`[shellImages] an image loads without its mip levels, which the GPU draws: ${kk} (said once a page)`), (0, Sk.logClientLineFromEveryPage)("image_levels_missing", {
+           ...(0, wk.d)(),
+           why: kk,
+           site: ik.siteUsed,
+           ...ek.report((0, Tk.i)())
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1674-L1712` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L302) · [Before (L1674-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1674-L1712)

```diff
-       let {
-         view: fZ
-       } = ZZ;
-       const {
-         t: QZ,
-         selectedLanguage: aZ
-       } = (0, pZ.J)(), sZ = null === fZ.unlockedAt;
-       return (0, CZ.jsxs)(yZ.d, {
-         level: 2,
-         surface: sZ ? "panel" : "card",
-         className: GZ()("AchievementRow", {
-           Locked: sZ
-         }),
-         children: [(0, CZ.jsx)(rZ.d, {
-           className: "AchievementRowIcon",
-           scope: fZ.scope,
- ... (23 more removed lines; see GitHub link above)
+       return jk() ? Dk(kk()) : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1729-L1731` → after: `L308-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L308-L310) · [Before (L1729-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1729-L1731)

```diff
-         level: fZ,
-         totalXp: QZ,
-         wide: aZ = !1
+         width: Ck,
+         height: Xk,
+         texels: Sk
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1733-L1806` → after: `L312-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L312-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L312-L317) · [Before (L1733-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1733-L1806)

```diff
-       const {
-         t: gZ,
-         selectedLanguage: IZ
-       } = (0, pZ.J)();
-       if (!GZ.c) return null;
-       const CZ = IZ.code,
-         KZ = (0, rZ.R)(gZ, CZ, fZ);
-       let vZ;
-       return aZ ? vZ = KZ : void 0 !== QZ && (vZ = gZ("achievements:xp", {
-         xp: QZ.toLocaleString(CZ)
-       })), (0, NZ.jsxs)("div", {
-         className: sZ()("AchievementLevelChip", {
-           Wide: aZ
-         }),
-         title: KZ,
-         children: [(0, NZ.jsxs)("span", {
- ... (58 more removed lines; see GitHub link above)
+       if (void 0 === (null === (ek = ak) || void 0 === ek ? void 0 : ek.aek)) return null;
+       const Tk = bk++;
+       return ak.aek(Tk, Ck, Xk, Sk), {
+         id: Tk,
+         width: Ck,
+         height: Xk
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1810-L1821` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L320-L322) · [Before (L1810-L1821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1810-L1821)

```diff
-   },
-   45049: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => IZ,
-       f: () => gZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1957),
-       GZ = QZ(1428),
-       pZ = QZ(42612);
-     let yZ = 0;
-     const rZ = new Set;
+     const Ek = new Map,
+       sk = new Map;
+     let Ik = null;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1824-L1825` → after: `L325-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L325-L330) · [Before (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1824-L1825)

```diff
-       yZ = ZZ;
-       for (const fZ of rZ) fZ()
+       var ek;
+       if (ak = kk, null !== kk) {
+         null === (ek = kk.YF) || void 0 === ek || ek.call(kk, vk), jk() && (0, Tk.q)();
+         for (const [ek, Ck] of qk) Wk(kk, ek, Ck);
+         qk.clear()
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1828-L1851` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L333-L334) · [Before (L1828-L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1828-L1851)

```diff
-     function gZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(yZ > 0);
-       return (0, aZ.useEffect)((() => {
-         const ZZ = () => {
-           fZ(yZ > 0)
-         };
-         return ZZ(), rZ.add(ZZ), () => {
-           rZ.delete(ZZ)
-         }
-       }), []), ZZ
-     }
-     async function IZ(ZZ) {
-       NZ(yZ + 1);
-       try {
-         const fZ = {
-             achKeys: [...ZZ]
- ... (8 more removed lines; see GitHub link above)
+     function Wk(kk, ek, Ck) {
+       rk.has(ek) && void 0 !== kk.u4 ? kk.u4(ek, Ck) : kk.G9(ek, Ck)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1862-L1867` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L338) · [Before (L1862-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1862-L1867)

```diff
-       let QZ = 0;
-       for (const GZ in ZZ.unlocks) {
-         var sZ;
-         (null === (sZ = (0, aZ.i)(GZ)) || void 0 === sZ ? void 0 : sZ.scope) === fZ && QZ++
-       }
-       return QZ
+       ak ? Wk(ak, kk, ek) : qk.set(kk, ek)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1871-L1912` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L342-L343) · [Before (L1871-L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1871-L1912)

```diff
-       const {
-         creatorSet: fZ
-       } = ZZ, QZ = [];
-       if (fZ) {
-         const {
-           scope: GZ,
-           name: pZ
-         } = fZ.game, yZ = fZ.achievements.map((fZ => {
-           const QZ = (0, aZ.e)(GZ, fZ.id),
-             sZ = Object.hasOwn(ZZ.unlocks, QZ) ? ZZ.unlocks[QZ] : null,
-             pZ = Object.hasOwn(ZZ.counters, QZ) ? ZZ.counters[QZ] : 0;
-           return {
-             key: QZ,
-             scope: GZ,
-             id: fZ.id,
-             title: fZ.title,
- ... (26 more removed lines; see GitHub link above)
+       const ek = rk.get(kk);
+       void 0 !== ek && (ek.wanted = !0, mk(kk, ek))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1916-L1922` → after: `L347-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L347-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L347-L385) · [Before (L1916-L1922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1916-L1922)

```diff
-       const QZ = (0, aZ.i)(fZ);
-       if (!QZ || !(0, aZ.f)(QZ.scope)) return null;
-       const [sZ] = GZ(ZZ), pZ = null !== sZ && void 0 !== sZ && sZ.current && sZ.scope === QZ.scope ? sZ.achievements.find((ZZ => ZZ.key === fZ)) : void 0;
-       return pZ ? {
-         ...pZ,
-         gameName: sZ.name
-       } : null
+       if (ek.trying || !ek.wanted || rk.get(kk) !== ek) return;
+       const Ck = function(kk) {
+         const ek = null === kk.rederive && "function" === typeof Image && "undefined" !== typeof URL && "function" === typeof URL.createObjectURL,
+           Ck = ek && kk.failures >= yk && kk.failures % 2 === 0 ? "image" : "blob";
+         if (kk.unsettled[Ck] < ck) return Ck;
+         const Xk = "image" === Ck ? "blob" : "image";
+         return ("blob" === Xk || ek) && kk.unsettled[Xk] < ck ? Xk : null
+       }(ek);
+       null !== Ck ? (ek.trying = !0, (0, dk.m)((Xk => {
+         rk.get(kk) === ek && ek.wanted ? function(kk, ek, Ck, Xk) {
+           ek.unsettled[Ck]++;
+           let Sk = !1;
+           const Tk = setTimeout((() => {
+               ik(new Error(`unsettled after ${xk} ms`))
+             }), xk),
+             wk = () => !Sk && (Sk = !0, clearTimeout(Tk), ek.trying = !1, Xk(), !0),
+ ... (23 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1937-L1964` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L389-L390) · [Before (L1937-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1937-L1964)

```diff
-       const {
-         userContext: ZZ,
-         isUserContextUpdating: fZ
-       } = (0, GZ.d)(), [QZ, rZ] = (0, aZ.useState)(null);
-       return (0, aZ.useEffect)((() => {
-         if (fZ) return;
-         let QZ = !0;
-         return rZ(null),
-           function(ZZ, fZ) {
-             var QZ;
-             if ((null === (QZ = yZ) || void 0 === QZ ? void 0 : QZ.userContext) === ZZ && fZ - yZ.requestedAtMs < pZ) return yZ.response;
-             const aZ = sZ.c.makeSocialApiRequest("/social/get-friends-achievements", ZZ, {}),
-               GZ = {
-                 userContext: ZZ,
-                 response: aZ,
-                 requestedAtMs: fZ
- ... (12 more removed lines; see GitHub link above)
+       var kk;
+       return "function" === typeof(null === (kk = ak) || void 0 === kk ? void 0 : kk.qek)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1968-L1973` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L393-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L393-L397) · [Before (L1968-L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1968-L1973)

```diff
-     function gZ(ZZ, fZ) {
-       if (NZ) return NZ(fZ);
-       const QZ = {
-         achKey: fZ
-       };
-       return sZ.c.makeSocialApiRequest("/social/get-achievement-friends", ZZ, QZ).then((ZZ => ZZ.achFriends))
+     function gk(kk, ek, Ck) {
+       const Xk = ak;
+       if (void 0 === (null === Xk || void 0 === Xk ? void 0 : Xk.qek)) return null;
+       const Sk = bk++;
+       return Xk.qek(Sk, ek, Ck, kk), Sk
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L1997-L2010` → after: `L400-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L400-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L400-L437) · [Before (L1997-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L1997-L2010)

```diff
-     function CZ(ZZ, fZ) {
-       const [QZ, pZ] = (0, aZ.useState)(null), yZ = (0, aZ.useRef)(ZZ);
-       (0, aZ.useEffect)((() => {
-         yZ.current = ZZ
-       }), [ZZ]);
-       const gZ = (0, NZ.c)(),
-         IZ = (0, aZ.useMemo)((() => {
-           var fZ;
-           if (null === ZZ || void 0 === ZZ || !ZZ.achView || !ZZ.achAll) return null;
-           const aZ = (null === QZ || void 0 === QZ ? void 0 : QZ.over) === ZZ ? QZ : null,
-             pZ = null === (fZ = ZZ.achOwnClaimable) || void 0 === fZ ? void 0 : fZ.filter((ZZ => !(null !== aZ && void 0 !== aZ && aZ.claimed.includes(ZZ))));
-           let yZ;
-           if (pZ && ZZ.achOwnAll) yZ = function(ZZ, fZ, QZ, aZ) {
-             var pZ;
+     function Nk(kk, ek, Ck, Xk) {
+       const Sk = bk++;
+       if ((0, Yk.k)()) {
+         const Tk = kk.width * kk.height * 4;
+         rk.set(Sk, {
+           bytes: ek,
+           rederive: Ck,
+           decodedBytes: Tk,
+           url: Xk,
+           orientation: "none",
+           wanted: !1,
+           trying: !1,
+           unsettled: {
+             blob: 0,
+             image: 0
+           },
+ ... (22 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2012` → after: `L439-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L439-L441) · [Before (L2012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L2012)

```diff
-               ...fZ.achClaims
+               key: Sk,
+               holders: new Set([Xk]),
+               loaded: Fk(kk, ek, Ck, !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2014-L2071` → after: `L443-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L443-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L443-L447) · [Before (L2014-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L2014-L2071)

```diff
-             for (const sZ of Object.keys(fZ.achUnlocks)) Object.hasOwn(yZ, sZ) || QZ.includes(sZ) || (yZ[sZ] = 0);
-             return (0, GZ.d)({
-               hasRecord: (null !== (pZ = ZZ.achView.achXp) && void 0 !== pZ ? pZ : 0) > 0 || Object.keys(fZ.achUnlocks).length > 0,
-               releasedScopes: ZZ.achReleasedScopes,
-               scopes: [],
-               rewardScopes: [],
-               unlocks: fZ.achUnlocks,
-               claims: yZ,
-               counters: fZ.achCounters,
-               showcase: ZZ.achView.achShowcase,
-               creatorGames: [],
-               creatorSet: null,
-               companions: {}
-             }, sZ.e, aZ)
-           }(ZZ, ZZ.achOwnAll, pZ, gZ);
-           else {
- ... (42 more removed lines; see GitHub link above)
+             return Ek.set(Sk, Tk), Tk.loaded.then((kk => {
+               sk.set(kk.id, Tk)
+             }), (() => {
+               Ek.get(Sk) === Tk && Ek.delete(Sk)
+             })), Tk.loaded
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2073-L2089` → after: `L449-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L449-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L449-L490) · [Before (L2073-L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L2073-L2089)

```diff
-         };
-       return {
-         snapshot: IZ,
-         saveShowcase: async ZZ => {
-           const QZ = await fZ.saveShowcase(ZZ);
-           CZ((ZZ => ({
-             ...ZZ,
-             showcase: QZ
-           })))
-         },
-         claims: {
-           claim: KZ,
-           claimAll: () => {
-             var ZZ;
-             return KZ(null !== (ZZ = null === IZ || void 0 === IZ ? void 0 : IZ.claimable) && void 0 !== ZZ ? ZZ : [])
-           }
- ... (1 more removed lines; see GitHub link above)
+           if (Tk.holders.has(Xk)) return null;
+           return Tk.holders.add(Xk), Tk.loaded.catch((() => Fk(kk, ek, Ck, !0)))
+         }(ek, Ck, Sk, kk);
+         if (null !== Xk) return Xk
+       }
+       return Fk(ek, Ck, Sk, Tk, wk)
+     }
+     async function Fk(kk, ek, Ck, Xk) {
+       let Sk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const Tk = "string" === typeof kk ? kk : null,
+         wk = await lk(kk, ek),
+         ik = null === Sk ? null : await zk(wk, Ck, Sk);
+       if (null !== ik) return ik;
+       const Gk = await fk(wk, Tk, Ck),
+         {
+           width: uk,
+ ... (26 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2101-L2105` → after: `L494-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L494-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L494-L496) · [Before (L2101-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L2101-L2105)

```diff
-     function pZ() {
-       const [ZZ, fZ] = (0, aZ.useState)(GZ.x);
-       return (0, aZ.useEffect)((() => (0, sZ.d)((() => {
-         fZ((0, GZ.x)())
-       }))), []), ZZ
+     function ke(kk, ek) {
+       const Ck = sk.get(ek);
+       void 0 !== Ck && (!Ck.holders.delete(kk) || Ck.holders.size > 0) || Ce(ek)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/349.js` (Changed code · before: `L2115-L2202` → after: `L500-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0abR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7666b3576282823a51974559024107ff1e23f03f47cc5b81d0c1d7e4e08bc0ab) · [After (L500-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/349.js#L500-L514) · [Before (L2115-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/349.js#L2115-L2202)

```diff
-       let {
-         pages: fZ,
-         bodyRef: QZ,
-         innerRef: sZ,
-         tabsRef: GZ,
-         mountedCount: pZ,
-         lastMounted: yZ,
-         placeFocused: rZ
-       } = ZZ;
-       const NZ = (0, aZ.useRef)(new Map),
-         [gZ, IZ] = (0, aZ.useState)(null),
-         CZ = (0, aZ.useRef)(gZ),
-         KZ = (0, aZ.useRef)(0),
-         [vZ, uZ] = (0, aZ.useState)(fZ[0]),
-         qZ = null !== gZ && void 0 !== gZ ? gZ : fZ.includes(vZ) ? vZ : fZ[0],
-         zZ = (0, aZ.useRef)(rZ);
- ... (72 more removed lines; see GitHub link above)
+       const ek = sk.get(kk);
+       void 0 !== ek && ek.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${kk} is shared: releaseHeldImage releases it once its last holder does`) : Ce(kk)
+     }
+ 
+     function Ce(kk) {
+       var ek;
+       const Ck = sk.get(kk);
+       void 0 !== Ck && (sk.delete(kk), Ek.get(Ck.key) === Ck && Ek.delete(Ck.key)),
+         function(kk) {
+           const ek = rk.get(kk);
+           void 0 !== ek && (rk.delete(kk), (0, dk.j)(ek.bytes.byteLength, ek.decodedBytes, -1))
+         }(kk);
+       const Xk = qk.get(kk);
+       if (Xk) return Xk.close(), void qk.delete(kk);
+       null === (ek = ak) || void 0 === ek || ek.q4(kk)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/350.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/350.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L4-L183` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/350.js#L4) · [Before (L4-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/350.js#L4-L183)

```diff
-   45105: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       AchievementsMenuBody: () => SZ,
-       AchievementsTabLabel: () => nZ,
-       AchievementsTabShown: () => AZ,
-       default: () => cZ
-     });
-     QZ(42554);
-     var aZ = QZ(74),
-       sZ = QZ(481),
-       GZ = QZ(1364),
-       pZ = QZ(1509),
-       yZ = QZ(1937),
-       rZ = QZ(44959),
-       NZ = QZ(44955),
-       gZ = QZ(45062),
- ... (164 more removed lines; see GitHub link above)
+   45063: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L186` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/350.js#L7) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/350.js#L186)

```diff
-       i: () => pZ,
+       g: () => Gk,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/350.js` (Changed code · before: `L189-L204` → after: `L10-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-ffa2fd584786f8d7a0e58c1fb3d37a9605c7fa7bfa492a3e93247ce76db11f66) · [After (L10-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/350.js#L10-L274) · [Before (L189-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/350.js#L189-L204)

```diff
-     const aZ = 5e3;
-     let sZ = null;
- 
-     function GZ(ZZ) {
-       sZ = {
-         key: ZZ,
-         atMs: performance.now()
-       }
-     }
- 
-     function pZ() {
-       return sZ && performance.now() - sZ.atMs < aZ ? sZ.key : null
-     }
- 
-     function yZ() {
-       sZ = null
+     var Xk = Ck(2764),
+       Sk = Ck(1631),
+       Tk = Ck(44657),
+       wk = Ck(44664),
+       ik = Ck(44683);
+     const Gk = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(kk) {
+         const ek = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const Xk of kk.UT) {
+ ... (249 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/351.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/351.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/351.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/351.js#L4)

```diff
-   45122: (ZZ, fZ, QZ) => {
+   45105: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/351.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/351.js#L6)

```diff
-       BloxdInformation: () => vZ
+       iconPackKib: () => uk,
+       loadIconPack: () => Gk,
+       packedBlockTexture: () => Yk,
+       packedItemSprite: () => dk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L8-L17` → after: `L11-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/351.js#L11-L15) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/351.js#L8-L17)

```diff
-     var aZ = QZ(7695),
-       sZ = QZ(1509),
-       GZ = QZ(74),
-       pZ = QZ(116),
-       yZ = QZ(1909),
-       rZ = QZ(826),
-       NZ = QZ(1829),
-       gZ = QZ(1395);
-     const IZ = (0, GZ.lazy)((() => Promise.all([QZ.e(191), QZ.e(708)]).then((() => QZ(10754))))),
-       CZ = (0, GZ.lazy)((() => QZ.e(194).then((() => QZ(10769)))));
+     let Xk = null,
+       Sk = null,
+       Tk = null;
+     const wk = new Map,
+       ik = new Set;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L20-L81` → after: `L18-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L18-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/351.js#L18-L63) · [Before (L20-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/351.js#L20-L81)

```diff
-       return (0, gZ.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, gZ.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, gZ.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, gZ.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, gZ.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, gZ.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
-           }), " ", "to report the exploit."]
- ... (46 more removed lines; see GitHub link above)
+       const kk = "static/media/iconpack.edc28d1e9c454a49.bin";
+       return Tk ??= (async () => {
+         const ek = await fetch(`${Ck.p}${kk}`, {
+           priority: "low"
+         });
+         if (!ek.ok) throw new Error(`HTTP ${ek.status}`);
+         const Tk = await ek.blob(),
+           wk = new DataView(await Tk.slice(0, 4).arrayBuffer()).getUint32(0, !0),
+           ik = JSON.parse(await Tk.slice(4, 4 + wk).text());
+         let Gk = 4 + wk;
+         const Vk = kk => {
+             const ek = new Map;
+             for (const [Ck, Xk] of kk) ek.set(Ck, {
+               start: Gk,
+               end: Gk + Xk
+             }), Gk += Xk;
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/351.js` (Changed code · before: `L85-L152` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18deeR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0c41b67d37e68ca51674e098c5e4844ba145441862d0acad7821a22c8cb18dee) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/351.js#L67) · [Before (L85-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/351.js#L85-L152)

```diff
-       const {
-         t: ZZ
-       } = (0, sZ.J)(), [fZ, QZ] = (0, GZ.useState)("partnersAndCredits"), vZ = {
-         partnersAndCredits: {
-           title: pZ.featureFlags.usePartnerLinks ? ZZ("homePage:partnersAndCredits") : ZZ("homePage:credits"),
-           content: (0, gZ.jsxs)(gZ.Fragment, {
-             children: [(0, gZ.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: pZ.featureFlags.usePartnerLinks ? ZZ("homePage:partnersAndCredits") : ZZ("homePage:credits")
-             }), pZ.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: ZZ("homePage:bloxdIngameRules"),
-           content: (0, gZ.jsxs)(gZ.Fragment, {
-             children: [(0, gZ.jsx)("div", {
- ... (52 more removed lines; see GitHub link above)
+       return null === Xk ? 0 : Math.round(Xk.size / 1024)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/352.js#L4-L7)

```diff
-   45128: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       blankPhotoCode: () => rZ,
-       reportBlankPhoto: () => NZ
+   45267: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Ee
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L9-L13` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/352.js#L8-L26) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/352.js#L9-L13)

```diff
-     var aZ = QZ(2379),
-       sZ = QZ(1614),
-       GZ = QZ(116),
-       pZ = QZ(977),
-       yZ = QZ(7320);
+     var Xk = Ck(62),
+       Sk = Ck(83),
+       Tk = Ck(1363),
+       wk = Ck.n(Tk),
+       ik = Ck(4981),
+       Gk = Ck(42773),
+       Vk = Ck(1510),
+       Yk = Ck(39885),
+       dk = Ck(2409),
+       uk = Ck(45272),
+       Kk = Ck(45195),
+       Qk = Ck(2007),
+       Jk = Ck(1884),
+       Pk = Ck(1917),
+       xk = Ck(45280),
+       ck = Ck(45184),
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L15-L16` → after: `L28-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L28-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/352.js#L28-L113) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/352.js#L15-L16)

```diff
-     function rZ(ZZ, fZ, QZ, aZ, sZ) {
-       return `${ZZ}-${fZ}-${null===QZ?"noloss":QZ>=aZ?"loss_photo":`loss_${(0,yZ.g)(aZ-QZ)}`}-${sZ}`
+     function Rk(kk, ek) {
+       return null !== ek && kk.achName.toLowerCase() === ek.toLowerCase()
+     }
+     var lk = Ck(6188),
+       pk = Ck(5539),
+       nk = Ck(1414),
+       fk = Ck(2278),
+       Zk = Ck(45283),
+       ak = Ck(1402);
+ 
+     function qk(kk) {
+       let {
+         friends: ek,
+         achievementKey: Ck,
+         companion: Sk
+       } = kk;
+ ... (70 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L20-L24` → after: `L117-L2202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L117-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/352.js#L117-L2202) · [Before (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/352.js#L20-L24)

```diff
-       var NZ, gZ;
-       const IZ = (0, GZ.getOperatingSystem)(),
-         CZ = "ios" === IZ ? `ios_${(0,pZ.e)()}` : IZ,
-         KZ = rZ(null !== (NZ = null === (gZ = (0, sZ.ub)().gameRender()) || void 0 === gZ ? void 0 : gZ.renderer) && void 0 !== NZ ? NZ : "unknown", CZ, yZ, QZ, fZ);
-       (0, aZ.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ZZ} times on ${(0,GZ.getBrowserName)()}, then ${fZ}`), KZ)
+       return Xk ? Ck ? kk("achievements:otherFriendsHaveOne") : kk("achievements:otherFriendsHaveMany", {
+         count: ek
+       }) : Ck ? kk("achievements:friendsHaveOne") : kk("achievements:friendsHaveMany", {
+         count: ek
+       })
+     }
+ 
+     function rk(kk) {
+       let {
+         friend: ek
+       } = kk;
+       const Ck = (0, Xk.useRef)(null);
+       return (0, Xk.useEffect)((() => () => {
+         pk.e.release(Ck)
+       }), []), (0, ak.jsx)("button", {
+         ref: Ck,
+ ... (2070 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L4)

```diff
-   45787: (ZZ, fZ, QZ) => {
+   45299: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L12` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L9) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => cZ,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => uZ,
-       chromiumMajorOf: () => hZ,
-       pageGpuClass: () => oZ,
-       resetStaleWebGpuOff: () => JZ,
-       scheduleWebGpuOffReset: () => AZ,
-       webGpuOffResetSkip: () => zZ
+       AchievementsMenuBody: () => Zk,
+       AchievementsTabCount: () => Uk,
+       AchievementsTabShown: () => nk,
+       default: () => lk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L14-L25` → after: `L11-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L11-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L11-L47) · [Before (L14-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L14-L25)

```diff
-     var aZ = QZ(481),
-       sZ = QZ(2232),
-       GZ = QZ(957),
-       pZ = QZ(116),
-       yZ = QZ(826),
-       rZ = QZ(796),
-       NZ = QZ(801),
-       gZ = QZ(34),
-       IZ = QZ(781),
-       CZ = QZ(1053),
-       KZ = QZ(1045),
-       vZ = QZ(42254);
+     Ck(42730);
+     var Xk = Ck(62),
+       Sk = Ck(447),
+       Tk = Ck(1369),
+       wk = Ck(1510),
+       ik = Ck(2043),
+       Gk = Ck(45155),
+       Vk = Ck(45151),
+       Yk = Ck(45267),
+       dk = Ck(45280),
+       uk = Ck(45242),
+       Kk = Ck(45283),
+       Qk = Ck(45253),
+       Jk = Ck(42782),
+       Pk = Ck(45302),
+       xk = Ck(39883),
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L27-L39` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L49-L51) · [Before (L27-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L27-L39)

```diff
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
-         win_old_chromium: "skip:win_old_chromium",
-         intel_gen9: "skip:intel_gen9",
-         old_intel: "skip:old_intel",
-         gpu_class_verdict: "skip:gpu_class_verdict",
-         webgl_family: "skip:webgl_family",
-         vN: "skip:gpu_class",
-         windows_intel_unprobed: "skip:windows_intel_unprobed",
-         windows_qualcomm: "skip:windows_qualcomm",
-         vega_igpu: "skip:vega_igpu",
-         unread: "skip:unread"
+       claim: async kk => {
+         if (!Gk.achievementClientState.claim(kk)) throw new Error("The claim request wasn't sent");
+         (0, Jk.invalidatePlayerAchievements)()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L41` → after: `L53-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L53-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L53-L57) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L41)

```diff
-       qZ = 134;
+       claimAll: async () => {
+         if (!Gk.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
+         (0, Jk.invalidatePlayerAchievements)()
+       }
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L43-L85` → after: `L59-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L59-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L59-L82) · [Before (L43-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L43-L85)

```diff
-     function zZ(ZZ) {
-       if (ZZ.override()) return "override";
-       if (ZZ.heldBack()) return "webgl_holdback";
-       const fZ = ZZ.os();
-       if ("ios" === fZ) return "ios";
-       if ("windows" === fZ) {
-         const fZ = ZZ.chromiumMajor();
-         if (null !== fZ && fZ <= qZ) return "win_old_chromium"
-       }
-       if (!0 === ZZ.stored(IZ.K)) return "intel_gen9";
-       const QZ = ZZ.stored(IZ.N);
-       if (!0 === QZ || ZZ.oldIntelSeen()) return "old_intel";
-       const aZ = ZZ.stored(IZ.I);
-       if ("string" === typeof aZ || !0 === aZ) return "gpu_class_verdict";
-       if (!0 === ZZ.stored(IZ.Q)) return "webgl_family";
-       const sZ = ZZ.gpuClass();
- ... (27 more removed lines; see GitHub link above)
+     function lk() {
+       const kk = (0, Vk.f)(),
+         ek = !0 === kk.hidden;
+       (0, Xk.useEffect)((() => {
+         ek && Tk.g.openPage(Sk.q.SETTINGS)
+       }), [ek]);
+       const Ck = (0, Vk.i)(),
+         wk = (0, Kk.g)(),
+         [Gk] = (0, Xk.useState)(Pk.f);
+       (0, Xk.useEffect)((() => {
+         (0, ik.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, Pk.c)()
+       }), []);
+       const Yk = (0, Jk.usePlayerAchievements)(Ck ? null : Qk.f),
+         dk = (0, Qk.i)("loaded" === Yk.status ? Yk.response : null, Qk.c);
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L89-L91` → after: `L86-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L86-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L86-L101) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L89-L91)

```diff
-       var ZZ;
-       const fZ = (0, rZ.n)();
-       return "windows" === (0, pZ.getOperatingSystem)() ? null === fZ ? null : (0, GZ.m)(fZ) : (0, GZ.k)(null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.vendor) && void 0 !== ZZ ? ZZ : "")
+       const {
+         t: kk
+       } = (0, wk.D)();
+       return (0, Ak.jsx)(xk.b, {
+         className: "AchievementsMenu",
+         children: (0, Ak.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, Ak.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: (0, Ak.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: kk("achievements:loadFailed")
+             })
+           })
+         })
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L93` → after: `L103-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L103-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L103-L182) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L93)

```diff
-     const nZ = 2592e6;
+ 
+     function nk(kk) {
+       let {
+         children: ek
+       } = kk;
+       const {
+         hidden: Ck
+       } = (0, Vk.f)();
+       return !0 === Ck ? null : (0, Ak.jsx)(Ak.Fragment, {
+         children: ek
+       })
+     }
+     async function fk(kk) {
+       if (!Gk.achievementClientState.setShowcase(kk)) throw new Error("The showcase request wasn't sent")
+     }
+ 
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L96-L138` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L185) · [Before (L96-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L96-L138)

```diff
-       let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, vZ.X)(),
-           heldBack: () => CZ.g,
-           os: pZ.getOperatingSystem,
-           chromiumMajor: () => {
-             var ZZ;
-             const fZ = null === (ZZ = navigator.userAgentData) || void 0 === ZZ ? void 0 : ZZ.brands;
-             return hZ(navigator.userAgent, fZ)
-           },
-           stored: ZZ => gZ.j.getItem(ZZ),
-           oldIntelSeen: NZ.n,
-           gpuClass: oZ,
-           androidApp: () => "mobileAndroid" === yZ.siteUsed,
-           gpuNames: rZ.n
-         },
-         fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
- ... (27 more removed lines; see GitHub link above)
+       return Sk && performance.now() - Sk.atMs < Xk ? Sk.key : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L144-L154` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/353.js#L189) · [Before (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/353.js#L144-L154)

```diff
-       bZ || (bZ = !0, setTimeout((() => {
-         try {
-           const ZZ = JZ();
-           null !== ZZ && (0, sZ.g)({
-             id: "device.webgpu_off_reset",
-             value: ZZ
-           })
-         } catch (ZZ) {
-           console.error("The WebGPU setting's off reset failed", ZZ)
-         }
-       }), cZ))
+       Sk = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L6)

```diff
-   45857: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       reportOffGameLoss: () => KZ
+   45307: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       BloxdInformation: () => Qk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L8-L21` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L17) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/354.js#L8-L21)

```diff
-     var aZ = QZ(2409),
-       sZ = QZ(7333),
-       GZ = QZ(7320),
-       pZ = QZ(34),
-       yZ = QZ(1230),
-       rZ = QZ(2379),
-       NZ = QZ(965);
-     const gZ = 5,
-       IZ = "offGameLosses";
-     const CZ = {
-       rust_webgpu: "WebGPU",
-       rust_webgl2: "WebGL",
-       rust_webgl1: "older WebGL"
-     };
+     var Xk = Ck(7963),
+       Sk = Ck(1510),
+       Tk = Ck(62),
+       wk = Ck(116),
+       ik = Ck(2007),
+       Gk = Ck(814),
+       Vk = Ck(1917),
+       Yk = Ck(1402);
+     const dk = (0, Tk.lazy)((() => Promise.all([Ck.e(192), Ck.e(712)]).then((() => Ck(11074))))),
+       uk = (0, Tk.lazy)((() => Ck.e(195).then((() => Ck(11088)))));
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L23-L58` → after: `L19-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L19-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/354.js#L19-L81) · [Before (L23-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/354.js#L23-L58)

```diff
-     function KZ(ZZ) {
-       var fZ;
-       const QZ = (0, yZ.peekVisitSessionId)(),
-         GZ = function() {
-           const ZZ = pZ.m.getItem(IZ);
-           return "string" === typeof(null === ZZ || void 0 === ZZ ? void 0 : ZZ.visit) && "number" === typeof ZZ.losses ? {
-             visit: ZZ.visit,
-             losses: ZZ.losses
-           } : null
-         }(),
-         KZ = "lost" === ZZ.what,
-         uZ = KZ ? QZ : null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.visit) && void 0 !== fZ ? fZ : null;
-       if (null === uZ) return;
-       const qZ = ((null === GZ || void 0 === GZ ? void 0 : GZ.visit) === uZ ? GZ.losses : 0) + (KZ ? 1 : 0);
-       if (KZ && pZ.m.setItem(IZ, {
-           visit: uZ,
- ... (20 more removed lines; see GitHub link above)
+     function Kk() {
+       return (0, Yk.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, Yk.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, Yk.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, Yk.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, Yk.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, Yk.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L61-L62` → after: `L84-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L84-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/354.js#L84-L152) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/354.js#L61-L62)

```diff
-     function vZ(ZZ) {
-       return "lost" === ZZ.what && void 0 !== ZZ.browserMessage ? (0, GZ.o)(!1, ZZ.browserMessage, "destroyed" === ZZ.reason) : ""
+     function Qk() {
+       const {
+         t: kk
+       } = (0, Sk.D)(), [ek, Ck] = (0, Tk.useState)("partnersAndCredits"), Qk = {
+         partnersAndCredits: {
+           title: wk.featureFlags.usePartnerLinks ? kk("homePage:partnersAndCredits") : kk("homePage:credits"),
+           content: (0, Yk.jsxs)(Yk.Fragment, {
+             children: [(0, Yk.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: wk.featureFlags.usePartnerLinks ? kk("homePage:partnersAndCredits") : kk("homePage:credits")
+             }), wk.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: kk("homePage:bloxdIngameRules"),
+           content: (0, Yk.jsxs)(Yk.Fragment, {
+ ... (53 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/355.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/355.js#L4)

```diff
-   54719: (ZZ, fZ, QZ) => {
+   45315: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/355.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/355.js#L6)

```diff
-       default: () => aZ
+       blankPhotoCode: () => Gk,
+       reportBlankPhoto: () => Vk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L8-L63` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/355.js#L9-L24) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/355.js#L8-L63)

```diff
-     const aZ = {
-       welcome: QZ.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: QZ.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: QZ.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: QZ.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: QZ.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: QZ.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: QZ.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: QZ.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: QZ.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: QZ.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: QZ.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: QZ.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: QZ.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: QZ.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: QZ.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var Xk = Ck(2534),
+       Sk = Ck(1635),
+       Tk = Ck(116),
+       wk = Ck(959),
+       ik = Ck(7568);
+ 
+     function Gk(kk, ek, Ck, Xk, Sk) {
+       return `${kk}-${ek}-${null===Ck?"noloss":Ck>=Xk?"loss_photo":`loss_${(0,ik.h)(Xk-Ck)}`}-${Sk}`
+     }
+ 
+     function Vk(kk, ek, Ck, ik) {
+       var Vk, Yk;
+       const dk = (0, Tk.getOperatingSystem)(),
+         uk = "ios" === dk ? `ios_${(0,wk.e)()}` : dk,
+         Kk = Gk(null !== (Vk = null === (Yk = (0, Sk.sb)().gameRender()) || void 0 === Yk ? void 0 : Yk.renderer) && void 0 !== Vk ? Vk : "unknown", uk, ik, Ck, ek);
+       (0, Xk.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${kk} times on ${(0,Tk.getBrowserName)()}, then ${ek}`), Kk)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   55035: (ZZ, fZ, QZ) => {
+   45969: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L7` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/356.js#L6-L12) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/356.js#L6-L7)

```diff
-       harnessPackFiles: () => pZ,
-       harnessPresetPack: () => yZ
+       RESET_AFTER_PICK_MS: () => lk,
+       WEBGPU_OFF_RESET_SKIP_VALUES: () => Pk,
+       chromiumMajorOf: () => Ak,
+       pageGpuClass: () => yk,
+       resetStaleWebGpuOff: () => Rk,
+       scheduleWebGpuOffReset: () => nk,
+       webGpuOffResetSkip: () => ck
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L9-L15` → after: `L14-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L14-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/356.js#L14-L26) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/356.js#L9-L15)

```diff
-     const aZ = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
-     async function sZ(ZZ) {
-       return [{
-         path: "pack.wgsl",
-         source: (await ZZ).default
-       }]
-     }
+     var Xk = Ck(447),
+       Sk = Ck(2367),
+       Tk = Ck(937),
+       wk = Ck(116),
+       ik = Ck(814),
+       Gk = Ck(782),
+       Vk = Ck(791),
+       Yk = Ck(34),
+       dk = Ck(775),
+       uk = Ck(6649),
+       Kk = Ck(1062),
+       Qk = Ck(1053),
+       Jk = Ck(42435);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L17-L52` → after: `L28-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L28-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/356.js#L28-L42) · [Before (L17-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/356.js#L17-L52)

```diff
-       water: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       sway: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       crack: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
-       vivid: () => sZ(Promise.resolve().then((function() {
-         var ZZ = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
-         throw ZZ.code = "MODULE_NOT_FOUND", ZZ
-       }))),
- ... (20 more removed lines; see GitHub link above)
+         override: "skip:override",
+         webgl_holdback: "skip:webgl_holdback",
+         ios: "skip:ios",
+         win_old_chromium: "skip:win_old_chromium",
+         intel_gen9: "skip:intel_gen9",
+         old_intel: "skip:old_intel",
+         gpu_class_verdict: "skip:gpu_class_verdict",
+         webgl_family: "skip:webgl_family",
+         xY: "skip:gpu_class",
+         windows_intel_unprobed: "skip:windows_intel_unprobed",
+         windows_qualcomm: "skip:windows_qualcomm",
+         vega_igpu: "skip:vega_igpu",
+         unread: "skip:unread"
+       },
+       xk = 134;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L55-L58` → after: `L45-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L45-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/356.js#L45-L70) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/356.js#L55-L58)

```diff
-       return "swizzle" === ZZ ? Promise.resolve([{
-         path: "surface.wgsl",
-         source: aZ
-       }]) : GZ[ZZ]()
+       if (kk.override()) return "override";
+       if (kk.heldBack()) return "webgl_holdback";
+       const ek = kk.os();
+       if ("ios" === ek) return "ios";
+       if ("windows" === ek) {
+         const ek = kk.chromiumMajor();
+         if (null !== ek && ek <= xk) return "win_old_chromium"
+       }
+       if (!0 === kk.stored(dk.K)) return "intel_gen9";
+       const Ck = kk.stored(dk.N);
+       if (!0 === Ck || kk.oldIntelSeen()) return "old_intel";
+       const Xk = kk.stored(dk.I);
+       if ("string" === typeof Xk || !0 === Xk) return "gpu_class_verdict";
+       if (!0 === kk.stored(dk.R)) return "webgl_family";
+       const Sk = kk.gpuClass();
+       if (null === Sk) return "unknown";
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L60-L67` → after: `L72-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L72-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/356.js#L72-L155) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/356.js#L60-L67)

```diff
-     async function yZ() {
-       const [{
-         checkShaderPackPreset: ZZ
-       }, {
-         loadShaderPackPreset: fZ,
-         toStoredPreset: aZ
-       }] = await Promise.all([QZ.e(357).then((() => QZ(55040))), QZ.e(201).then((() => QZ(10884)))]);
-       return ZZ(new URLSearchParams(location.search)), aZ(await fZ("low"), null, "low")
+ 
+     function Ak(kk, ek) {
+       const Ck = null === ek || void 0 === ek ? void 0 : ek.find((kk => {
+         let {
+           brand: ek
+         } = kk;
+         return "Chromium" === ek
+       }));
+       if (void 0 !== Ck) {
+         const kk = Number.parseInt(Ck.version, 10);
+         return Number.isFinite(kk) ? kk : null
+       }
+       if (/\b(Firefox|FxiOS|Edge)\//.test(kk)) return null;
+       const Xk = /\bChrome\/(\d+)/.exec(kk);
+       return null === Xk ? null : Number.parseInt(Xk[1], 10)
+     }
+ ... (68 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L7)

```diff
-   55040: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       checkShaderPackPreset: () => sZ,
-       parseShaderPack: () => GZ
+   46014: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       reportOffGameLoss: () => Qk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L9` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/357.js#L8-L22) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/357.js#L9)

```diff
-     var aZ = QZ(6246);
+     var Xk = Ck(2554),
+       Sk = Ck(7577),
+       Tk = Ck(7568),
+       wk = Ck(34),
+       ik = Ck(1227),
+       Gk = Ck(6897),
+       Vk = Ck(2534),
+       Yk = Ck(946);
+     const dk = 5,
+       uk = "offGameLosses";
+     const Kk = {
+       rust_webgpu: "WebGPU",
+       rust_webgl2: "WebGL",
+       rust_webgl1: "older WebGL"
+     };
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L12-L15` → after: `L25-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L25-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/357.js#L25-L59) · [Before (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/357.js#L12-L15)

```diff
-       if (!ZZ.has("shaderPackPreset")) return;
-       if (null === (0, aZ.o)(ZZ)) throw new Error(`Unknown shaderPackPreset "${ZZ.get("shaderPackPreset")}" - use ${aZ.c.join(", ")}`);
-       const fZ = (0, aZ.j)(ZZ);
-       if (void 0 !== fZ) throw new Error(`shaderPackPreset= runs its own pack: drop ${fZ}`)
+       var ek;
+       const Ck = (0, ik.u)(),
+         Tk = function() {
+           const kk = wk.g.getItem(uk);
+           return "string" === typeof(null === kk || void 0 === kk ? void 0 : kk.visit) && "number" === typeof kk.losses ? {
+             visit: kk.visit,
+             losses: kk.losses
+           } : null
+         }(),
+         Qk = "lost" === kk.what,
+         Pk = Qk ? Ck : null !== (ek = null === Tk || void 0 === Tk ? void 0 : Tk.visit) && void 0 !== ek ? ek : null;
+       if (null === Pk) return;
+       const xk = ((null === Tk || void 0 === Tk ? void 0 : Tk.visit) === Pk ? Tk.losses : 0) + (Qk ? 1 : 0);
+       if (Qk && wk.g.setItem(uk, {
+           visit: Pk,
+           losses: xk
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L19-L35` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/357.js#L63) · [Before (L19-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/357.js#L19-L35)

```diff
-       var fZ;
-       const QZ = ZZ.get("shaderPackUrl"),
-         sZ = null !== (fZ = ZZ.get("shaderPackMode")) && void 0 !== fZ ? fZ : "strict";
-       if (null === QZ) {
-         if (ZZ.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
-         return null
-       }
-       if ("lite" !== ZZ.get("renderer")) throw new Error("shaderPackUrl= needs renderer=lite: shader packs run on WebGPU only");
-       if (! function(ZZ) {
-           return "strict" === ZZ || "allow" === ZZ
-         }(sZ)) throw new Error(`Unknown shaderPackMode "${sZ}" - use strict or allow`);
-       const GZ = (0, aZ.m)(ZZ);
-       if (void 0 !== GZ) throw new Error(`shaderPackUrl= runs its own pack: drop variants=${GZ.trim()}`);
-       return {
-         url: QZ,
-         mode: sZ
- ... (1 more removed lines; see GitHub link above)
+       return "lost" === kk.what && void 0 !== kk.browserMessage ? (0, Tk.o)(!1, kk.browserMessage, "destroyed" === kk.reason) : ""
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/358.js#L4)

```diff
-   55093: (ZZ, fZ, QZ) => {
+   54953: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L1622-L2088` → after: `L9-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L9-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/358.js#L9-L63) · [Before (L1622-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/358.js#L1622-L2088)

```diff
-       indentSize: 4,
-       tabSize: 4,
-       newLineCharacter: "\n",
-       convertTabsToSpaces: !0,
-       insertSpaceAfterCommaDelimiter: !0,
-       insertSpaceAfterSemicolonInForStatements: !0,
-       insertSpaceBeforeAndAfterBinaryOperators: !0,
-       insertSpaceAfterKeywordsInControlFlowStatements: !0,
-       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
-       insertSpaceBeforeFunctionParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
-       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
-       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
-       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
-       insertSpaceAfterTypeAssertion: !1,
- ... (451 more removed lines; see GitHub link above)
+       welcome: Ck.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: Ck.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: Ck.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: Ck.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: Ck.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: Ck.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: Ck.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: Ck.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: Ck.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: Ck.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: Ck.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: Ck.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: Ck.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: Ck.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: Ck.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+       blocks_placed_10000: Ck.p + "static/media/blocks_placed_10000.25722531aa0a3c7771a1.svg",
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4-L15053` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L14) · [Before (L4-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/359.js#L4-L15053)

```diff
-   55095: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => tf,
-       i: () => Wf,
-       l: () => hf,
-       m: () => rZ,
-       o: () => Hf,
-       s: () => NZ,
-       w: () => Cf
-     });
-     var aZ = QZ(55100),
-       sZ = QZ(55104),
-       GZ = QZ(55130);
-     class pZ {
-       constructor(ZZ, fZ, QZ, aZ) {
-         this.state = ZZ, this.pos = fZ, this.explicit = QZ, this.view = aZ, this.abortListeners = [], this.abortOnDocChange = !1
- ... (15034 more removed lines; see GitHub link above)
+   55287: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       harnessPackFiles: () => wk,
+       harnessPresetPack: () => ik
+     });
+     const Xk = "fn bloxdTerrainSurface(surface: BloxdSurfaceIn) -> BloxdSurface {\n    var out = bloxdDefaultSurface(surface);\n    out.colour = out.colour.bgr;\n    return out;\n}\n";
+     async function Sk(kk) {
+       return [{
+         path: "pack.wgsl",
+         source: (await kk).default
+       }]
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L15055-L15416` → after: `L16-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L16-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/359.js#L16-L43) · [Before (L15055-L15416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/359.js#L15055-L15416)

```diff
- 
-     function CZ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZZ.length,
-         GZ = new KZ(aZ, Array.isArray(fZ) ? fZ : [fZ], QZ);
-       GZ.highlightRange(ZZ.cursor(), aZ, sZ, "", GZ.highlighters), GZ.flush(sZ)
-     }
-     gZ.empty = new gZ([], 2, null);
-     class KZ {
-       constructor(ZZ, fZ, QZ) {
-         this.at = ZZ, this.highlighters = fZ, this.span = QZ, this.class = ""
-       }
-       startSpan(ZZ, fZ) {
-         fZ != this.class && (this.flush(ZZ), ZZ > this.at && (this.at = ZZ), this.class = fZ)
-       }
-       flush(ZZ) {
- ... (346 more removed lines; see GitHub link above)
+     const Tk = {
+       water: () => Sk(Promise.resolve().then((function() {
+         var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/water/pack.wgsl?raw'");
+         throw kk.code = "MODULE_NOT_FOUND", kk
+       }))),
+       sway: () => Sk(Promise.resolve().then((function() {
+         var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/sway/pack.wgsl?raw'");
+         throw kk.code = "MODULE_NOT_FOUND", kk
+       }))),
+       crack: () => Sk(Promise.resolve().then((function() {
+         var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/crack/pack.wgsl?raw'");
+         throw kk.code = "MODULE_NOT_FOUND", kk
+       }))),
+       vivid: () => Sk(Promise.resolve().then((function() {
+         var kk = new Error("Cannot find module '../../../../outOfGameResources/shaderPackExamples/vivid/pack.wgsl?raw'");
+         throw kk.code = "MODULE_NOT_FOUND", kk
+ ... (12 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L15418-L15526` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/359.js#L45-L46) · [Before (L15418-L15526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/359.js#L15418-L15526)

```diff
-           from: ZZ.to,
-           insert: " " + aZ[fZ].close
-         }])))
-       };
-       if (1 != ZZ && sZ.some((ZZ => ZZ))) {
-         let ZZ = [];
-         for (let fZ, QZ = 0; QZ < sZ.length; QZ++)
-           if (fZ = sZ[QZ]) {
-             let sZ = aZ[QZ],
-               {
-                 open: GZ,
-                 close: pZ
-               } = fZ;
-             ZZ.push({
-               from: GZ.pos - sZ.open.length,
-               to: GZ.pos + GZ.margin
- ... (93 more removed lines; see GitHub link above)
+           path: "pack.wgsl",
+           source: kk.default
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L15528-L16059` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/359.js#L48-L50) · [Before (L15528-L16059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/359.js#L15528-L16059)

```diff
-           minDepth: Math.max,
-           newGroupDelay: Math.min,
-           joinToEvent: (ZZ, fZ) => (QZ, aZ) => ZZ(QZ, aZ) || fZ(QZ, aZ)
-         })
-       }),
-       cZ = pZ.G.define({
-         create: () => kZ.empty,
-         update(ZZ, fZ) {
-           let QZ = fZ.state.facet(JZ),
-             aZ = fZ.annotation(hZ);
-           if (aZ) {
-             let sZ = eZ.fromTransaction(fZ, aZ.selection),
-               GZ = aZ.side,
-               pZ = 0 == GZ ? ZZ.undone : ZZ.done;
-             return pZ = sZ ? MZ(pZ, pZ.length, QZ.minDepth, sZ) : tZ(pZ, fZ.startState.selection), new kZ(0 == GZ ? aZ.rest : pZ, 0 == GZ ? pZ : aZ.rest)
-           }
- ... (516 more removed lines; see GitHub link above)
+           path: "water.wgsl",
+           source: "#define WATER_CLOUDS\n"
+         }]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L16061-L16118` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/359.js#L52) · [Before (L16061-L16118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/359.js#L16061-L16118)

```diff
-       return fZ
-     }
- 
-     function tf(ZZ, fZ, QZ) {
-       if (ZZ.readOnly) return !1;
-       let aZ = [],
-         sZ = [];
-       for (let GZ of Ef(ZZ)) {
-         if (QZ ? GZ.to == ZZ.doc.length : 0 == GZ.from) continue;
-         let fZ = ZZ.doc.lineAt(QZ ? GZ.to + 1 : GZ.from - 1),
-           yZ = fZ.length + 1;
-         if (QZ) {
-           aZ.push({
-             from: GZ.to,
-             to: fZ.to
-           }, {
- ... (42 more removed lines; see GitHub link above)
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L16121-L16185` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/359.js#L55-L58) · [Before (L16121-L16185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/359.js#L16121-L16185)

```diff
-       return fZ => {
-         let {
-           state: QZ,
-           dispatch: aZ
-         } = fZ;
-         if (QZ.readOnly) return !1;
-         let sZ = QZ.changeByRange((fZ => {
-           let {
-             from: aZ,
-             to: sZ
-           } = fZ, GZ = QZ.doc.lineAt(aZ), yZ = !ZZ && aZ == sZ && function(ZZ, fZ) {
-             if (/\(\)|\[\]|\{\}/.test(ZZ.sliceDoc(fZ - 1, fZ + 1))) return {
-               from: fZ,
-               to: fZ
-             };
-             let QZ, aZ = (0, rZ.gb)(ZZ).resolveInner(fZ),
- ... (49 more removed lines; see GitHub link above)
+       return "swizzle" === kk ? Promise.resolve([{
+         path: "surface.wgsl",
+         source: Xk
+       }]) : Tk[kk]()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L16187-L16537` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/359.js#L60-L62) · [Before (L16187-L16537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/359.js#L16187-L16537)

```diff
-     const Vf = ZZ => {
-         let {
-           state: fZ,
-           dispatch: QZ
-         } = ZZ;
-         return !fZ.readOnly && (QZ(fZ.update(kf(fZ, ((ZZ, QZ) => {
-           QZ.push({
-             from: ZZ.from,
-             insert: fZ.facet(rZ.Z)
-           })
-         })), {
-           userEvent: "input.indent"
-         })), !0)
-       },
-       Df = ZZ => {
-         let {
- ... (335 more removed lines; see GitHub link above)
+     async function ik() {
+       const [{
+         checkShaderPackPreset: kk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L16539-L17227` → after: `L64-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/359.js#L64-L67) · [Before (L16539-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/359.js#L16539-L17227)

```diff
-         key: "Mod-Delete",
-         mac: "Alt-Delete",
-         run: ZZ => Xf(ZZ, !0),
-         preventDefault: !0
-       }, {
-         mac: "Mod-Backspace",
-         run: ZZ => Wf(ZZ, (fZ => {
-           let QZ = ZZ.moveToLineBoundary(fZ, !1).head;
-           return fZ.head > QZ ? QZ : Math.max(0, fZ.head - 1)
-         })),
-         preventDefault: !0
-       }, {
-         mac: "Mod-Delete",
-         run: ZZ => Wf(ZZ, (fZ => {
-           let QZ = ZZ.moveToLineBoundary(fZ, !0).head;
-           return fZ.head < QZ ? QZ : Math.min(ZZ.state.doc.length, fZ.head + 1)
- ... (673 more removed lines; see GitHub link above)
+         loadShaderPackPreset: ek,
+         toStoredPreset: Xk
+       }] = await Promise.all([Ck.e(360).then((() => Ck(55295))), Ck.e(202).then((() => Ck(11193)))]);
+       return kk(new URLSearchParams(location.search)), Xk(await ek("low"), null, "low")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4-L28` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L7) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/360.js#L4-L28)

```diff
-   55100: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => hf,
-       g: () => dZ,
-       ChangeSet: () => EZ,
-       h: () => Xf,
-       k: () => DZ,
-       n: () => Hf,
-       q: () => FZ,
-       u: () => XZ,
-       w: () => sf,
-       B: () => Of,
-       A: () => Ff,
-       C: () => Uf,
-       E: () => Jf,
-       G: () => jZ,
- ... (9 more removed lines; see GitHub link above)
+   55295: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       checkShaderPackPreset: () => Sk,
+       parseShaderPack: () => Tk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L30-L31` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/360.js#L9) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/360.js#L30-L31)

```diff
-     let aZ = [],
-       sZ = [];
+     var Xk = Ck(6452);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L34-L100` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/360.js#L12-L15) · [Before (L34-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/360.js#L34-L100)

```diff
-       if (ZZ < 768) return !1;
-       for (let fZ = 0, QZ = aZ.length;;) {
-         let GZ = fZ + QZ >> 1;
-         if (ZZ < aZ[GZ]) QZ = GZ;
-         else {
-           if (!(ZZ >= sZ[GZ])) return !0;
-           fZ = GZ + 1
-         }
-         if (fZ == QZ) return !1
-       }
-     }
- 
-     function pZ(ZZ) {
-       return ZZ >= 127462 && ZZ <= 127487
-     }(() => {
-       let ZZ = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
- ... (51 more removed lines; see GitHub link above)
+       if (!kk.has("shaderPackPreset")) return;
+       if (null === (0, Xk.u)(kk)) throw new Error(`Unknown shaderPackPreset "${kk.get("shaderPackPreset")}" - use ${Xk.e.join(", ")}`);
+       const ek = (0, Xk.n)(kk);
+       if (void 0 !== ek) throw new Error(`shaderPackPreset= runs its own pack: drop ${ek}`)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L453-L1067` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/360.js#L20-L24) · [Before (L453-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/360.js#L453-L1067)

```diff
-       let sZ = ZZ.charCodeAt(fZ + 1);
-       return function(ZZ) {
-         return ZZ >= 56320 && ZZ < 57344
-       }(sZ) ? sZ - 56320 + (QZ - 55296 << 10) + 65536 : QZ
-     }
- 
-     function LZ(ZZ) {
-       return ZZ <= 65535 ? String.fromCharCode(ZZ) : (ZZ -= 65536, String.fromCharCode(55296 + (ZZ >> 10), 56320 + (1023 & ZZ)))
-     }
- 
-     function eZ(ZZ) {
-       return ZZ < 65536 ? 1 : 2
-     }
-     const MZ = /\r\n?|\n/;
-     var XZ = function(ZZ) {
-       return ZZ[ZZ.Simple = 0] = "Simple", ZZ[ZZ.TrackDel = 1] = "TrackDel", ZZ[ZZ.TrackBefore = 2] = "TrackBefore", ZZ[ZZ.TrackAfter = 3] = "TrackAfter", ZZ
- ... (599 more removed lines; see GitHub link above)
+       const Ck = kk.get("shaderPackUrl"),
+         Sk = null !== (ek = kk.get("shaderPackMode")) && void 0 !== ek ? ek : "strict";
+       if (null === Ck) {
+         if (kk.has("shaderPackMode")) throw new Error("shaderPackMode= needs shaderPackUrl=");
+         return null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1070-L2143` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/360.js#L33-L34) · [Before (L1070-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/360.js#L1070-L2143)

```diff
-         create(ZZ) {
-           for (let fZ of aZ) Nf(ZZ, fZ);
-           return ZZ.values[pZ] = yZ(ZZ), 1
-         },
-         update(ZZ, QZ) {
-           if (!lZ(ZZ, GZ)) return 0;
-           let aZ = yZ(ZZ);
-           return fZ.compare(aZ, ZZ.values[pZ]) ? 0 : (ZZ.values[pZ] = aZ, 1)
-         },
-         reconfigure(ZZ, sZ) {
-           let GZ = lZ(ZZ, aZ),
-             rZ = sZ.config.facets[fZ.id],
-             NZ = sZ.facet(fZ);
-           if (rZ && !GZ && TZ(QZ, rZ)) return ZZ.values[pZ] = NZ, 0;
-           let gZ = yZ(ZZ);
-           return fZ.compare(gZ, NZ) ? (ZZ.values[pZ] = NZ, 0) : (ZZ.values[pZ] = gZ, 1)
- ... (1058 more removed lines; see GitHub link above)
+         url: Ck,
+         mode: Sk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L6)

```diff
-   55178: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ
+   55323: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       fetchAndDecode: () => ik,
+       gunzipped: () => wk,
+       moduleBuild: () => Tk,
+       reportDataLoadFailureLater: () => Gk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L7472` → after: `L11-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L11-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/361.js#L11-L68) · [Before (L8-L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L7472)

```diff
-     const aZ = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (7449 more removed lines; see GitHub link above)
+     var Xk = Ck(438);
+     const Sk = "[bloxd-wasm-client]";
+ 
+     function Tk(kk) {
+       const ek = {
+         wasm: "unknown",
+         client: String(Xk.b)
+       };
+       try {
+         var Ck;
+         ek.wasm = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.eu()) && void 0 !== Ck ? Ck : ek.wasm
+       } catch {}
+       return ek
+     }
+     async function wk(kk) {
+       if (kk.length < 2 || 31 !== kk[0] || 139 !== kk[1]) return kk;
+ ... (42 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4-L9` → after: `L4-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L59) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L4-L9)

```diff
-   55184: (ZZ, fZ, QZ) => {
-     function aZ() {
-       return aZ = Object.assign ? Object.assign.bind() : function(ZZ) {
-         for (var fZ = 1; fZ < arguments.length; fZ++) {
-           var QZ = arguments[fZ];
-           for (var aZ in QZ)({}).hasOwnProperty.call(QZ, aZ) && (ZZ[aZ] = QZ[aZ])
+   55351: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => SX
+     });
+     var Xk = Ck(55360),
+       Sk = Ck(55406),
+       Tk = Ck(55411),
+       wk = Ck(62),
+       ik = Ck(83),
+       Gk = Ck(55423),
+       Vk = Ck(55432),
+       Yk = Ck(8575),
+       dk = Ck(55439),
+       uk = Ck(2721),
+       Kk = Ck(55444),
+       Qk = Ck(55462),
+ ... (40 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L12` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L62-L71) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L12)

```diff
-       }, aZ.apply(null, arguments)
+       }
+       eq(kk) {
+         return this.colour === kk.colour && this.playerName === kk.playerName && this.showName === kk.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L14-L16` → after: `L73-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L73-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L73-L154) · [Before (L14-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L14-L16)

```diff
-     QZ.d(fZ, {
-       e: () => CZ,
-       f: () => yZ
+ 
+     function mk(kk, ek) {
+       const Ck = [],
+         Xk = [];
+       for (const [, wk] of kk) {
+         const kk = ek - wk.lastMoved < Ik;
+         if (Ck.push({
+             pos: wk.head,
+             decoration: ak.c.widget({
+               widget: new vk(wk.colour, wk.playerName, kk),
+               side: 1
+             })
+           }), wk.anchor !== wk.head) {
+           const kk = Math.min(wk.anchor, wk.head),
+             ek = Math.max(wk.anchor, wk.head);
+           Xk.push({
+ ... (66 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L18-L32` → after: `L156-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L156-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L156-L257) · [Before (L18-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L18-L32)

```diff
-     var sZ = !1;
-     try {
-       sZ = "undefined" !== typeof localStorage
-     } catch (vZ) {}
-     var GZ = "undefined" !== typeof process,
-       pZ = sZ && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || GZ && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(ZZ) {
-         return ""
+     const gk = Zk.C.define(),
+       Nk = ak.c.mark({
+         class: "CodeInsertFlash"
+       }),
+       Bk = Zk.D.define({
+         create: () => ak.c.none,
+         update(kk, ek) {
+           let Ck = kk.map(ek.changes);
+           for (const Xk of ek.effects) Xk.is(gk) && (Ck = Xk.value ? ak.c.set(Nk.range(Xk.value.from, Xk.value.to)) : ak.c.none);
+           return Ck
+         },
+         provide: kk => ak.j.xe.from(kk)
+       }),
+       Fk = Zk.D.define({
+         create: () => !1,
+         update: (kk, ek) => kk || void 0 !== ek.annotation(Zk.J.userEvent) && !ek.annotation(Zk.J.remote)
+ ... (86 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L35-L61` → after: `L290-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L290-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L290-L310) · [Before (L35-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L35-L61)

```diff
-     function yZ(ZZ, fZ, QZ, sZ, GZ) {
-       void 0 === sZ && (sZ = {});
-       var pZ = aZ({}, gZ(QZ), sZ),
-         yZ = function(ZZ, fZ, QZ, sZ, GZ) {
-           var pZ = [].concat(fZ),
-             yZ = KZ(ZZ, QZ, sZ),
-             rZ = yZ.compilerHost,
-             NZ = yZ.updateFile,
-             gZ = yZ.deleteFile,
-             IZ = new Map,
-             CZ = 0,
-             vZ = aZ({}, rZ, {
-               getProjectVersion: function() {
-                 return CZ.toString()
-               },
-               getCompilationSettings: function() {
- ... (11 more removed lines; see GitHub link above)
+     function Ge(kk, ek) {
+       const {
+         t: Ck
+       } = (0, ie.D)();
+       (0, lk.h)("CodeEditorInsertText", (Xk => {
+         let {
+           text: Sk,
+           focus: Tk
+         } = Xk;
+         const wk = kk.current,
+           ik = null !== wk && void 0 !== wk && wk.dom.isConnected ? function(kk, ek) {
+             if (!ee(kk)) return null;
+             const {
+               from: Ck,
+               to: Xk
+             } = kk.selection.main, Sk = Ck + ek.length;
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L63-L64` → after: `L312-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L312-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L312-L313) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L63-L64)

```diff
-               getScriptVersion: function(ZZ) {
-                 return IZ.get(ZZ) || "0"
+               selection: {
+                 anchor: Sk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L66` → after: `L315-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L315-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L315-L331) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L66)

```diff
-               writeFile: ZZ.writeFile
+               effects: [ak.j.scrollIntoView(Sk, {
+                 y: "center"
+               }), gk.of({
+                 from: Ck,
+                 to: Sk
+               })],
+               userEvent: "input"
+             }
+           }(wk.state, Sk) : null;
+         null !== wk && null !== ik ? (wk.dispatch(ik), Tk && wk.focus(), setTimeout((() => {
+           wk.dom.isConnected && wk.dispatch({
+             effects: gk.of(null)
+           })
+         }), 1500)) : (0, we.k)(Sk).then((() => {
+           ek({
+             message: Ck("codeEditorWorld:pickCopied", {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L68-L87` → after: `L333-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L333-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L333-L352) · [Before (L68-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L68-L87)

```diff
-             uZ = {
-               languageServiceHost: vZ,
-               updateFile: function(ZZ) {
-                 CZ++, IZ.set(ZZ.fileName, CZ.toString()), pZ.includes(ZZ.fileName) || pZ.push(ZZ.fileName), NZ(ZZ)
-               },
-               deleteFile: function(ZZ) {
-                 CZ++, IZ.set(ZZ.fileName, CZ.toString());
-                 var fZ = pZ.indexOf(ZZ.fileName); - 1 !== fZ && pZ.splice(fZ, 1), gZ(ZZ)
-               }
-             };
-           return uZ
-         }(ZZ, fZ, pZ, QZ, GZ),
-         rZ = yZ.languageServiceHost,
-         NZ = yZ.updateFile,
-         IZ = yZ.deleteFile,
-         CZ = QZ.createLanguageService(rZ),
- ... (4 more removed lines; see GitHub link above)
+             type: "success"
+           })
+         }), (kk => {
+           console.error("Pick could not copy the coordinates", kk), ek({
+             message: Ck("codeEditorWorld:pickPlaceCursor", {
+               coords: Sk
+             }),
+             type: "warning"
+           })
+         }))
+       }))
+     }
+     var Ve = Ck(43300);
+ 
+     function Ye(kk, ek) {
+       var Ck;
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L89-L114` → after: `L354-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L354-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L354-L536) · [Before (L89-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: ZZ,
-         languageService: CZ,
-         getSourceFile: function(ZZ) {
-           var fZ;
-           return null == (fZ = CZ.getProgram()) ? void 0 : fZ.getSourceFile(ZZ)
-         },
-         createFile: function(ZZ, fZ) {
-           NZ(QZ.createSourceFile(ZZ, fZ, pZ.target, !1))
-         },
-         updateFile: function(ZZ, fZ, aZ) {
-           var sZ = CZ.getProgram().getSourceFile(ZZ);
-           if (!sZ) throw new Error("Did not find a source file for " + ZZ);
-           var GZ = sZ.text,
-             pZ = null != aZ ? aZ : QZ.createTextSpan(0, GZ.length),
- ... (10 more removed lines; see GitHub link above)
+       if ("FunctionDeclaration" === kk.name || "VariableDeclaration" === kk.name) return kk.getChildren("VariableDefinition");
+       const Sk = "ExpressionStatement" === kk.name ? null === (Ck = kk.getChild("AssignmentExpression")) || void 0 === Ck ? void 0 : Ck.firstChild : null;
+       return "VariableName" === (null === Sk || void 0 === Sk ? void 0 : Sk.name) ? [Sk] : "MemberExpression" === (null === Sk || void 0 === Sk ? void 0 : Sk.name) && "globalThis." === ek(Sk.from, Sk.from + 11) && Sk.lastChild ? [Sk.lastChild] : []
+     }
+     var de = Ck(43196);
+     const ue = 3e3;
+ 
+     function Ke(kk) {
+       return kk >= 10 ? 5 * Math.round(kk / 5) : Math.max(1, Math.round(kk))
+     }
+ 
+     function Qe(kk) {
+       return kk < 10 ? Math.round(10 * kk) / 10 : kk < 1e3 ? Math.round(kk) : 100 * Math.round(kk / 100)
+     }
+ 
+     function Je(kk) {
+ ... (167 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L120` → after: `L571-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L571-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L571-L576) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L120)

```diff
-       throw new Error("Method '" + ZZ + "' is not implemented.")
+       let {
+         state: ek,
+         fresh: Ck,
+         errors: Xk
+       } = kk;
+       return `WhatRan-${ek}${Ck?" WhatRanFresh":""}${Xk>0?" WhatRanErrors":""}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L124-L128` → after: `L580-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L580-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L580-L628) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L124-L128)

```diff
-       return function() {
-         for (var QZ = arguments.length, aZ = new Array(QZ), sZ = 0; sZ < QZ; sZ++) aZ[sZ] = arguments[sZ];
-         var GZ = fZ.apply(void 0, aZ),
-           yZ = "string" === typeof GZ ? GZ.slice(0, 80) + "..." : GZ;
-         return pZ.apply(void 0, ["> " + ZZ].concat(aZ)), pZ("< " + yZ), GZ
+       let {
+         translate: Ck,
+         plainWords: Xk
+       } = ek;
+       const Sk = kk.field(ae);
+       if (null === Sk) return ak.c.none;
+       const Tk = new Map(Sk.map((kk => [kk.callback, kk]))),
+         wk = (ek, Ck) => kk.sliceDoc(ek, Ck),
+         ik = Xk(),
+         Gk = [];
+       for (const {
+           callback: Vk,
+           from: Yk,
+           to: dk
+         }
+         of
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L151-L154` → after: `L634-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L634-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L634-L652) · [Before (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L151-L154)

```diff
-       return {
-         args: [],
-         createDirectory: function() {
-           return rZ("createDirectory")
+       return Zk.D.define({
+         create: ek => ze(ek, kk),
+         update: (ek, Ck) => Ck.state.field(ae) !== Ck.startState.field(ae, !1) || Ck.docChanged || (0, Dk.bb)(Ck.state) !== (0, Dk.bb)(Ck.startState) ? ze(Ck.state, kk) : ek,
+         provide: kk => ak.j.xe.from(kk)
+       })
+     }
+     var De = Ck(55404);
+     const Ee = "#e45649",
+       se = "#383a42",
+       Ie = "#696c77",
+       te = "#986801",
+       We = "#e5e5e6",
+       He = "#fafafa",
+       ve = "#eaeaeb",
+       me = "#526fff",
+       Oe = ak.j.theme({
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L156-L184` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L654-L655) · [Before (L156-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L156-L184)

```diff
-         directoryExists: NZ("directoryExists", (function(fZ) {
-           return Array.from(ZZ.keys()).some((function(ZZ) {
-             return ZZ.startsWith(fZ)
-           }))
-         })),
-         exit: function() {
-           return rZ("exit")
-         },
-         fileExists: NZ("fileExists", (function(fZ) {
-           return ZZ.has(fZ) || ZZ.has(IZ(fZ))
-         })),
-         getCurrentDirectory: function() {
-           return "/"
-         },
-         getDirectories: function() {
-           return []
- ... (13 more removed lines; see GitHub link above)
+         ".cm-content": {
+           caretColor: me
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L186-L189` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L657-L658) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L186-L189)

```diff
-         newLine: "\n",
-         useCaseSensitiveFileNames: !0,
-         write: function() {
-           return rZ("write")
+         ".cm-cursor, .cm-dropCursor": {
+           borderLeftColor: me
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L191-L192` → after: `L660-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L660-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L660-L661) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L191-L192)

```diff
-         writeFile: function(fZ, QZ) {
-           ZZ.set(fZ, QZ)
+         "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
+           backgroundColor: "#d7d8de"
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L194-L195` → after: `L663-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L663-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L663-L918) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L194-L195)

```diff
-         deleteFile: function(fZ) {
-           ZZ.delete(fZ)
+         ".cm-panels": {
+           backgroundColor: "#f0f0f1",
+           color: se
+         },
+         ".cm-panels.cm-panels-top": {
+           borderBottom: "2px solid #d4d4d6"
+         },
+         ".cm-panels.cm-panels-bottom": {
+           borderTop: "2px solid #d4d4d6"
+         },
+         ".cm-searchMatch": {
+           backgroundColor: "#72a1ff40",
+           outline: "1px solid #457dff"
+         },
+         ".cm-searchMatch.cm-searchMatch-selected": {
+           backgroundColor: "#6199ff2f"
+ ... (240 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L201` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L987) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L201)

```diff
-       var sZ = new Map;
+       const Xk = (0, de.l)(kk.kind);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L203-L211` → after: `L989-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L989-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L989-L1195) · [Before (L203-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L203-L211)

```diff
-         compilerHost: aZ({}, ZZ, {
-           getCanonicalFileName: function(ZZ) {
-             return ZZ
-           },
-           getDefaultLibFileName: function() {
-             return "/" + QZ.getDefaultLibFileName(fZ)
-           },
-           getNewLine: function() {
-             return ZZ.newLine
+         line: ek,
+         kind: Xk ? "error" : "log",
+         anchor: Ck,
+         ...void 0 !== kk.callback ? {
+           callback: kk.callback
+         } : {},
+         text: Xk ? (0, SC.e)(kk.text).text : kk.text,
+         raw: kk.text,
+         count: kk.count,
+         lastAt: kk.lastAt,
+         emptyValue: Xk && /\b(?:undefined|null)\b/.test(kk.text),
+         entryIds: [kk.id]
+       }
+     }
+ 
+     function JC(kk) {
+ ... (191 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L213-L215` → after: `L1197-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1197-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L1197-L1227) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L213-L215)

```diff
-           getSourceFile: function(aZ, GZ) {
-             var pZ, yZ;
-             return sZ.get(aZ) || (yZ = QZ.createSourceFile(aZ, ZZ.readFile(aZ), null != (pZ = null != GZ ? GZ : fZ.target) ? pZ : gZ(QZ).target, !1), sZ.set(yZ.fileName, yZ), yZ)
+           update(ek, Ck) {
+             let Xk = ek;
+             Ck.docChanged && (Xk = {
+               ...Xk,
+               changes: Xk.changes.compose(Ck.changes)
+             });
+             for (const kk of Ck.effects)
+               if (kk.is(lC)) {
+                 const {
+                   runKey: ek,
+                   notes: Sk
+                 } = kk.value, Tk = ek !== Xk.runKey;
+                 Tk && null !== Xk.runKey && (Xk = {
+                   ...Xk,
+                   ran: Ck.state.doc,
+                   changes: Zk.ChangeSet.empty(Ck.state.doc.length),
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L217-L219` → after: `L1229-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1229-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L1229-L1239) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L217-L219)

```diff
-           useCaseSensitiveFileNames: function() {
-             return ZZ.useCaseSensitiveFileNames
-           }
+           provide: kk => ak.jb.compute([kk], (ek => {
+             const {
+               openLine: Ck,
+               placed: Xk
+             } = ek.field(kk), Sk = Xk.find((kk => kk.line === Ck));
+             return Sk ? {
+               pos: ek.doc.line(Sk.lineNow).to,
+               above: !1,
+               create: ik(Sk.line)
+             } : null
+           }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L221-L223` → after: `L1241-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1241-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L1241-L1330) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L221-L223)

```diff
-         updateFile: function(fZ) {
-           var QZ = sZ.has(fZ.fileName);
-           return ZZ.writeFile(fZ.fileName, fZ.text), sZ.set(fZ.fileName, fZ), QZ
+         wk = new Map;
+ 
+       function ik(kk) {
+         let ek = wk.get(kk);
+         return ek || (ek = ek => {
+           const Ck = new AC((() => {
+               ek.dispatch({
+                 effects: pC.of(null)
+               })
+             })),
+             Xk = ek => {
+               const Xk = ek.field(Tk).placed.find((ek => ek.line === kk));
+               Xk && Ck.show(Xk)
+             };
+           return Xk(ek.state), {
+             dom: Ck.dom,
+ ... (74 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L225-L227` → after: `L1332-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L1332-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/362.js#L1332-L1529) · [Before (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/362.js#L225-L227)

```diff
-         deleteFile: function(fZ) {
-           var QZ = sZ.has(fZ.fileName);
-           return sZ.delete(fZ.fileName), ZZ.deleteFile(fZ.fileName), QZ
+         initialSpacer: () => new aC(null),
+         domEventHandlers: {
+           mousedown: (kk, ek, Ck) => {
+             const Xk = ((kk, ek) => {
+               const {
+                 placed: Ck,
+                 openLine: Xk
+               } = kk.state.field(Tk), Sk = Ck.find((kk => kk.lineNow === ek));
+               return !!Sk && (kk.dispatch({
+                 effects: pC.of(Xk === Sk.line ? null : Sk.line)
+               }), !0)
+             })(kk, kk.state.doc.lineAt(ek.from).number);
+             return Xk && Ck.preventDefault(), Xk
+           }
+         }
+       })]
+ ... (182 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (733 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L2269` → after: `L4-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L79) · [Before (L4-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L2269)

```diff
-   55206: (ZZ, fZ, QZ) => {
-     var aZ = "/index.js",
-       sZ = {};
-     (ZZ => {
-       var fZ = Object.defineProperty,
-         sZ = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ZZ, QZ) => {
-           for (var aZ in QZ) fZ(ZZ, aZ, {
-             get: QZ[aZ],
-             enumerable: !0
-           })
-         }),
-         GZ = {};
-       sZ(GZ, {
-         ANONYMOUS: () => l8,
-         AccessFlags: () => IG,
-         AssertionLevel: () => JQ,
- ... (2250 more removed lines; see GitHub link above)
+   55360: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => Me,
+       g: () => pe,
+       k: () => ce,
+       n: () => Gk,
+       q: () => je,
+       u: () => Vk,
+       y: () => ue
+     });
+     var Xk = Ck(55367),
+       Sk = Ck(55372),
+       Tk = Ck(55392);
+     class wk {
+       constructor(kk, ek, Ck, Xk) {
+         this.state = kk, this.pos = ek, this.explicit = Ck, this.view = Xk, this.abortListeners = [], this.abortOnDocChange = !1
+ ... (60 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2272-L2277` → after: `L83-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L83-L89) · [Before (L2272-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2272-L2277)

```diff
-       function CZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (aZ) return aZ
-           }
+     function Vk(kk, ek) {
+       return Ck => {
+         for (let ek = (0, Tk.bb)(Ck.state).resolveInner(Ck.pos, -1); ek; ek = ek.parent) {
+           if (kk.indexOf(ek.name) > -1) return null;
+           if (ek.type.isTop) break
+         }
+         return ek(Ck)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2279-L2284` → after: `L91-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L91-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L91-L127) · [Before (L2279-L2284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2279-L2284)

```diff
- 
-       function KZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = ZZ.length - 1; QZ >= 0; QZ--) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (aZ) return aZ
+     }
+     class Yk {
+       constructor(kk, ek, Ck, Xk) {
+         this.completion = kk, this.source = ek, this.match = Ck, this.score = Xk
+       }
+     }
+ 
+     function dk(kk) {
+       return kk.selection.main.from
+     }
+ 
+     function uk(kk, ek) {
+       var Ck;
+       let {
+         source: Xk
+       } = kk, Sk = ek && "^" != Xk[0], Tk = "$" != Xk[Xk.length - 1];
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2286-L2292` → after: `L129-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L129-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L129-L176) · [Before (L2286-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2286-L2292)

```diff
-       }
- 
-       function vZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = fZ(ZZ[QZ], QZ);
-             if (void 0 !== aZ) return aZ
+         })),
+         scrollIntoView: !0,
+         userEvent: "input.complete"
+       }
+     }
+     const Jk = new WeakMap;
+ 
+     function Pk(kk) {
+       if (!Array.isArray(kk)) return kk;
+       let ek = Jk.get(kk);
+       return ek || Jk.set(kk, ek = Gk(kk)), ek
+     }
+     const xk = Xk.C.define(),
+       ck = Xk.C.define();
+     class Ak {
+       constructor(kk) {
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2294-L2299` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L178) · [Before (L2294-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2294-L2299)

```diff
-       }
- 
-       function uZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           if (void 0 !== ZZ) return ZZ
+           return this.ret(wk, [0, Tk])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2301-L2345` → after: `L180-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L180-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L180-L187) · [Before (L2301-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2301-L2345)

```diff
-       }
- 
-       function qZ(ZZ, fZ, QZ) {
-         let aZ = QZ;
-         if (ZZ) {
-           let QZ = 0;
-           for (const sZ of ZZ) aZ = fZ(aZ, sZ, QZ), QZ++
-         }
-         return aZ
-       }
- 
-       function zZ(ZZ, fZ, QZ) {
-         const aZ = [];
-         oa.assertEqual(ZZ.length, fZ.length);
-         for (let sZ = 0; sZ < ZZ.length; sZ++) aZ.push(QZ(ZZ[sZ], fZ[sZ], sZ));
-         return aZ
- ... (29 more removed lines; see GitHub link above)
+         let ik = kk.indexOf(this.pattern);
+         if (0 == ik) return this.ret(kk.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
+         let Gk = ek.length,
+           Vk = 0;
+         if (ik < 0) {
+           for (let Tk = 0, wk = Math.min(kk.length, 200); Tk < wk && Vk < Gk;) {
+             let wk = (0, Xk.N)(kk, Tk);
+             wk != ek[Vk] && wk != Ck[Vk] || (Sk[Vk++] = Tk), Tk += (0, Xk.Q)(wk)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2349-L2361` → after: `L259-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L259-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L259-L261) · [Before (L2349-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2349-L2361)

```diff
-       function cZ(ZZ, fZ, QZ) {
-         if (void 0 === ZZ) return -1;
-         for (let aZ = QZ ?? 0; aZ < ZZ.length; aZ++)
-           if (fZ(ZZ[aZ], aZ)) return aZ;
-         return -1
-       }
- 
-       function bZ(ZZ, fZ, QZ) {
-         if (void 0 === ZZ) return -1;
-         for (let aZ = QZ ?? ZZ.length - 1; aZ >= 0; aZ--)
-           if (fZ(ZZ[aZ], aZ)) return aZ;
-         return -1
-       }
+     function Rk(kk, ek) {
+       return kk ? ek ? kk + " " + ek : kk : ek
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2363-L2368` → after: `L263-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L263-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L263-L365) · [Before (L2363-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2363-L2368)

```diff
-       function AZ(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++)
-             if (QZ(ZZ[aZ], fZ)) return !0;
-         return !1
+     function lk(kk, ek, Ck, Xk, Tk, wk) {
+       let ik, Gk, Vk = kk.textDirection == Sk.f.RTL,
+         Yk = Vk,
+         dk = !1,
+         uk = "top",
+         Kk = ek.left - Tk.left,
+         Qk = Tk.right - ek.right,
+         Jk = Xk.right - Xk.left,
+         Pk = Xk.bottom - Xk.top;
+       if (Yk && Kk < Math.min(Jk, Qk) ? Yk = !1 : !Yk && Qk < Math.min(Jk, Kk) && (Yk = !0), Jk <= (Yk ? Kk : Qk)) ik = Math.max(Tk.top, Math.min(Ck.top, Tk.bottom - Pk)) - ek.top, Gk = Math.min(400, Yk ? Kk : Qk);
+       else {
+         dk = !0, Gk = Math.min(400, (Vk ? ek.right : Tk.right - ek.left) - 30);
+         let kk = Tk.bottom - ek.bottom;
+         kk >= Pk || kk > ek.top ? ik = Ck.bottom - ek.top : (uk = "bottom", ik = ek.bottom - Ck.top)
+       }
+       return {
+ ... (87 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2370-L2374` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L367-L368) · [Before (L2370-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2370-L2374)

```diff
- 
-       function WZ(ZZ, fZ, QZ) {
-         for (let aZ = QZ ?? 0; aZ < ZZ.length; aZ++)
-           if (AZ(fZ, ZZ.charCodeAt(aZ))) return aZ;
-         return -1
+       mount() {
+         this.updateSel()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2376-L2383` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L370-L373) · [Before (L2376-L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2376-L2383)

```diff
- 
-       function SZ(ZZ, fZ) {
-         let QZ = 0;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             fZ(ZZ[aZ], aZ) && QZ++
-           }
-         return QZ
+       showOptions(kk, ek) {
+         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(kk, ek, this.range)), this.list.addEventListener("scroll", (() => {
+           this.info && this.view.requestMeasure(this.placeInfoReq)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2385-L2398` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L375-L385) · [Before (L2385-L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2385-L2398)

```diff
- 
-       function LZ(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           const QZ = ZZ.length;
-           let aZ = 0;
-           for (; aZ < QZ && fZ(ZZ[aZ]);) aZ++;
-           if (aZ < QZ) {
-             const sZ = ZZ.slice(0, aZ);
-             for (aZ++; aZ < QZ;) {
-               const QZ = ZZ[aZ];
-               fZ(QZ) && sZ.push(QZ), aZ++
-             }
-             return sZ
-           }
+       update(kk) {
+         var ek;
+         let Ck = kk.state.field(this.stateField),
+           Xk = kk.startState.field(this.stateField);
+         if (this.updateTooltipClass(kk.state), Ck != Xk) {
+           let {
+             options: Sk,
+             selected: Tk,
+             disabled: wk
+           } = Ck.open;
+           Xk.open && Xk.open.options == Sk || (this.range = nk(Sk.length, Tk, kk.state.facet(Uk).maxRenderedOptions), this.showOptions(Sk, Ck.id)), this.updateSel(), wk != (null === (ek = Xk.open) || void 0 === ek ? void 0 : ek.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2402-L2406` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L388-L394) · [Before (L2402-L2406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2402-L2406)

```diff
- 
-       function eZ(ZZ, fZ) {
-         let QZ = 0;
-         for (let aZ = 0; aZ < ZZ.length; aZ++) fZ(ZZ[aZ], aZ, ZZ) && (ZZ[QZ] = ZZ[aZ], QZ++);
-         ZZ.length = QZ
+       updateTooltipClass(kk) {
+         let ek = this.tooltipClass(kk);
+         if (ek != this.currentClass) {
+           for (let kk of this.currentClass.split(" ")) kk && this.dom.classList.remove(kk);
+           for (let kk of ek.split(" ")) kk && this.dom.classList.add(kk);
+           this.currentClass = ek
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2408-L2410` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L396-L397) · [Before (L2408-L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2408-L2410)

```diff
- 
-       function MZ(ZZ) {
-         ZZ.length = 0
+       positioned(kk) {
+         this.space = kk, this.info && this.view.requestMeasure(this.placeInfoReq)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2412-L2417` → after: `L399-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L399-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L399-L416) · [Before (L2412-L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2412-L2417)

```diff
- 
-       function XZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ) {
-           QZ = [];
-           for (let aZ = 0; aZ < ZZ.length; aZ++) QZ.push(fZ(ZZ[aZ], aZ))
+       updateSel() {
+         let kk = this.view.state.field(this.stateField),
+           ek = kk.open;
+         (ek.selected > -1 && ek.selected < this.range.from || ek.selected >= this.range.to) && (this.range = nk(ek.options.length, ek.selected, this.view.state.facet(Uk).maxRenderedOptions), this.showOptions(ek.options, kk.id));
+         let Ck = this.updateSelectedOption(ek.selected);
+         if (Ck) {
+           this.destroyInfo();
+           let {
+             completion: Xk
+           } = ek.options[ek.selected], {
+             info: Tk
+           } = Xk;
+           if (!Tk) return;
+           let wk = "string" === typeof Tk ? document.createTextNode(Tk) : Tk(Xk);
+           if (!wk) return;
+           "then" in wk ? wk.then((ek => {
+ ... (2 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2421-L2435` → after: `L419-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L419-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L419-L455) · [Before (L2421-L2435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2421-L2435)

```diff
- 
-       function* dZ(ZZ, fZ) {
-         for (const QZ of ZZ) yield fZ(QZ)
-       }
- 
-       function EZ(ZZ, fZ) {
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = ZZ[QZ],
-               sZ = fZ(aZ, QZ);
-             if (aZ !== sZ) {
-               const aZ = ZZ.slice(0, QZ);
-               for (aZ.push(sZ), QZ++; QZ < ZZ.length; QZ++) aZ.push(fZ(ZZ[QZ], QZ));
-               return aZ
-             }
+       addInfoPane(kk, ek) {
+         this.destroyInfo();
+         let Ck = this.info = document.createElement("div");
+         if (Ck.className = "cm-tooltip cm-completionInfo", Ck.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != kk.nodeType) Ck.appendChild(kk), this.infoDestroy = null;
+         else {
+           let {
+             dom: ek,
+             destroy: Xk
+           } = kk;
+           Ck.appendChild(ek), this.infoDestroy = Xk || null
+         }
+         this.dom.appendChild(Ck), this.view.requestMeasure(this.placeInfoReq)
+       }
+       updateSelectedOption(kk) {
+         let ek = null;
+         for (let Ck = this.list.firstChild, Xk = this.range.from; Ck; Ck = Ck.nextSibling, Xk++) "LI" == Ck.nodeName && Ck.id ? Xk == kk ? Ck.hasAttribute("aria-selected") || (Ck.setAttribute("aria-selected", "true"), ek = Ck) : Ck.hasAttribute("aria-selected") && (Ck.removeAttri … [truncated]
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2446` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L458) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2446)

```diff
-         return fZ
+         return Xk.top > Math.min(Sk.bottom, ek.bottom) - 10 || Xk.bottom < Math.max(Sk.top, ek.top) + 10 ? null : this.view.state.facet(Uk).positionInfo(this.view, ek, Xk, Ck, Sk, this.dom)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2448-L2456` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L460-L461) · [Before (L2448-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2448-L2456)

```diff
- 
-       function iZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             sZ && (QZ = sQ(sZ) ? gf(QZ, sZ) : yf(QZ, sZ))
-           }
-         return QZ ?? NZ
+       placeInfo(kk) {
+         this.info && (kk ? (kk.style && (this.info.style.cssText = kk.style), this.info.className = "cm-tooltip cm-completionInfo " + (kk.class || "")) : this.info.style.cssText = "top: -1e6px")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2458-L2464` → after: `L463-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L463-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L463-L482) · [Before (L2458-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2458-L2464)

```diff
- 
-       function HZ(ZZ, fZ) {
-         const QZ = [];
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             sZ && (sQ(sZ) ? gf(QZ, sZ) : QZ.push(sZ))
+       createListBox(kk, ek, Ck) {
+         const Xk = document.createElement("ul");
+         Xk.id = ek, Xk.setAttribute("role", "listbox"), Xk.setAttribute("aria-expanded", "true"), Xk.setAttribute("aria-label", this.view.state.phrase("Completions")), Xk.addEventListener("mousedown", (kk => {
+           kk.target == Xk && kk.preventDefault()
+         }));
+         let Sk = null;
+         for (let Tk = Ck.from; Tk < Ck.to; Tk++) {
+           let {
+             completion: wk,
+             match: ik
+           } = kk[Tk], {
+             section: Gk
+           } = wk;
+           if (Gk) {
+             let kk = "string" == typeof Gk ? Gk : Gk.name;
+             if (kk != Sk && (Tk > Ck.from || 0 == Ck.from))
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2466-L2482` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L484-L490) · [Before (L2466-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2466-L2482)

```diff
-         return QZ
-       }
- 
-       function* PZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           ZZ && (yield* ZZ)
-         }
-       }
- 
-       function UZ(ZZ, fZ) {
-         let QZ;
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = ZZ[aZ],
-               GZ = fZ(sZ, aZ);
- ... (1 more removed lines; see GitHub link above)
+           const Vk = Xk.appendChild(document.createElement("li"));
+           Vk.id = ek + "-" + Tk, Vk.setAttribute("role", "option");
+           let Yk = this.optionClass(wk);
+           Yk && (Vk.className = Yk);
+           for (let kk of this.optionContent) {
+             let ek = kk(wk, this.view.state, this.view, ik);
+             ek && Vk.appendChild(ek)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2494` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L493) · [Before (L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2494)

```diff
-         return QZ
+         return Ck.from && Xk.classList.add("cm-completionListIncompleteTop"), Ck.to < kk.length && Xk.classList.add("cm-completionListIncompleteBottom"), Xk
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2496-L2504` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L495-L496) · [Before (L2496-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2496-L2504)

```diff
- 
-       function VZ(ZZ, fZ) {
-         const QZ = [];
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = fZ(ZZ[aZ], aZ);
-             void 0 !== sZ && QZ.push(sZ)
-           }
-         return QZ
+       destroyInfo() {
+         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2506-L2511` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L498-L499) · [Before (L2506-L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2506-L2511)

```diff
- 
-       function* DZ(ZZ, fZ) {
-         for (const QZ of ZZ) {
-           const ZZ = fZ(QZ);
-           void 0 !== ZZ && (yield ZZ)
-         }
+       destroy() {
+         this.destroyInfo()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2514-L2518` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L503-L505) · [Before (L2514-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2514-L2518)

```diff
-       function YZ(ZZ, fZ, QZ) {
-         if (ZZ.has(fZ)) return ZZ.get(fZ);
-         const aZ = QZ();
-         return ZZ.set(fZ, aZ), aZ
-       }
+     function Zk(kk, ek) {
+       return Ck => new fk(Ck, kk, ek)
+     }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2520-L2521` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L507-L512) · [Before (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2520-L2521)

```diff
-       function OZ(ZZ, fZ) {
-         return !ZZ.has(fZ) && (ZZ.add(fZ), !0)
+     function ak(kk) {
+       return 100 * (kk.boost || 0) + (kk.apply ? 10 : 0) + (kk.info ? 5 : 0) + (kk.type ? 1 : 0)
+     }
+     class qk {
+       constructor(kk, ek, Ck, Xk, Sk, Tk) {
+         this.options = kk, this.attrs = ek, this.tooltip = Ck, this.timestamp = Xk, this.selected = Sk, this.disabled = Tk
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2523-L2525` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L514-L515) · [Before (L2523-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2523-L2525)

```diff
- 
-       function* FZ(ZZ) {
-         yield ZZ
+       setSelected(kk, ek) {
+         return kk == this.selected || kk >= this.options.length ? this : new qk(this.options, jk(ek, kk), this.tooltip, this.timestamp, kk, this.disabled)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2527-L2543` → after: `L517-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L517-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L517-L566) · [Before (L2527-L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2527-L2543)

```diff
- 
-       function TZ(ZZ, fZ, QZ) {
-         let aZ;
-         if (void 0 !== ZZ) {
-           aZ = [];
-           const sZ = ZZ.length;
-           let GZ, pZ, yZ = 0,
-             rZ = 0;
-           for (; yZ < sZ;) {
-             for (; rZ < sZ;) {
-               if (pZ = fZ(ZZ[rZ], rZ), 0 === rZ) GZ = pZ;
-               else if (pZ !== GZ) break;
-               rZ++
-             }
-             if (yZ < rZ) {
-               const fZ = QZ(ZZ.slice(yZ, rZ), GZ, yZ, rZ);
- ... (1 more removed lines; see GitHub link above)
+       static build(kk, ek, Ck, Xk, Sk, Tk) {
+         if (Xk && !Tk && kk.some((kk => kk.isPending))) return Xk.setDisabled();
+         let wk = function(kk, ek) {
+           let Ck = [],
+             Xk = null,
+             Sk = null,
+             Tk = kk => {
+               Ck.push(kk);
+               let {
+                 section: ek
+               } = kk.completion;
+               if (ek) {
+                 Xk || (Xk = []);
+                 let kk = "string" == typeof ek ? ek : ek.name;
+                 Xk.some((ek => ek.name == kk)) || Xk.push("string" == typeof ek ? {
+                   name: kk
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2548` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L588-L592) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2548)

```diff
-         return aZ
+         return new qk(wk, jk(Ck, ik), {
+           pos: kk.reduce(((kk, ek) => ek.hasResult() ? Math.min(kk, ek.from) : kk), 1e8),
+           create: tk,
+           above: Sk.aboveCursor
+         }, Xk ? Xk.timestamp : Date.now(), ik, !1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2550-L2557` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L594-L598) · [Before (L2550-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2550-L2557)

```diff
- 
-       function RZ(ZZ, fZ) {
-         if (void 0 === ZZ) return;
-         const QZ = new Map;
-         return ZZ.forEach(((ZZ, aZ) => {
-           const [sZ, GZ] = fZ(aZ, ZZ);
-           QZ.set(sZ, GZ)
-         })), QZ
+       map(kk) {
+         return new qk(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: kk.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2559-L2566` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L600-L601) · [Before (L2559-L2566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2559-L2566)

```diff
- 
-       function mZ(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           if (void 0 === fZ) return ZZ.length > 0;
-           for (let QZ = 0; QZ < ZZ.length; QZ++)
-             if (fZ(ZZ[QZ])) return !0
-         }
-         return !1
+       setDisabled() {
+         return new qk(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2568-L2572` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L603-L606) · [Before (L2568-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2568-L2572)

```diff
- 
-       function lZ(ZZ, fZ, QZ) {
-         let aZ;
-         for (let sZ = 0; sZ < ZZ.length; sZ++) fZ(ZZ[sZ]) ? aZ = void 0 === aZ ? sZ : aZ : void 0 !== aZ && (QZ(aZ, sZ), aZ = void 0);
-         void 0 !== aZ && QZ(aZ, ZZ.length)
+     }
+     class bk {
+       constructor(kk, ek, Ck) {
+         this.active = kk, this.id = ek, this.open = Ck
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2574-L2576` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L608-L609) · [Before (L2574-L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2574-L2576)

```diff
- 
-       function xZ(ZZ, fZ) {
-         return void 0 === fZ || 0 === fZ.length ? ZZ : void 0 === ZZ || 0 === ZZ.length ? fZ : [...ZZ, ...fZ]
+       static start() {
+         return new bk(Lk, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2579` → after: `L644-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L644-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L644-L681) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2579)

```diff
-       function wZ(ZZ, fZ) {
+     function jk(kk, ek) {
+       let Ck = {
+         "aria-autocomplete": "list",
+         "aria-haspopup": "listbox",
+         "aria-controls": kk
+       };
+       return ek > -1 && (Ck["aria-activedescendant"] = kk + "-" + ek), Ck
+     }
+     const Lk = [];
+ 
+     function zk(kk, ek) {
+       if (kk.isUserEvent("input.complete")) {
+         let Ck = kk.annotation(Kk);
+         if (Ck && ek.activateOnCompletion(Ck)) return 12
+       }
+       let Ck = kk.isUserEvent("input.type");
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2582-L2584` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L684-L685) · [Before (L2582-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2582-L2584)

```diff
- 
-       function jZ(ZZ) {
-         return ZZ.map(wZ)
+       updateFor(kk, ek) {
+         return this.map(kk.changes)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2586-L2599` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L687-L688) · [Before (L2586-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2586-L2599)

```diff
- 
-       function BZ(ZZ, fZ, QZ) {
-         const aZ = jZ(ZZ);
-         ! function(ZZ, fZ, QZ) {
-           fZ.sort(((fZ, aZ) => QZ(ZZ[fZ], ZZ[aZ]) || SQ(fZ, aZ)))
-         }(ZZ, aZ, QZ);
-         let sZ = ZZ[aZ[0]];
-         const GZ = [aZ[0]];
-         for (let pZ = 1; pZ < aZ.length; pZ++) {
-           const QZ = aZ[pZ],
-             yZ = ZZ[QZ];
-           fZ(sZ, yZ) || (GZ.push(QZ), sZ = yZ)
-         }
-         return GZ.sort(), GZ.map((fZ => ZZ[fZ]))
+       map(kk) {
+         return this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2601-L2607` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L690-L691) · [Before (L2601-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2601-L2607)

```diff
- 
-       function Zf(ZZ, fZ, QZ) {
-         return 0 === ZZ.length ? [] : 1 === ZZ.length ? ZZ.slice() : QZ ? BZ(ZZ, fZ, QZ) : function(ZZ, fZ) {
-           const QZ = [];
-           for (let aZ = 0; aZ < ZZ.length; aZ++) If(QZ, ZZ[aZ], fZ);
-           return QZ
-         }(ZZ, fZ)
+       touches(kk) {
+         return kk.changes.touchesRange(dk(kk.state))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2609-L2611` → after: `L693-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L693-L696) · [Before (L2609-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2609-L2611)

```diff
- 
-       function ff() {
-         return []
+     }
+     class Dk extends hk {
+       constructor(kk, ek, Ck, Xk, Sk, Tk) {
+         super(kk, 3, ek), this.limit = Ck, this.result = Xk, this.from = Sk, this.to = Tk
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2613-L2625` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L698-L699) · [Before (L2613-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2613-L2625)

```diff
- 
-       function Qf(ZZ, fZ, QZ, aZ, sZ) {
-         if (0 === ZZ.length) return ZZ.push(fZ), !0;
-         const GZ = ef(ZZ, fZ, vQ, QZ);
-         if (GZ < 0) {
-           if (aZ && !sZ) {
-             const QZ = ~GZ;
-             if (QZ > 0 && aZ(fZ, ZZ[QZ - 1])) return !1;
-             if (QZ < ZZ.length && aZ(fZ, ZZ[QZ])) return ZZ.splice(QZ, 1, fZ), !0
-           }
-           return ZZ.splice(~GZ, 0, fZ), !0
-         }
-         return !!sZ && (ZZ.splice(GZ, 0, fZ), !0)
+       hasResult() {
+         return !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2628-L2640` → after: `L734-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L734-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L734-L836) · [Before (L2628-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2628-L2640)

```diff
-       function af(ZZ, fZ, QZ) {
-         return function(ZZ, fZ) {
-           if (0 === ZZ.length) return NZ;
-           let QZ = ZZ[0];
-           const aZ = [QZ];
-           for (let sZ = 1; sZ < ZZ.length; sZ++) {
-             const GZ = ZZ[sZ];
-             switch (fZ(GZ, QZ)) {
-               case !0:
-               case 0:
-                 continue;
-               case -1:
-                 return oa.fail("Array is unsorted.")
+     function Ik(kk, ek) {
+       const Ck = ek.completion.apply || ek.completion.label;
+       let Xk = kk.state.field(sk).active.find((kk => kk.source == ek.source));
+       return Xk instanceof Dk && ("string" == typeof Ck ? kk.dispatch({
+         ...Qk(kk.state, Ck, Xk.from, Xk.to),
+         annotations: Kk.of(ek.completion)
+       }) : Ck(kk, ek.completion, Xk.from, Xk.to), !0)
+     }
+     const tk = Zk(sk, Ik);
+ 
+     function Wk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
+       return Ck => {
+         let Xk = Ck.state.field(sk, !1);
+         if (!Xk || !Xk.open || Xk.open.disabled || Date.now() - Xk.open.timestamp < Ck.state.facet(Uk).interactionDelay) return !1;
+         let Tk, wk = 1;
+ ... (87 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2642` → after: `L838-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L838-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L838-L984) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2642)

```diff
-             aZ.push(QZ = GZ)
+             let wk = Xk.active.find((kk => kk.source == Tk.active.source));
+             if (wk && wk.isPending)
+               if (null == Tk.done) {
+                 let kk = new hk(Tk.active.source, 0);
+                 for (let ek of Tk.updates) kk = kk.update(ek, Ck);
+                 kk.isPending || ek.push(kk)
+               } else this.startQuery(wk)
+           }(ek.length || Xk.open && Xk.open.disabled) && this.view.dispatch({
+             effects: Ek.of(ek)
+           })
+         }
+       }, {
+         eventHandlers: {
+           blur(kk) {
+             let ek = this.view.state.field(sk, !1);
+             if (ek && ek.tooltip && this.view.state.facet(Uk).closeOnBlur) {
+ ... (131 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2644-L2654` → after: `L986-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L986-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L986-L1077) · [Before (L2644-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2644-L2654)

```diff
-           return aZ
-         }(Kf(ZZ, fZ), QZ ?? fZ ?? EQ)
-       }
- 
-       function sf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (void 0 === ZZ || void 0 === fZ) return ZZ === fZ;
-         if (ZZ.length !== fZ.length) return !1;
-         for (let aZ = 0; aZ < ZZ.length; aZ++)
-           if (!QZ(ZZ[aZ], fZ[aZ], aZ)) return !1;
-         return !0
+         },
+         ".cm-completionIcon-class": {
+           "&:after": {
+             content: "'\u25cb'"
+           }
+         },
+         ".cm-completionIcon-interface": {
+           "&:after": {
+             content: "'\u25cc'"
+           }
+         },
+         ".cm-completionIcon-variable": {
+           "&:after": {
+             content: "'\ud835\udc65'"
+           }
+         },
+ ... (76 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2656-L2662` → after: `L1079-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1079-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1079-L1103) · [Before (L2656-L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2656-L2662)

```diff
- 
-       function Gf(ZZ) {
-         let fZ;
-         if (void 0 !== ZZ)
-           for (let QZ = 0; QZ < ZZ.length; QZ++) {
-             const aZ = ZZ[QZ];
-             (fZ ?? !aZ) && (fZ ?? (fZ = ZZ.slice(0, QZ)), aZ && fZ.push(aZ))
+       static parse(kk) {
+         let ek, Ck = [],
+           Xk = [],
+           Sk = [];
+         for (let Tk of kk.split(/\r\n?|\n/)) {
+           for (; ek = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(Tk);) {
+             let kk = ek[1] ? +ek[1] : null,
+               wk = ek[2] || ek[3] || "",
+               ik = -1,
+               Gk = wk.replace(/\\[{}]/g, (kk => kk[1]));
+             for (let ek = 0; ek < Ck.length; ek++)(null != kk ? Ck[ek].seq == kk : Gk && Ck[ek].name == Gk) && (ik = ek);
+             if (ik < 0) {
+               let ek = 0;
+               for (; ek < Ck.length && (null == kk || null != Ck[ek].seq && Ck[ek].seq < kk);) ek++;
+               Ck.splice(ek, 0, {
+                 seq: kk,
+ ... (9 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2664` → after: `L1105-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1105-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1105-L1110) · [Before (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2664)

```diff
-         return fZ ?? ZZ
+           Tk = Tk.replace(/\\([{}])/g, ((kk, ek, Ck) => {
+             for (let Tk of Sk) Tk.line == Xk.length && Tk.from > Ck && (Tk.from--, Tk.to--);
+             return ek
+           })), Xk.push(Tk)
+         }
+         return new ke(Xk, Sk)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2666-L2679` → after: `L1112-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1112-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1112-L1120) · [Before (L2666-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2666-L2679)

```diff
- 
-       function pf(ZZ, fZ, QZ) {
-         if (!fZ || !ZZ || 0 === fZ.length || 0 === ZZ.length) return fZ;
-         const aZ = [];
-         ZZ: for (let sZ = 0, GZ = 0; GZ < fZ.length; GZ++) {
-           GZ > 0 && oa.assertGreaterThanOrEqual(QZ(fZ[GZ], fZ[GZ - 1]), 0);
-           fZ: for (const pZ = sZ; sZ < ZZ.length; sZ++) switch (sZ > pZ && oa.assertGreaterThanOrEqual(QZ(ZZ[sZ], ZZ[sZ - 1]), 0), QZ(fZ[GZ], ZZ[sZ])) {
-             case -1:
-               aZ.push(fZ[GZ]);
-               continue ZZ;
-             case 0:
-               continue ZZ;
-             case 1:
-               continue fZ
+     }
+     let ee = Sk.c.widget({
+         widget: new class extends Sk.p {
+           toDOM() {
+             let kk = document.createElement("span");
+             return kk.className = "cm-snippetFieldPosition", kk
+           }
+           ignoreEvent() {
+             return !1
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2682` → after: `L1123-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1123-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1123-L1129) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2682)

```diff
-         return aZ
+       }),
+       Ce = Sk.c.mark({
+         class: "cm-snippetField"
+       });
+     class Xe {
+       constructor(kk, ek) {
+         this.Ld = kk, this.active = ek, this.deco = Sk.c.set(kk.map((kk => (kk.from == kk.to ? ee : Ce).range(kk.from, kk.to))), !0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2684-L2686` → after: `L1131-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1131-L1138) · [Before (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2684-L2686)

```diff
- 
-       function yf(ZZ, fZ) {
-         return void 0 === fZ ? ZZ : void 0 === ZZ ? [fZ] : (ZZ.push(fZ), ZZ)
+       map(kk) {
+         let ek = [];
+         for (let Ck of this.Ld) {
+           let Xk = Ck.map(kk);
+           if (!Xk) return null;
+           ek.push(Xk)
+         }
+         return new Xe(ek, this.active)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2688-L2690` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1140-L1141) · [Before (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2688-L2690)

```diff
- 
-       function rf(ZZ, fZ) {
-         return void 0 === ZZ ? fZ : void 0 === fZ ? ZZ : sQ(ZZ) ? sQ(fZ) ? xZ(ZZ, fZ) : yf(ZZ, fZ) : sQ(fZ) ? yf(fZ, ZZ) : [ZZ, fZ]
+       selectionInsideField(kk) {
+         return kk.Ld.every((kk => this.Ld.some((ek => ek.field == this.active && ek.from <= kk.from && ek.to >= kk.to))))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2693-L2694` → after: `L1160-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1160-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1160-L1186) · [Before (L2693-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2693-L2694)

```diff
-       function Nf(ZZ, fZ) {
-         return fZ < 0 ? ZZ.length + fZ : fZ
+     function we(kk, ek) {
+       return Xk.j.create(kk.filter((kk => kk.field == ek)).map((kk => Xk.j.range(kk.from, kk.to))))
+     }
+ 
+     function ie(kk) {
+       let ek = ke.parse(kk);
+       return (kk, Ck, Sk, Tk) => {
+         let {
+           text: wk,
+           Ld: ik
+         } = ek.instantiate(kk.state, Sk), {
+           main: Gk
+         } = kk.state.selection, Vk = {
+           changes: {
+             from: Sk,
+             to: Tk == Gk.from ? Gk.to : Tk,
+ ... (11 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2697-L2701` → after: `L1190-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1190-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1190-L1272) · [Before (L2697-L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2697-L2701)

```diff
-       function gf(ZZ, fZ, QZ, aZ) {
-         if (void 0 === fZ || 0 === fZ.length) return ZZ;
-         if (void 0 === ZZ) return fZ.slice(QZ, aZ);
-         QZ = void 0 === QZ ? 0 : Nf(fZ, QZ), aZ = void 0 === aZ ? fZ.length : Nf(fZ, aZ);
-         for (let sZ = QZ; sZ < aZ && sZ < fZ.length; sZ++) void 0 !== fZ[sZ] && ZZ.push(fZ[sZ]);
+     function Ge(kk) {
+       return ek => {
+         let {
+           state: Ck,
+           dispatch: Xk
+         } = ek, Sk = Ck.field(Te, !1);
+         if (!Sk || kk < 0 && 0 == Sk.active) return !1;
+         let Tk = Sk.active + kk,
+           wk = kk > 0 && !Sk.Ld.some((ek => ek.field == Tk + kk));
+         return Xk(Ck.update({
+           selection: we(Sk.Ld, Tk),
+           effects: Se.of(wk ? null : new Xe(Sk.Ld, Tk)),
+           scrollIntoView: !0
+         })), !0
+       }
+     }
+ ... (67 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2705-L2706` → after: `L1591-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1591-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1591-L1655) · [Before (L2705-L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2705-L2706)

```diff
-       function If(ZZ, fZ, QZ) {
-         return !AZ(ZZ, fZ, QZ) && (ZZ.push(fZ), !0)
+     function Vk() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Gk, wk.of(Object.assign({
+         generatedID: Math.floor(1e9 * Math.random()).toString(36)
+       }, kk))]
+     }
+ 
+     function Yk(kk, ek) {
+       let {
+         version: Ck,
+         unconfirmed: Vk
+       } = kk.field(Gk), {
+         clientID: Yk
+       } = kk.facet(wk);
+       Ck += ek.length;
+       let dk = [],
+ ... (49 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2708-L2710` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1657-L1658) · [Before (L2708-L2710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2708-L2710)

```diff
- 
-       function Cf(ZZ, fZ, QZ) {
-         return void 0 !== ZZ ? (If(ZZ, fZ, QZ), ZZ) : [fZ]
+       get context() {
+         return this.curContext ? this.curContext.context : null
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2712-L2714` → after: `L1660-L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1660-L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1660-L1661) · [Before (L2712-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2712-L2714)

```diff
- 
-       function Kf(ZZ, fZ) {
-         return 0 === ZZ.length ? NZ : ZZ.slice().sort(fZ)
+       pushState(kk, ek) {
+         this.stack.push(this.state, ek, this.bufferBase + this.buffer.length), this.state = kk
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2716-L2718` → after: `L1663-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1663-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1663-L1714) · [Before (L2716-L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2716-L2718)

```diff
- 
-       function* vf(ZZ) {
-         for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) yield ZZ[fZ]
+       reduce(kk) {
+         var ek;
+         let Ck = kk >> 19,
+           Xk = 65535 & kk,
+           {
+             parser: Sk
+           } = this.p,
+           Tk = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
+           wk = Sk.dynamicPrecedence(Xk);
+         if (wk && (this.score += wk), 0 == Ck) return this.pushState(Sk.getGoto(this.state, Xk, !0), this.reducePos), Xk < Sk.minRepeatTerm && this.storeNode(Xk, this.reducePos, this.reducePos, Tk ? 8 : 4, !0), void this.reduceContext(Xk, this.reducePos);
+         let ik = this.stack.length - 3 * (Ck - 1) - (262144 & kk ? 6 : 0),
+           Gk = ik ? this.stack[ik - 2] : this.p.Ld[0].from,
+           Vk = this.reducePos - Gk;
+         Vk >= 2e3 && !(null === (ek = this.p.parser.nodeSet.types[Xk]) || void 0 === ek ? void 0 : ek.isAnonymous) && (Gk == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = Vk) : this.p.lastBigReductionSize < Vk && (this.p.bigReductionCou … [truncated]
+         let Yk = ik ? this.stack[ik - 1] : 0,
+           dk = this.bufferBase + this.buffer.length - Yk;
+ ... (36 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2720-L2724` → after: `L1716-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1716-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1716-L1769) · [Before (L2720-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2720-L2724)

```diff
- 
-       function uf(ZZ, fZ, QZ, aZ) {
-         for (; QZ < aZ;) {
-           if (ZZ[QZ] !== fZ[QZ]) return !1;
-           QZ++
+       shift(kk, ek, Ck, Xk) {
+         if (131072 & kk) this.pushState(65535 & kk, this.pos);
+         else if (0 == (262144 & kk)) {
+           let Sk = kk,
+             {
+               parser: Tk
+             } = this.p;
+           this.pos = Xk;
+           let wk = Tk.stateFlag(Sk, 1);
+           !wk && (Xk > Ck || ek <= Tk.maxNode) && (this.reducePos = Xk), this.pushState(Sk, wk ? Ck : Math.min(Ck, this.reducePos)), this.shiftContext(ek, Ck), ek <= Tk.maxNode && this.buffer.push(ek, Ck, Xk, 4)
+         } else this.pos = Xk, this.shiftContext(ek, Ck), ek <= this.p.parser.maxNode && this.buffer.push(ek, Ck, Xk, 4)
+       }
+       apply(kk, ek, Ck, Xk) {
+         65536 & kk ? this.reduce(kk) : this.shift(kk, ek, Ck, Xk)
+       }
+       useNode(kk, ek) {
+ ... (38 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2726` → after: `L1771-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1771-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1771-L1778) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2726)

```diff
-         return !0
+         let Ck = [];
+         for (let Xk = 0; Xk < ek.length && Ck.length < 4; Xk += 2) {
+           let kk = ek[Xk + 1];
+           if (kk == this.state) continue;
+           let Sk = this.split();
+           Sk.pushState(kk, this.pos), Sk.storeNode(0, Sk.pos, Sk.pos, 4, !0), Sk.shiftContext(ek[Xk], this.pos), Sk.reducePos = this.pos, Sk.score -= 200, Ck.push(Sk)
+         }
+         return Ck
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2728-L2733` → after: `L1780-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1780-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1780-L1796) · [Before (L2728-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2728-L2733)

```diff
-       var qf = Array.prototype.at ? (ZZ, fZ) => null == ZZ ? void 0 : ZZ.at(fZ) : (ZZ, fZ) => {
-         if (void 0 !== ZZ && (fZ = Nf(ZZ, fZ)) < ZZ.length) return ZZ[fZ]
-       };
- 
-       function zf(ZZ) {
-         return void 0 === ZZ || 0 === ZZ.length ? void 0 : ZZ[0]
+       forceReduce() {
+         let {
+           parser: kk
+         } = this.p, ek = kk.stateSlot(this.state, 5);
+         if (0 == (65536 & ek)) return !1;
+         if (!kk.validAction(this.state, ek)) {
+           let Ck = ek >> 19,
+             Xk = 65535 & ek,
+             Sk = this.stack.length - 3 * Ck;
+           if (Sk < 0 || kk.getGoto(this.stack[Sk], Xk, !1) < 0) {
+             let kk = this.findForcedReduction();
+             if (null == kk) return !1;
+             ek = kk
+           }
+           this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2735-L2738` → after: `L1798-L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1798-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1798-L1817) · [Before (L2735-L2738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2735-L2738)

```diff
- 
-       function hf(ZZ) {
-         if (void 0 !== ZZ)
-           for (const fZ of ZZ) return fZ
+       findForcedReduction() {
+         let {
+           parser: kk
+         } = this.p, ek = [], Ck = (Xk, Sk) => {
+           if (!ek.includes(Xk)) return ek.push(Xk), kk.allActions(Xk, (ek => {
+             if (393216 & ek);
+             else if (65536 & ek) {
+               let Ck = (ek >> 19) - Sk;
+               if (Ck > 1) {
+                 let Xk = 65535 & ek,
+                   Sk = this.stack.length - 3 * Ck;
+                 if (Sk >= 0 && kk.getGoto(this.stack[Sk], Xk, !1) >= 0) return Ck << 19 | 65536 | Xk
+               }
+             } else {
+               let kk = Ck(ek, Sk + 1);
+               if (null != kk) return kk
+ ... (4 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2740-L2742` → after: `L1819-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1819-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1819-L1824) · [Before (L2740-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2740-L2742)

```diff
- 
-       function of(ZZ) {
-         return oa.assert(0 !== ZZ.length), ZZ[0]
+       forceAll() {
+         for (; !this.p.parser.stateFlag(this.state, 2);)
+           if (!this.forceReduce()) {
+             this.storeNode(0, this.pos, this.pos, 4, !0);
+             break
+           } return this
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2744-L2747` → after: `L1826-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1826-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1826-L1831) · [Before (L2744-L2747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2744-L2747)

```diff
- 
-       function nf(ZZ) {
-         for (const fZ of ZZ) return fZ;
-         oa.fail("iterator is empty")
+       get deadEnd() {
+         if (3 != this.stack.length) return !1;
+         let {
+           parser: kk
+         } = this.p;
+         return 65535 == kk.data[kk.stateSlot(this.state, 1)] && !kk.stateSlot(this.state, 4)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2749-L2751` → after: `L1833-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1833-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1833-L1834) · [Before (L2749-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2749-L2751)

```diff
- 
-       function Jf(ZZ) {
-         return void 0 === ZZ || 0 === ZZ.length ? void 0 : ZZ[ZZ.length - 1]
+       restart() {
+         this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2753-L2755` → after: `L1836-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1836-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1836-L1840) · [Before (L2753-L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2753-L2755)

```diff
- 
-       function bf(ZZ) {
-         return oa.assert(0 !== ZZ.length), ZZ[ZZ.length - 1]
+       sameState(kk) {
+         if (this.state != kk.state || this.stack.length != kk.stack.length) return !1;
+         for (let ek = 0; ek < this.stack.length; ek += 3)
+           if (this.stack[ek] != kk.stack[ek]) return !1;
+         return !0
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2757-L2759` → after: `L1842-L1843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1842-L1843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1842-L1843) · [Before (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2757-L2759)

```diff
- 
-       function Af(ZZ) {
-         return void 0 !== ZZ && 1 === ZZ.length ? ZZ[0] : void 0
+       get parser() {
+         return this.p.parser
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2761-L2763` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1845-L1846) · [Before (L2761-L2763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2761-L2763)

```diff
- 
-       function Wf(ZZ) {
-         return oa.checkDefined(Af(ZZ))
+       dialectEnabled(kk) {
+         return this.p.parser.dialect.flags[kk]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2765-L2767` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1848-L1849) · [Before (L2765-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2765-L2767)

```diff
- 
-       function Sf(ZZ) {
-         return void 0 !== ZZ && 1 === ZZ.length ? ZZ[0] : ZZ
+       shiftContext(kk, ek) {
+         this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, kk, this, this.p.stream.reset(ek)))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2769-L2772` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1851-L1852) · [Before (L2769-L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2769-L2772)

```diff
- 
-       function Lf(ZZ, fZ, QZ) {
-         const aZ = ZZ.slice(0);
-         return aZ[fZ] = QZ, aZ
+       reduceContext(kk, ek) {
+         this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, kk, this, this.p.stream.reset(ek)))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2774-L2776` → after: `L1854-L1856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1854-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1854-L1856) · [Before (L2774-L2776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2774-L2776)

```diff
- 
-       function ef(ZZ, fZ, QZ, aZ, sZ) {
-         return Mf(ZZ, QZ(fZ), QZ, aZ, sZ)
+       emitContext() {
+         let kk = this.buffer.length - 1;
+         (kk < 0 || -3 != this.buffer[kk]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2778-L2795` → after: `L1858-L1860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1858-L1860) · [Before (L2778-L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2778-L2795)

```diff
- 
-       function Mf(ZZ, fZ, QZ, aZ, sZ) {
-         if (!mZ(ZZ)) return -1;
-         let GZ = sZ ?? 0,
-           pZ = ZZ.length - 1;
-         for (; GZ <= pZ;) {
-           const sZ = GZ + (pZ - GZ >> 1);
-           switch (aZ(QZ(ZZ[sZ], sZ), fZ)) {
-             case -1:
-               GZ = sZ + 1;
-               break;
-             case 0:
-               return sZ;
-             case 1:
-               pZ = sZ - 1
-           }
- ... (2 more removed lines; see GitHub link above)
+       emitLookAhead() {
+         let kk = this.buffer.length - 1;
+         (kk < 0 || -4 != this.buffer[kk]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2797-L2807` → after: `L1862-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1862-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1862-L1865) · [Before (L2797-L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2797-L2807)

```diff
- 
-       function Xf(ZZ, fZ, QZ, aZ, sZ) {
-         if (ZZ && ZZ.length > 0) {
-           const GZ = ZZ.length;
-           if (GZ > 0) {
-             let pZ = void 0 === aZ || aZ < 0 ? 0 : aZ;
-             const yZ = void 0 === sZ || pZ + sZ > GZ - 1 ? GZ - 1 : pZ + sZ;
-             let rZ;
-             for (arguments.length <= 2 ? (rZ = ZZ[pZ], pZ++) : rZ = QZ; pZ <= yZ;) rZ = fZ(rZ, ZZ[pZ], pZ), pZ++;
-             return rZ
-           }
+       updateContext(kk) {
+         if (kk != this.curContext.context) {
+           let ek = new Tk(this.curContext.tracker, kk);
+           ek.hash != this.curContext.hash && this.emitContext(), this.curContext = ek
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2811-L2814` → after: `L1868-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1868-L1869) · [Before (L2811-L2814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2811-L2814)

```diff
-       var df = Object.prototype.hasOwnProperty;
- 
-       function Ef(ZZ, fZ) {
-         return df.call(ZZ, fZ)
+       setLookAhead(kk) {
+         return !(kk <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = kk, !0)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2816-L2818` → after: `L1871-L1872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1871-L1872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1871-L1872) · [Before (L2816-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2816-L2818)

```diff
- 
-       function tf(ZZ, fZ) {
-         return df.call(ZZ, fZ) ? ZZ[fZ] : void 0
+       close() {
+         this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2820-L2824` → after: `L1874-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1874-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1874-L1877) · [Before (L2820-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2820-L2824)

```diff
- 
-       function Hf(ZZ) {
-         const fZ = [];
-         for (const QZ in ZZ) df.call(ZZ, QZ) && fZ.push(QZ);
-         return fZ
+     }
+     class Tk {
+       constructor(kk, ek) {
+         this.tracker = kk, this.context = ek, this.hash = kk.strict ? kk.hash(ek) : 0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2826-L2833` → after: `L1879-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1879-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1879-L1882) · [Before (L2826-L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2826-L2833)

```diff
- 
-       function Pf(ZZ) {
-         const fZ = [];
-         do {
-           const QZ = Object.getOwnPropertyNames(ZZ);
-           for (const ZZ of QZ) If(fZ, ZZ)
-         } while (ZZ = Object.getPrototypeOf(ZZ));
-         return fZ
+     }
+     class wk {
+       constructor(kk) {
+         this.start = kk, this.state = kk.state, this.stack = kk.stack, this.base = this.stack.length
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2835-L2839` → after: `L1884-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1884-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1884-L1889) · [Before (L2835-L2839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2835-L2839)

```diff
- 
-       function Uf(ZZ) {
-         const fZ = [];
-         for (const QZ in ZZ) df.call(ZZ, QZ) && fZ.push(ZZ[QZ]);
-         return fZ
+       reduce(kk) {
+         let ek = 65535 & kk,
+           Ck = kk >> 19;
+         0 == Ck ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (Ck - 1);
+         let Xk = this.start.p.parser.getGoto(this.stack[this.base - 3], ek, !0);
+         this.state = Xk
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2841-L2845` → after: `L1891-L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1891-L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1891-L1894) · [Before (L2841-L2845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2841-L2845)

```diff
- 
-       function kf(ZZ, fZ) {
-         const QZ = new Array(ZZ);
-         for (let aZ = 0; aZ < ZZ; aZ++) QZ[aZ] = fZ(aZ);
-         return QZ
+     }
+     class ik {
+       constructor(kk, ek, Ck) {
+         this.stack = kk, this.pos = ek, this.index = Ck, this.buffer = kk.buffer, 0 == this.index && this.maybeNext()
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2847-L2851` → after: `L1896-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1896-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1896-L1898) · [Before (L2847-L2851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2847-L2851)

```diff
- 
-       function Vf(ZZ, fZ) {
-         const QZ = [];
-         for (const aZ of ZZ) QZ.push(fZ ? fZ(aZ) : aZ);
-         return QZ
+       static create(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.bufferBase + kk.buffer.length;
+         return new ik(kk, ek, ek - kk.bufferBase)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2853-L2859` → after: `L1900-L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1900-L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1900-L1902) · [Before (L2853-L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2853-L2859)

```diff
- 
-       function Df(ZZ) {
-         for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
-         for (const sZ of QZ)
-           if (void 0 !== sZ)
-             for (const fZ in sZ) Ef(sZ, fZ) && (ZZ[fZ] = sZ[fZ]);
-         return ZZ
+       maybeNext() {
+         let kk = this.stack.parent;
+         null != kk && (this.index = this.stack.bufferBase - kk.bufferBase, this.stack = kk, this.buffer = kk.buffer)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2861-L2872` → after: `L1904-L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1904-L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1904-L1914) · [Before (L2861-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2861-L2872)

```diff
- 
-       function Yf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cQ;
-         if (ZZ === fZ) return !0;
-         if (!ZZ || !fZ) return !1;
-         for (const aZ in ZZ)
-           if (df.call(ZZ, aZ)) {
-             if (!df.call(fZ, aZ)) return !1;
-             if (!QZ(ZZ[aZ], fZ[aZ])) return !1
-           } for (const aZ in fZ)
-           if (df.call(fZ, aZ) && !df.call(ZZ, aZ)) return !1;
-         return !0
+       get id() {
+         return this.buffer[this.index - 4]
+       }
+       get start() {
+         return this.buffer[this.index - 3]
+       }
+       get end() {
+         return this.buffer[this.index - 2]
+       }
+       get size() {
+         return this.buffer[this.index - 1]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2875-L2881` → after: `L1924-L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1924-L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1924-L1968) · [Before (L2875-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2875-L2881)

```diff
-       function Of(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = new Map;
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ],
-             pZ = fZ(GZ);
-           void 0 !== pZ && aZ.set(pZ, QZ(GZ))
+     function Gk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
+       if ("string" != typeof kk) return kk;
+       let Ck = null;
+       for (let Xk = 0, Sk = 0; Xk < kk.length;) {
+         let Tk = 0;
+         for (;;) {
+           let ek = kk.charCodeAt(Xk++),
+             Ck = !1;
+           if (126 == ek) {
+             Tk = 65535;
+             break
+           }
+           ek >= 92 && ek--, ek >= 34 && ek--;
+           let Sk = ek - 32;
+           if (Sk >= 46 && (Sk -= 46, Ck = !0), Tk += Sk, Ck) break;
+ ... (29 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2885-L2891` → after: `L1972-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1972-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1972-L1990) · [Before (L2885-L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2885-L2891)

```diff
- 
-       function Ff(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = [];
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ];
-           aZ[fZ(GZ)] = QZ(GZ)
+       clipPos(kk) {
+         if (kk >= this.range.from && kk < this.range.to) return kk;
+         for (let ek of this.Ld)
+           if (ek.to > kk) return Math.max(kk, ek.from);
+         return this.end
+       }
+       peek(kk) {
+         let ek, Ck, Xk = this.chunkOff + kk;
+         if (Xk >= 0 && Xk < this.chunk.length) ek = this.pos + kk, Ck = this.chunk.charCodeAt(Xk);
+         else {
+           let Xk = this.resolveOffset(kk, 1);
+           if (null == Xk) return -1;
+           if (ek = Xk, ek >= this.chunk2Pos && ek < this.chunk2Pos + this.chunk2.length) Ck = this.chunk2.charCodeAt(ek - this.chunk2Pos);
+           else {
+             let kk = this.rangeIndex,
+               Xk = this.range;
+ ... (3 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2893` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1992) · [Before (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2893)

```diff
-         return aZ
+         return ek >= this.token.lookAhead && (this.token.lookAhead = ek + 1), Ck
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2895-L2901` → after: `L1994-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1994-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L1994-L2014) · [Before (L2895-L2901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2895-L2901)

```diff
- 
-       function Tf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         const aZ = Bf();
-         for (let sZ = 0; sZ < ZZ.length; sZ++) {
-           const GZ = ZZ[sZ];
-           aZ.add(fZ(GZ), QZ(GZ))
+       acceptToken(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Ck = ek ? this.resolveOffset(ek, -1) : this.pos;
+         if (null == Ck || Ck < this.token.start) throw new RangeError("Token end out of bounds");
+         this.token.value = kk, this.token.end = Ck
+       }
+       acceptTokenTo(kk, ek) {
+         this.token.value = kk, this.token.end = ek
+       }
+       getChunk() {
+         if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
+           let {
+             chunk: kk,
+             chunkPos: ek
+           } = this;
+           this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = kk, this.chunk2Pos = ek, this.chunkOff = this.pos - this.chunkPos
+ ... (5 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2905-L2908` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2017-L2018) · [Before (L2905-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2905-L2908)

```diff
- 
-       function Rf(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         return Vf(Tf(ZZ, fZ).values(), QZ)
+       readNext() {
+         return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2910-L2919` → after: `L2020-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2020-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2020-L2026) · [Before (L2910-L2919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2910-L2919)

```diff
- 
-       function mf(ZZ, fZ) {
-         const QZ = {};
-         if (void 0 !== ZZ)
-           for (let aZ = 0; aZ < ZZ.length; aZ++) {
-             const sZ = ZZ[aZ],
-               GZ = `${fZ(sZ)}`;
-             (QZ[GZ] ?? (QZ[GZ] = [])).push(sZ)
-           }
-         return QZ
+       advance() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
+         for (this.chunkOff += kk; this.pos + kk >= this.range.to;) {
+           if (this.rangeIndex == this.Ld.length - 1) return this.setDone();
+           kk -= this.range.to - this.pos, this.range = this.Ld[++this.rangeIndex], this.pos = this.range.from
+         }
+         return this.pos += kk, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2921-L2925` → after: `L2028-L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2028-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2028-L2029) · [Before (L2921-L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2921-L2925)

```diff
- 
-       function lf(ZZ) {
-         const fZ = {};
-         for (const QZ in ZZ) df.call(ZZ, QZ) && (fZ[QZ] = ZZ[QZ]);
-         return fZ
+       setDone() {
+         return this.pos = this.chunkPos = this.end, this.range = this.Ld[this.rangeIndex = this.Ld.length - 1], this.chunk = "", this.next = -1
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2927-L2931` → after: `L2031-L2048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2031-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2031-L2048) · [Before (L2927-L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2927-L2931)

```diff
- 
-       function xf(ZZ, fZ) {
-         const QZ = {};
-         for (const aZ in fZ) df.call(fZ, aZ) && (QZ[aZ] = fZ[aZ]);
-         for (const aZ in ZZ) df.call(ZZ, aZ) && (QZ[aZ] = ZZ[aZ]);
+       reset(kk, ek) {
+         if (ek ? (this.token = ek, ek.start = kk, ek.lookAhead = kk + 1, ek.value = ek.extended = -1) : this.token = Yk, this.pos != kk) {
+           if (this.pos = kk, kk == this.end) return this.setDone(), this;
+           for (; kk < this.range.from;) this.range = this.Ld[--this.rangeIndex];
+           for (; kk >= this.range.to;) this.range = this.Ld[++this.rangeIndex];
+           kk >= this.chunkPos && kk < this.chunkPos + this.chunk.length ? this.chunkOff = kk - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
+         }
+         return this
+       }
+       read(kk, ek) {
+         if (kk >= this.chunkPos && ek <= this.chunkPos + this.chunk.length) return this.chunk.slice(kk - this.chunkPos, ek - this.chunkPos);
+         if (kk >= this.chunk2Pos && ek <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(kk - this.chunk2Pos, ek - this.chunk2Pos);
+         if (kk >= this.range.from && ek <= this.range.to) return this.input.read(kk, ek);
+         let Ck = "";
+         for (let Xk of this.Ld) {
+           if (Xk.from >= ek) break;
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2934-L2936` → after: `L2051-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2051-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2051-L2054) · [Before (L2934-L2936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2934-L2936)

```diff
- 
-       function wf(ZZ, fZ) {
-         for (const QZ in fZ) df.call(fZ, QZ) && (ZZ[QZ] = fZ[QZ])
+     }
+     class uk {
+       constructor(kk, ek) {
+         this.data = kk, this.id = ek
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2938-L2940` → after: `L2056-L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2056-L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2056-L2086) · [Before (L2938-L2940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2938-L2940)

```diff
- 
-       function jf(ZZ, fZ) {
-         return null == fZ ? void 0 : fZ.bind(ZZ)
+       token(kk, ek) {
+         let {
+           parser: Ck
+         } = ek.p;
+         Jk(this.data, kk, ek, this.id, Ck.data, Ck.tokenPrecTable)
+       }
+     }
+     uk.prototype.contextual = uk.prototype.fallback = uk.prototype.extend = !1;
+     class Kk {
+       constructor(kk, ek, Ck) {
+         this.precTable = ek, this.elseToken = Ck, this.data = "string" == typeof kk ? Gk(kk) : kk
+       }
+       token(kk, ek) {
+         let Ck = kk.pos,
+           Xk = 0;
+         for (;;) {
+ ... (15 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2943-L2945` → after: `L2090-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2090-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2090-L2170) · [Before (L2943-L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2943-L2945)

```diff
-       function Bf() {
-         const ZZ = new Map;
-         return ZZ.add = ZQ, ZZ.remove = fQ, ZZ
+     function Jk(kk, ek, Ck, Xk, Sk, Tk) {
+       let wk = 0,
+         ik = 1 << Xk,
+         {
+           dialect: Gk
+         } = Ck.p.parser;
+       kk: for (; 0 != (ik & kk[wk]);) {
+         let Ck = kk[wk + 1];
+         for (let dk = wk + 3; dk < Ck; dk += 2)
+           if ((kk[dk + 1] & ik) > 0) {
+             let Ck = kk[dk];
+             if (Gk.allows(Ck) && (-1 == ek.token.value || ek.token.value == Ck || xk(Ck, ek.token.value, Sk, Tk))) {
+               ek.acceptToken(Ck);
+               break
+             }
+           } let Xk = ek.next,
+ ... (65 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2947-L2950` → after: `L2172-L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2172-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2172-L2206) · [Before (L2947-L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2947-L2950)

```diff
- 
-       function ZQ(ZZ, fZ) {
-         let QZ = this.get(ZZ);
-         return void 0 !== QZ ? QZ.push(fZ) : this.set(ZZ, QZ = [fZ]), QZ
+       nextFragment() {
+         let kk = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
+         if (kk) {
+           for (this.safeFrom = kk.openStart ? yk(kk.tree, kk.from + kk.offset, 1) - kk.offset : kk.from, this.safeTo = kk.openEnd ? yk(kk.tree, kk.to + kk.offset, -1) - kk.offset : kk.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
+           this.trees.push(kk.tree), this.start.push(-kk.offset), this.index.push(0), this.nextStart = this.safeFrom
+         } else this.nextStart = 1e9
+       }
+       nodeAt(kk) {
+         if (kk < this.nextStart) return null;
+         for (; this.fragment && this.safeTo <= kk;) this.nextFragment();
+         if (!this.fragment) return null;
+         for (;;) {
+           let ek = this.trees.length - 1;
+           if (ek < 0) return this.nextFragment(), null;
+           let Ck = this.trees[ek],
+             Sk = this.index[ek];
+ ... (19 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2952-L2955` → after: `L2208-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2208-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2208-L2211) · [Before (L2952-L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2952-L2955)

```diff
- 
-       function fQ(ZZ, fZ) {
-         const QZ = this.get(ZZ);
-         void 0 !== QZ && (BQ(QZ, fZ), QZ.length || this.delete(ZZ))
+     }
+     class Rk {
+       constructor(kk, ek) {
+         this.stream = ek, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = kk.tokenizers.map((kk => new Vk))
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2957-L2963` → after: `L2213-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2213-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2213-L2232) · [Before (L2957-L2963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2957-L2963)

```diff
- 
-       function QQ(ZZ) {
-         const fZ = (null == ZZ ? void 0 : ZZ.slice()) ?? [];
-         let QZ = 0;
- 
-         function aZ() {
-           return QZ === fZ.length
+       getActions(kk) {
+         let ek = 0,
+           Ck = null,
+           {
+             parser: Xk
+           } = kk.p,
+           {
+             tokenizers: Sk
+           } = Xk,
+           Tk = Xk.stateSlot(kk.state, 3),
+           wk = kk.curContext ? kk.curContext.hash : 0,
+           ik = 0;
+         for (let Gk = 0; Gk < Sk.length; Gk++) {
+           if (0 == (1 << Gk & Tk)) continue;
+           let Xk = Sk[Gk],
+             Vk = this.tokens[Gk];
+ ... (4 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2965-L2974` → after: `L2234-L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2234-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2234-L2258) · [Before (L2965-L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2965-L2974)

```diff
-         return {
-           enqueue: function() {
-             fZ.push(...arguments)
-           },
-           dequeue: function() {
-             if (aZ()) throw new Error("Queue is empty");
-             const ZZ = fZ[QZ];
-             if (fZ[QZ] = void 0, QZ++, QZ > 100 && QZ > fZ.length >> 1) {
-               const ZZ = fZ.length - QZ;
-               fZ.copyWithin(0, QZ), fZ.length = ZZ, QZ = 0
+         for (; this.actions.length > ek;) this.actions.pop();
+         return ik && kk.setLookAhead(ik), Ck || kk.pos != this.stream.end || (Ck = new Vk, Ck.value = kk.p.parser.eofTerm, Ck.start = Ck.end = kk.pos, ek = this.addActions(kk, Ck.value, Ck.end, ek)), this.mainToken = Ck, this.actions
+       }
+       getMainToken(kk) {
+         if (this.mainToken) return this.mainToken;
+         let ek = new Vk,
+           {
+             pos: Ck,
+             p: Xk
+           } = kk;
+         return ek.start = Ck, ek.end = Math.min(Ck + 1, Xk.stream.end), ek.value = Ck == Xk.stream.end ? Xk.parser.eofTerm : 0, ek
+       }
+       updateCachedToken(kk, ek, Ck) {
+         let Xk = this.stream.clipPos(Ck.pos);
+         if (ek.token(this.stream.reset(Xk, kk), Ck), kk.value > -1) {
+           let {
+ ... (9 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2976-L2979` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2260) · [Before (L2976-L2979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2976-L2979)

```diff
-             return ZZ
-           },
-           isEmpty: aZ
-         }
+         } else kk.value = 0, kk.end = this.stream.clipPos(Xk + 1)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2981-L2987` → after: `L2262-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2262-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2262-L2307) · [Before (L2981-L2987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2981-L2987)

```diff
- 
-       function aQ(ZZ, fZ) {
-         const QZ = new Map;
-         let aZ = 0;
- 
-         function* sZ() {
-           for (const ZZ of QZ.values()) sQ(ZZ) ? yield* ZZ: yield ZZ
+       putAction(kk, ek, Ck, Xk) {
+         for (let Sk = 0; Sk < Xk; Sk += 3)
+           if (this.actions[Sk] == kk) return Xk;
+         return this.actions[Xk++] = kk, this.actions[Xk++] = ek, this.actions[Xk++] = Ck, Xk
+       }
+       addActions(kk, ek, Ck, Xk) {
+         let {
+           state: Sk
+         } = kk, {
+           parser: Tk
+         } = kk.p, {
+           data: wk
+         } = Tk;
+         for (let ik = 0; ik < 2; ik++)
+           for (let kk = Tk.stateSlot(Sk, ik ? 2 : 1);; kk += 3) {
+             if (65535 == wk[kk]) {
+ ... (30 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L2989-L3003` → after: `L2309-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2309-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2309-L2318) · [Before (L2989-L3003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L2989-L3003)

```diff
-         const GZ = {
-           has(aZ) {
-             const sZ = ZZ(aZ);
-             if (!QZ.has(sZ)) return !1;
-             const GZ = QZ.get(sZ);
-             return sQ(GZ) ? AZ(GZ, aZ, fZ) : fZ(GZ, aZ)
-           },
-           add(sZ) {
-             const GZ = ZZ(sZ);
-             if (QZ.has(GZ)) {
-               const ZZ = QZ.get(GZ);
-               if (sQ(ZZ)) AZ(ZZ, sZ, fZ) || (ZZ.push(sZ), aZ++);
-               else {
-                 const pZ = ZZ;
-                 fZ(pZ, sZ) || (QZ.set(GZ, [pZ, sZ]), aZ++)
+         for (let Tk = 0; Tk < Ck.length; Tk++) {
+           let wk = Ck[Tk];
+           for (;;) {
+             if (this.tokens.mainToken = null, wk.pos > Xk) Sk.push(wk);
+             else {
+               if (this.advanceStack(wk, Sk, Ck)) continue;
+               {
+                 kk || (kk = [], ek = []), kk.push(wk);
+                 let Ck = this.tokens.getMainToken(wk);
+                 ek.push(Ck.value, Ck.end)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3018-L3023` → after: `L2321-L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2321-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2321-L2330) · [Before (L3018-L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3018-L3023)

```diff
-             return !1
-           },
-           clear() {
-             QZ.clear(), aZ = 0
-           },
-           get size() {
+             break
+           }
+         }
+         if (!Sk.length) {
+           let ek = kk && function(kk) {
+             let ek = null;
+             for (let Ck of kk) {
+               let kk = Ck.p.stoppedAt;
+               (Ck.pos == Ck.p.stream.end || null != kk && Ck.pos > kk) && Ck.p.parser.stateFlag(Ck.state, 2) && (!ek || ek.score < Ck.score) && (ek = Ck)
+             }
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3025-L3031` → after: `L2332-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2332-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2332-L2356) · [Before (L3025-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3025-L3031)

```diff
-           },
-           forEach(ZZ) {
-             for (const fZ of Vf(QZ.values()))
-               if (sQ(fZ))
-                 for (const QZ of fZ) ZZ(QZ, QZ, GZ);
-               else {
-                 ZZ(fZ, fZ, GZ)
+           }(kk);
+           if (ek) return ck && console.log("Finish with " + this.stackID(ek)), this.stackToTree(ek);
+           if (this.parser.strict) throw ck && kk && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + Xk);
+           this.recovering || (this.recovering = 5)
+         }
+         if (this.recovering && kk) {
+           let Ck = null != this.stoppedAt && kk[0].pos > this.stoppedAt ? kk[0] : this.runRecovery(kk, ek, Sk);
+           if (Ck) return ck && console.log("Force-finish " + this.stackID(Ck)), this.stackToTree(Ck.forceAll())
+         }
+         if (this.recovering) {
+           let kk = 1 == this.recovering ? 1 : 3 * this.recovering;
+           if (Sk.length > kk)
+             for (Sk.sort(((kk, ek) => ek.score - kk.score)); Sk.length > kk;) Sk.pop();
+           Sk.some((kk => kk.reducePos > Xk)) && this.recovering--
+         } else if (Sk.length > 1) {
+           kk: for (let kk = 0; kk < Sk.length - 1; kk++) {
+ ... (9 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3033-L3042` → after: `L2358-L2364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2358-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2358-L2364) · [Before (L3033-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3033-L3042)

```diff
-           },
-           keys: () => sZ(),
-           values: () => sZ(),
-           * entries() {
-             for (const ZZ of sZ()) yield [ZZ, ZZ]
-           },
-           [Symbol.iterator]: () => sZ(),
-           [Symbol.toStringTag]: QZ[Symbol.toStringTag]
-         };
-         return GZ
+             }
+           }
+           Sk.length > 12 && (Sk.sort(((kk, ek) => ek.score - kk.score)), Sk.splice(12, Sk.length - 12))
+         }
+         this.minStackPos = Sk[0].pos;
+         for (let Tk = 1; Tk < Sk.length; Tk++) Sk[Tk].pos < this.minStackPos && (this.minStackPos = Sk[Tk].pos);
+         return null
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3044-L3046` → after: `L2366-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2366-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2366-L2368) · [Before (L3044-L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3044-L3046)

```diff
- 
-       function sQ(ZZ) {
-         return Array.isArray(ZZ)
+       stopAt(kk) {
+         if (null != this.stoppedAt && this.stoppedAt < kk) throw new RangeError("Can't move stoppedAt forward");
+         this.stoppedAt = kk
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3048-L3050` → after: `L2370-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2370-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2370-L2404) · [Before (L3048-L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3048-L3050)

```diff
- 
-       function GQ(ZZ) {
-         return sQ(ZZ) ? ZZ : [ZZ]
+       advanceStack(kk, ek, Ck) {
+         let Sk = kk.pos,
+           {
+             parser: Tk
+           } = this,
+           wk = ck ? this.stackID(kk) + " -> " : "";
+         if (null != this.stoppedAt && Sk > this.stoppedAt) return kk.forceReduce() ? kk : null;
+         if (this.fragments) {
+           let ek = kk.curContext && kk.curContext.tracker.strict,
+             Ck = ek ? kk.curContext.hash : 0;
+           for (let ik = this.fragments.nodeAt(Sk); ik;) {
+             let Sk = this.parser.nodeSet.types[ik.type.id] == ik.type ? Tk.getGoto(kk.state, ik.type.id) : -1;
+             if (Sk > -1 && ik.length && (!ek || (ik.prop(Xk.h.contextHash) || 0) == Ck)) return kk.useNode(ik, Sk), ck && console.log(wk + this.stackID(kk) + ` (via reuse of ${Tk.getName(ik.type.id)})`), !0;
+             if (!(ik instanceof Xk.u) || 0 == ik.children.length || ik.positions[0] > 0) break;
+             let Gk = ik.children[0];
+             if (!(Gk instanceof Xk.u && 0 == ik.positions[0])) break;
+ ... (19 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3052-L3054` → after: `L2406-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2406-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2406-L2411) · [Before (L3052-L3054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3052-L3054)

```diff
- 
-       function pQ(ZZ) {
-         return "string" === typeof ZZ
+       advanceFully(kk, ek) {
+         let Ck = kk.pos;
+         for (;;) {
+           if (!this.advanceStack(kk, null, null)) return !1;
+           if (kk.pos > Ck) return pk(kk, ek), !0
+         }
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3056-L3058` → after: `L2413-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2413-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2413-L2434) · [Before (L3056-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3056-L3058)

```diff
- 
-       function yQ(ZZ) {
-         return "number" === typeof ZZ
+       runRecovery(kk, ek, Ck) {
+         let Xk = null,
+           Sk = !1;
+         for (let Tk = 0; Tk < kk.length; Tk++) {
+           let wk = kk[Tk],
+             ik = ek[Tk << 1],
+             Gk = ek[1 + (Tk << 1)],
+             Vk = ck ? this.stackID(wk) + " -> " : "";
+           if (wk.deadEnd) {
+             if (Sk) continue;
+             if (Sk = !0, wk.restart(), ck && console.log(Vk + this.stackID(wk) + " (restarted)"), this.advanceFully(wk, Ck)) continue
+           }
+           let Yk = wk.split(),
+             dk = Vk;
+           for (let kk = 0; kk < 10 && Yk.forceReduce(); kk++) {
+             if (ck && console.log(dk + this.stackID(Yk) + " (via force-reduce)"), this.advanceFully(Yk, Ck)) break;
+ ... (6 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3060-L3062` → after: `L2436-L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2436-L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2436-L2446) · [Before (L3060-L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3060-L3062)

```diff
- 
-       function rQ(ZZ, fZ) {
-         return void 0 !== ZZ && fZ(ZZ) ? ZZ : void 0
+       stackToTree(kk) {
+         return kk.close(), Xk.u.build({
+           buffer: ik.create(kk),
+           nodeSet: this.parser.nodeSet,
+           topID: this.topTerm,
+           maxBufferLength: this.parser.bufferLength,
+           reused: this.reused,
+           start: this.Ld[0].from,
+           length: kk.pos - this.Ld[0].from,
+           minRepeatType: this.parser.minRepeatTerm
+         })
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3064-L3066` → after: `L2448-L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2448-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2448-L2450) · [Before (L3064-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3064-L3066)

```diff
- 
-       function NQ(ZZ, fZ) {
-         return void 0 !== ZZ && fZ(ZZ) ? ZZ : oa.fail(`Invalid cast. The supplied value ${ZZ} did not pass the test '${oa.getFunctionName(fZ)}'.`)
+       stackID(kk) {
+         let ek = (Ak || (Ak = new WeakMap)).get(kk);
+         return ek || Ak.set(kk, ek = String.fromCodePoint(this.nextStackID++)), ek + kk
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3069-L3073` → after: `L2454-L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2454-L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2454-L2478) · [Before (L3069-L3073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3069-L3073)

```diff
-       function gQ(ZZ) {}
- 
-       function IQ() {
-         return !1
-       }
+     function pk(kk, ek) {
+       for (let Ck = 0; Ck < ek.length; Ck++) {
+         let Xk = ek[Ck];
+         if (Xk.pos == kk.pos && Xk.sameState(kk)) return void(ek[Ck].score < kk.score && (ek[Ck] = kk))
+       }
+       ek.push(kk)
+     }
+     class nk {
+       constructor(kk, ek, Ck) {
+         this.source = kk, this.flags = ek, this.disabled = Ck
+       }
+       allows(kk) {
+         return !this.disabled || 0 == this.disabled[kk]
+       }
+     }
+     const fk = kk => kk;
+ ... (9 more added lines; see GitHub link above)
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3075-L3076` → after: `L2480-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2480-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2480-L2508) · [Before (L3075-L3076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3075-L3076)

```diff
-       function CQ() {
-         return !0
+         function Tk(kk, ek, Ck) {
+           Sk[kk].push([ek, ek.deserialize(String(Ck))])
+         }
+         if (kk.nodeProps)
+           for (let ik of kk.nodeProps) {
+             let kk = ik[0];
+             "string" == typeof kk && (kk = Xk.h[kk]);
+             for (let ek = 1; ek < ik.length;) {
+               let Ck = ik[ek++];
+               if (Ck >= 0) Tk(Ck, kk, ik[ek++]);
+               else {
+                 let Xk = ik[ek + -Ck];
+                 for (let Sk = -Ck; Sk > 0; Sk--) Tk(ik[ek++], kk, Xk);
+                 ek++
+               }
+             }
+ ... (13 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3078-L3081` → after: `L2510-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2510-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2510-L2512) · [Before (L3078-L3081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3078-L3081)

```diff
- 
-       function KQ() {}
- 
-       function vQ(ZZ) {
+       createParse(kk, ek, Ck) {
+         let Xk = new lk(this, kk, ek, Ck);
+         for (let Sk of this.wrappers) Xk = Sk(Xk, kk, ek, Ck);
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3084-L3086` → after: `L2515-L2542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2515-L2542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2515-L2542) · [Before (L3084-L3086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3084-L3086)

```diff
- 
-       function uQ(ZZ) {
-         return ZZ.toLowerCase()
+       getGoto(kk, ek) {
+         let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Xk = this.goto;
+         if (ek >= Xk[0]) return -1;
+         for (let Sk = Xk[ek + 1];;) {
+           let ek = Xk[Sk++],
+             Tk = 1 & ek,
+             wk = Xk[Sk++];
+           if (Tk && Ck) return wk;
+           for (let Ck = Sk + (ek >> 1); Sk < Ck; Sk++)
+             if (Xk[Sk] == kk) return wk;
+           if (Tk) return -1
+         }
+       }
+       hasAction(kk, ek) {
+         let Ck = this.data;
+ ... (12 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3088-L3091` → after: `L2544-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2544-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2544-L2545) · [Before (L3088-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3088-L3091)

```diff
-       var qQ = /[^\u0130\u0131\u00DFa-z0-9\\/:\-_. ]+/g;
- 
-       function zQ(ZZ) {
-         return qQ.test(ZZ) ? ZZ.replace(qQ, uQ) : ZZ
+       stateSlot(kk, ek) {
+         return this.states[6 * kk + ek]
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3093-L3095` → after: `L2547-L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2547-L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2547-L2548) · [Before (L3093-L3095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3093-L3095)

```diff
- 
-       function hQ() {
-         throw new Error("Not implemented")
+       stateFlag(kk, ek) {
+         return (this.stateSlot(kk, 0) & ek) > 0
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3097-L3100` → after: `L2550-L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2550-L2551) · [Before (L3097-L3100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3097-L3100)

```diff
- 
-       function oQ(ZZ) {
-         let fZ;
-         return () => (ZZ && (fZ = ZZ(), ZZ = void 0), fZ)
+       validAction(kk, ek) {
+         return !!this.allActions(kk, (kk => kk == ek || null))
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3102-L3108` → after: `L2553-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2553-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2553-L2561) · [Before (L3102-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3102-L3108)

```diff
- 
-       function nQ(ZZ) {
-         const fZ = new Map;
-         return QZ => {
-           const aZ = `${typeof QZ}:${QZ}`;
-           let sZ = fZ.get(aZ);
-           return void 0 !== sZ || fZ.has(aZ) || (sZ = ZZ(QZ), fZ.set(aZ, sZ)), sZ
+       allActions(kk, ek) {
+         let Ck = this.stateSlot(kk, 4),
+           Xk = Ck ? ek(Ck) : void 0;
+         for (let Sk = this.stateSlot(kk, 1); null == Xk; Sk += 3) {
+           if (65535 == this.data[Sk]) {
+             if (1 != this.data[Sk + 1]) break;
+             Sk = ak(this.data, Sk + 2)
+           }
+           Xk = ek(ak(this.data, Sk + 1))
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3111-L3114` → after: `L2565-L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2565-L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2565-L2577) · [Before (L3111-L3114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3111-L3114)

```diff
-       var JQ = (ZZ => (ZZ[ZZ.None = 0] = "None", ZZ[ZZ.Normal = 1] = "Normal", ZZ[ZZ.Aggressive = 2] = "Aggressive", ZZ[ZZ.VeryAggressive = 3] = "VeryAggressive", ZZ))(JQ || {});
- 
-       function cQ(ZZ, fZ) {
-         return ZZ === fZ
+       nextStates(kk) {
+         let ek = [];
+         for (let Ck = this.stateSlot(kk, 1);; Ck += 3) {
+           if (65535 == this.data[Ck]) {
+             if (1 != this.data[Ck + 1]) break;
+             Ck = ak(this.data, Ck + 2)
+           }
+           if (0 == (1 & this.data[Ck + 2])) {
+             let kk = this.data[Ck + 1];
+             ek.some(((ek, Ck) => 1 & Ck && ek == kk)) || ek.push(this.data[Ck], kk)
+           }
+         }
+         return ek
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3116-L3118` → after: `L2579-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2579-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2579-L2596) · [Before (L3116-L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3116-L3118)

```diff
- 
-       function bQ(ZZ, fZ) {
-         return ZZ === fZ || void 0 !== ZZ && void 0 !== fZ && ZZ.toUpperCase() === fZ.toUpperCase()
+       configure(kk) {
+         let ek = Object.assign(Object.create(Zk.prototype), this);
+         if (kk.props && (ek.nodeSet = this.nodeSet.extend(...kk.props)), kk.top) {
+           let Ck = this.topRules[kk.top];
+           if (!Ck) throw new RangeError(`Invalid top rule name ${kk.top}`);
+           ek.top = Ck
+         }
+         return kk.tokenizers && (ek.tokenizers = this.tokenizers.map((ek => {
+           let Ck = kk.tokenizers.find((kk => kk.from == ek));
+           return Ck ? Ck.to : ek
+         }))), kk.specializers && (ek.specializers = this.specializers.slice(), ek.specializerSpecs = this.specializerSpecs.map(((Ck, Xk) => {
+           let Sk = kk.specializers.find((kk => kk.from == Ck.external));
+           if (!Sk) return Ck;
+           let Tk = Object.assign(Object.assign({}, Ck), {
+             external: Sk.to
+           });
+ ... (2 more added lines; see GitHub link above)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3120-L3122` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2598-L2599) · [Before (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3120-L3122)

```diff
- 
-       function AQ(ZZ, fZ) {
-         return cQ(ZZ, fZ)
+       hasWrappers() {
+         return this.wrappers.length > 0
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3124-L3126` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2601-L2602) · [Before (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3124-L3126)

```diff
- 
-       function WQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : ZZ < fZ ? -1 : 1
+       getName(kk) {
+         return this.termNames ? this.termNames[kk] : String(kk <= this.maxNode && this.nodeSet.types[kk].name || kk)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3128-L3130` → after: `L2604-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2604-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2604-L2605) · [Before (L3128-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3128-L3130)

```diff
- 
-       function SQ(ZZ, fZ) {
-         return WQ(ZZ, fZ)
+       get eofTerm() {
+         return this.maxNode + 1
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3132-L3134` → after: `L2607-L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2607-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2607-L2608) · [Before (L3132-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3132-L3134)

```diff
- 
-       function LQ(ZZ, fZ) {
-         return SQ(null == ZZ ? void 0 : ZZ.start, null == fZ ? void 0 : fZ.start) || SQ(null == ZZ ? void 0 : ZZ.length, null == fZ ? void 0 : fZ.length)
+       get topNode() {
+         return this.nodeSet.types[this.top[1]]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3136-L3139` → after: `L2610-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2610-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2610-L2612) · [Before (L3136-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3136-L3139)

```diff
- 
-       function eQ(ZZ, fZ, QZ) {
-         for (let aZ = 0; aZ < ZZ.length; aZ++) fZ = Math.max(fZ, QZ(ZZ[aZ]));
-         return fZ
+       dynamicPrecedence(kk) {
+         let ek = this.dynamicPrecedences;
+         return null == ek ? 0 : ek[kk] || 0
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3141-L3143` → after: `L2614-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2614-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2614-L2629) · [Before (L3141-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3141-L3143)

```diff
- 
-       function MQ(ZZ, fZ) {
-         return Xf(ZZ, ((ZZ, QZ) => -1 === fZ(ZZ, QZ) ? ZZ : QZ))
+       parseDialect(kk) {
+         let ek = Object.keys(this.dialects),
+           Ck = ek.map((() => !1));
+         if (kk)
+           for (let Sk of kk.split(" ")) {
+             let kk = ek.indexOf(Sk);
+             kk >= 0 && (Ck[kk] = !0)
+           }
+         let Xk = null;
+         for (let Sk = 0; Sk < ek.length; Sk++)
+           if (!Ck[Sk])
+             for (let kk, Ck = this.dialects[ek[Sk]]; 65535 != (kk = this.data[Ck++]);)(Xk || (Xk = new Uint8Array(this.maxTerm + 1)))[kk] = 1;
+         return new nk(kk, Ck, Xk)
+       }
+       static deserialize(kk) {
+         return new Zk(kk)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3146-L3148` → after: `L2633-L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2633-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2633-L2635) · [Before (L3146-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3146-L3148)

```diff
-       function XQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : (ZZ = ZZ.toUpperCase()) < (fZ = fZ.toUpperCase()) ? -1 : ZZ > fZ ? 1 : 0
-       }
+     function ak(kk, ek) {
+       return kk[ek] | kk[ek + 1] << 16
+     }
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3150-L3151` → after: `L2637-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2637-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2637-L2640) · [Before (L3150-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3150-L3151)

```diff
-       function dQ(ZZ, fZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : (ZZ = ZZ.toLowerCase()) < (fZ = fZ.toLowerCase()) ? -1 : ZZ > fZ ? 1 : 0
+     function qk(kk) {
+       if (kk.external) {
+         let ek = kk.extend ? 1 : 0;
+         return (Ck, Xk) => kk.external(Ck, Xk) << 1 | ek
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3154-L3156` → after: `L2692-L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2692-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2692-L2993) · [Before (L3154-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3154-L3156)

```diff
-       function EQ(ZZ, fZ) {
-         return WQ(ZZ, fZ)
-       }
+     function Dk(kk, ek) {
+       return kk >= 65 && kk <= 90 || kk >= 97 && kk <= 122 || 95 == kk || kk >= 192 || !ek && kk >= 48 && kk <= 57
+     }
+     const Ek = new Qk(((kk, ek) => {
+         if (60 != kk.next || !ek.dialectEnabled(0)) return;
+         if (kk.advance(), 47 == kk.next) return;
+         let Ck = 0;
+         for (; rk.indexOf(kk.next) > -1;) kk.advance(), Ck++;
+         if (Dk(kk.next, !0)) {
+           for (kk.advance(), Ck++; Dk(kk.next, !1);) kk.advance(), Ck++;
+           for (; rk.indexOf(kk.next) > -1;) kk.advance(), Ck++;
+           if (44 == kk.next) return;
+           for (let ek = 0;; ek++) {
+             if (7 == ek) {
+               if (!Dk(kk.next, !0)) return;
+               break
+ ... (286 more added lines; see GitHub link above)
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3158-L3174` → after: `L2995-L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2995-L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L2995-L2999) · [Before (L3158-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3158-L3174)

```diff
-       function tQ(ZZ) {
-         return ZZ ? XQ : EQ
-       }
-       var iQ, HQ, PQ = (() => function(ZZ) {
-         const fZ = new Intl.Collator(ZZ, {
-           usage: "sort",
-           sensitivity: "variant",
-           numeric: !0
-         }).compare;
-         return (ZZ, QZ) => function(ZZ, fZ, QZ) {
-           if (ZZ === fZ) return 0;
-           if (void 0 === ZZ) return -1;
-           if (void 0 === fZ) return 1;
-           const aZ = QZ(ZZ, fZ);
-           return aZ < 0 ? -1 : aZ > 0 ? 1 : 0
-         }(ZZ, QZ, fZ)
- ... (1 more removed lines; see GitHub link above)
+     function Se(kk, ek) {
+       let Ck = Fk.get(ek);
+       if (Ck) return Ck;
+       let Sk = [],
+         Tk = !0;
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3176-L3177` → after: `L3001-L3006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3001-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3001-L3006) · [Before (L3176-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3176-L3177)

```diff
-       function UQ() {
-         return HQ
+       function wk(ek, Ck) {
+         let Xk = kk.sliceString(ek.from, ek.to);
+         Sk.push({
+           label: Xk,
+           type: Ck
+         })
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3179-L3181` → after: `L3008-L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3008-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3008-L3283) · [Before (L3179-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3179-L3181)

```diff
- 
-       function kQ(ZZ) {
-         HQ !== ZZ && (HQ = ZZ, iQ = void 0)
+       return ek.cursor(Xk.f.IncludeAnonymous).iterate((ek => {
+         if (Tk) Tk = !1;
+         else if (ek.name) {
+           let kk = Xe[ek.name];
+           if (kk && kk(ek, wk) || ke.has(ek.name)) return !1
+         } else if (ek.to - ek.from > 8192) {
+           for (let Ck of Se(kk, ek.node)) Sk.push(Ck);
+           return !1
+         }
+       })), Fk.set(ek, Sk), Sk
+     }
+     const oe = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
+       Te = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", … [truncated]
+ 
+     function we(kk) {
+       let ek = (0, vk.bb)(kk.state).resolveInner(kk.pos, -1);
+ ... (260 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3183-L3185` → after: `L3285-L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3285-L3286) · [Before (L3183-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3183-L3185)

```diff
- 
-       function VQ(ZZ, fZ) {
-         return iQ ?? (iQ = PQ(HQ)), iQ(ZZ, fZ)
+       isActiveAt(kk, ek) {
+         return Kk(kk, ek, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(Vk) == this.data
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3187-L3189` → after: `L3288-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3288-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3288-L3325) · [Before (L3187-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3187-L3189)

```diff
- 
-       function DQ(ZZ, fZ, QZ, aZ) {
-         return ZZ === fZ ? 0 : void 0 === ZZ ? -1 : void 0 === fZ ? 1 : aZ(ZZ[QZ], fZ[QZ])
+       findRegions(kk) {
+         let ek = kk.facet(fk);
+         if ((null === ek || void 0 === ek ? void 0 : ek.data) == this.data) return [{
+           from: 0,
+           to: kk.doc.length
+         }];
+         if (!ek || !ek.allowsNesting) return [];
+         let Ck = [],
+           Xk = (kk, ek) => {
+             if (kk.prop(Vk) == this.data) return void Ck.push({
+               from: ek,
+               to: ek + kk.length
+             });
+             let Tk = kk.prop(Sk.h.mounted);
+             if (Tk) {
+               if (Tk.tree.prop(Vk) == this.data) {
+ ... (22 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3191-L3193` → after: `L3327-L3328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3327-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3327-L3328) · [Before (L3191-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3191-L3193)

```diff
- 
-       function YQ(ZZ, fZ) {
-         return SQ(ZZ ? 1 : 0, fZ ? 1 : 0)
+       get allowsNesting() {
+         return !0
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3195-L3206` → after: `L3330-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3330-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3330-L3438) · [Before (L3195-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3195-L3206)

```diff
- 
-       function OQ(ZZ, fZ, QZ) {
-         const aZ = Math.max(2, Math.floor(.34 * ZZ.length));
-         let sZ, GZ = Math.floor(.4 * ZZ.length) + 1;
-         for (const pZ of fZ) {
-           const fZ = QZ(pZ);
-           if (void 0 !== fZ && Math.abs(fZ.length - ZZ.length) <= aZ) {
-             if (fZ === ZZ) continue;
-             if (fZ.length < 3 && fZ.toLowerCase() !== ZZ.toLowerCase()) continue;
-             const QZ = FQ(ZZ, fZ, GZ - .1);
-             if (void 0 === QZ) continue;
-             oa.assert(QZ < GZ), GZ = QZ, sZ = pZ
+     }
+ 
+     function Kk(kk, ek, Ck) {
+       let Xk = kk.facet(fk),
+         Tk = Jk(kk).topNode;
+       if (!Xk || Xk.allowsNesting)
+         for (let wk = Tk; wk; wk = wk.enter(ek, Ck, Sk.f.ExcludeBuffers | Sk.f.EnterBracketed)) wk.type.isTop && (Tk = wk);
+       return Tk
+     }
+     uk.setState = Tk.C.define();
+     class Qk extends uk {
+       constructor(kk, ek, Ck) {
+         super(kk, ek, [], Ck), this.parser = ek
+       }
+       static define(kk) {
+         let ek = Yk(kk.languageData);
+ ... (93 more added lines; see GitHub link above)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3211-L3227` → after: `L3461-L3488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3461-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3461-L3488) · [Before (L3211-L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3211-L3227)

```diff
- 
-       function FQ(ZZ, fZ, QZ) {
-         let aZ = new Array(fZ.length + 1),
-           sZ = new Array(fZ.length + 1);
-         const GZ = QZ + .01;
-         for (let yZ = 0; yZ <= fZ.length; yZ++) aZ[yZ] = yZ;
-         for (let yZ = 1; yZ <= ZZ.length; yZ++) {
-           const pZ = ZZ.charCodeAt(yZ - 1),
-             rZ = Math.ceil(yZ > QZ ? yZ - QZ : 1),
-             NZ = Math.floor(fZ.length > QZ + yZ ? QZ + yZ : fZ.length);
-           sZ[0] = yZ;
-           let gZ = yZ;
-           for (let ZZ = 1; ZZ < rZ; ZZ++) sZ[ZZ] = GZ;
-           for (let QZ = rZ; QZ <= NZ; QZ++) {
-             const GZ = ZZ[yZ - 1].toLowerCase() === fZ[QZ - 1].toLowerCase() ? aZ[QZ - 1] + .1 : aZ[QZ - 1] + 2,
-               rZ = pZ === fZ.charCodeAt(QZ - 1) ? aZ[QZ - 1] : Math.min(aZ[QZ] + 1, sZ[QZ - 1] + 1, GZ);
- ... (1 more removed lines; see GitHub link above)
+       changes(kk, ek) {
+         let {
+           fragments: Ck,
+           tree: Xk,
+           treeLen: Tk,
+           viewport: wk,
+           skipped: ik
+         } = this;
+         if (this.takeTree(), !kk.empty) {
+           let ek = [];
+           if (kk.iterChangedRanges(((kk, Ck, Xk, Sk) => ek.push({
+               fromA: kk,
+               toA: Ck,
+               fromB: Xk,
+               toB: Sk
+             }))), Ck = Sk.s.applyChanges(Ck, ek), Xk = Sk.u.empty, Tk = 0, wk = {
+ ... (12 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3234-L3235` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3491) · [Before (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3234-L3235)

```diff
-         const pZ = aZ[fZ.length];
-         return pZ > QZ ? void 0 : pZ
+         return new yk(this.parser, ek, Ck, Xk, Tk, wk, ik, this.scheduleOn)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3237-L3240` → after: `L3493-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3493-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3493-L3504) · [Before (L3237-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3237-L3240)

```diff
- 
-       function TQ(ZZ, fZ, QZ) {
-         const aZ = ZZ.length - fZ.length;
-         return aZ >= 0 && (QZ ? bQ(ZZ.slice(aZ), fZ) : ZZ.indexOf(fZ, aZ) === aZ)
+       updateViewport(kk) {
+         if (this.viewport.from == kk.from && this.viewport.to == kk.to) return !1;
+         this.viewport = kk;
+         let ek = this.skipped.length;
+         for (let Ck = 0; Ck < this.skipped.length; Ck++) {
+           let {
+             from: ek,
+             to: Xk
+           } = this.skipped[Ck];
+           ek < kk.to && Xk > kk.from && (this.fragments = Uk(this.fragments, ek, Xk), this.skipped.splice(Ck--, 1))
+         }
+         return !(this.skipped.length >= ek) && (this.reset(), !0)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3242-L3244` → after: `L3506-L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3506-L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3506-L3507) · [Before (L3242-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3242-L3244)

```diff
- 
-       function RQ(ZZ, fZ) {
-         return TQ(ZZ, fZ) ? ZZ.slice(0, ZZ.length - fZ.length) : ZZ
+       reset() {
+         this.parse && (this.takeTree(), this.parse = null)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3246-L3248` → after: `L3509-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3509-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3509-L3513) · [Before (L3246-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3246-L3248)

```diff
- 
-       function mQ(ZZ, fZ) {
-         return TQ(ZZ, fZ) ? ZZ.slice(0, ZZ.length - fZ.length) : void 0
+       skipUntilInView(kk, ek) {
+         this.skipped.push({
+           from: kk,
+           to: ek
+         })
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3250-L3263` → after: `L3515-L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3515-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3515-L3532) · [Before (L3250-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3250-L3263)

```diff
- 
-       function lQ(ZZ) {
-         let fZ = ZZ.length;
-         for (let QZ = fZ - 1; QZ > 0; QZ--) {
-           let aZ = ZZ.charCodeAt(QZ);
-           if (aZ >= 48 && aZ <= 57)
-             do {
-               --QZ, aZ = ZZ.charCodeAt(QZ)
-             } while (QZ > 0 && aZ >= 48 && aZ <= 57);
-           else {
-             if (!(QZ > 4) || 110 !== aZ && 78 !== aZ) break;
-             if (--QZ, aZ = ZZ.charCodeAt(QZ), 105 !== aZ && 73 !== aZ) break;
-             if (--QZ, aZ = ZZ.charCodeAt(QZ), 109 !== aZ && 77 !== aZ) break;
-             --QZ, aZ = ZZ.charCodeAt(QZ)
+       static getSkippingParser(kk) {
+         return new class extends Sk.q {
+           createParse(ek, Ck, Xk) {
+             let Tk = Xk[0].from,
+               wk = Xk[Xk.length - 1].to;
+             return {
+               parsedPos: Tk,
+               advance() {
+                 let ek = Ak;
+                 if (ek) {
+                   for (let kk of Xk) ek.tempSkipped.push(kk);
+                   kk && (ek.scheduleOn = ek.scheduleOn ? Promise.all([ek.scheduleOn, kk]) : kk)
+                 }
+                 return this.parsedPos = wk, new Sk.u(Sk.n.none, [], [], wk - Tk)
+               },
+               stoppedAt: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3270-L3274` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3536-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3536-L3539) · [Before (L3270-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3270-L3274)

```diff
- 
-       function xQ(ZZ, fZ) {
-         for (let QZ = 0; QZ < ZZ.length; QZ++)
-           if (ZZ[QZ] === fZ) return wQ(ZZ, QZ), !0;
-         return !1
+       isDone(kk) {
+         kk = Math.min(kk, this.state.doc.length);
+         let ek = this.fragments;
+         return this.treeLen >= kk && ek.length && 0 == ek[0].from && ek[0].to >= kk
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3276-L3279` → after: `L3541-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3541-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3541-L3542) · [Before (L3276-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3276-L3279)

```diff
- 
-       function wQ(ZZ, fZ) {
-         for (let QZ = fZ; QZ < ZZ.length - 1; QZ++) ZZ[QZ] = ZZ[QZ + 1];
-         ZZ.pop()
+       static get() {
+         return Ak
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3282-L3283` → after: `L3669-L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3669-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3669-L3690) · [Before (L3282-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3282-L3283)

```diff
-       function jQ(ZZ, fZ) {
-         ZZ[fZ] = ZZ[ZZ.length - 1], ZZ.pop()
+     function bk(kk) {
+       let ek = kk.facet(qk);
+       return 9 == ek.charCodeAt(0) ? kk.tabSize * ek.length : ek.length
+     }
+ 
+     function rk(kk, ek) {
+       let Ck = "",
+         Xk = kk.tabSize,
+         Sk = kk.facet(qk)[0];
+       if ("\t" == Sk) {
+         for (; ek >= Xk;) Ck += "\t", ek -= Xk;
+         Sk = " "
+       }
+       for (let Tk = 0; Tk < ek; Tk++) Ck += Sk;
+       return Ck
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3285-L3291` → after: `L3692-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3692-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3692-L3710) · [Before (L3285-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3285-L3291)

```diff
- 
-       function BQ(ZZ, fZ) {
-         return function(ZZ, fZ) {
-           for (let QZ = 0; QZ < ZZ.length; QZ++)
-             if (fZ(ZZ[QZ])) return jQ(ZZ, QZ), !0;
-           return !1
-         }(ZZ, (ZZ => ZZ === fZ))
+       let Ck = Jk(kk.state);
+       return Ck.length >= ek ? function(kk, ek, Ck) {
+         let Xk = ek.resolveStack(Ck),
+           Sk = ek.resolveInner(Ck, -1).resolve(Ck, 0).enterUnfinishedNodesBefore(Ck);
+         if (Sk != Xk.node) {
+           let kk = [];
+           for (let ek = Sk; ek && !(ek.from < Xk.node.from || ek.to > Xk.node.to || ek.from == Xk.node.from && ek.type == Xk.node.type); ek = ek.parent) kk.push(ek);
+           for (let ek = kk.length - 1; ek >= 0; ek--) Xk = {
+             node: kk[ek],
+             next: Xk
+           }
+         }
+         return zk(Xk, kk, Ck)
+       }(kk, Ck, ek) : null
+     }
+     class jk {
+ ... (3 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3293-L3295` → after: `L3712-L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3712-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3712-L3728) · [Before (L3293-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3293-L3295)

```diff
- 
-       function Za(ZZ) {
-         return ZZ ? vQ : zQ
+       lineAt(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Ck = this.state.doc.lineAt(kk),
+           {
+             simulateBreak: Xk,
+             simulateDoubleBreak: Sk
+           } = this.options;
+         return null != Xk && Xk >= Ck.from && Xk <= Ck.to ? Sk && Xk == kk ? {
+           text: "",
+           from: kk
+         } : (ek < 0 ? Xk < kk : Xk <= kk) ? {
+           text: Ck.text.slice(Xk - Ck.from),
+           from: Xk
+         } : {
+           text: Ck.text.slice(0, Xk - Ck.from),
+           from: Ck.from
+ ... (1 more added lines; see GitHub link above)
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3297-L3298` → after: `L3730-L3732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3730-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3730-L3732) · [Before (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3297-L3298)

```diff
- 
-       function fa(ZZ) {
+       textAfterPos(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         if (this.options.simulateDoubleBreak && kk == this.options.simulateBreak) return "";
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3300-L3307` → after: `L3734-L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3734-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3734-L3737) · [Before (L3300-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3300-L3307)

```diff
-           prefix: fZ,
-           suffix: QZ
-         } = ZZ;
-         return `${fZ}*${QZ}`
-       }
- 
-       function Qa(ZZ, fZ) {
-         return oa.assert(ya(ZZ, fZ)), fZ.substring(ZZ.prefix.length, fZ.length - ZZ.suffix.length)
+           text: Ck,
+           from: Xk
+         } = this.lineAt(kk, ek);
+         return Ck.slice(kk - Xk, Math.min(Ck.length, kk + 100 - Xk))
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3309-L3315` → after: `L3739-L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3739-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3739-L3762) · [Before (L3309-L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3309-L3315)

```diff
- 
-       function aa(ZZ, fZ, QZ) {
-         let aZ, sZ = -1;
-         for (let GZ = 0; GZ < ZZ.length; GZ++) {
-           const pZ = ZZ[GZ],
-             yZ = fZ(pZ);
-           yZ.prefix.length > sZ && ya(yZ, QZ) && (sZ = yZ.prefix.length, aZ = pZ)
+       column(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           {
+             text: Ck,
+             from: Xk
+           } = this.lineAt(kk, ek),
+           Sk = this.countColumn(Ck, kk - Xk),
+           Tk = this.options.overrideIndentation ? this.options.overrideIndentation(Xk) : -1;
+         return Tk > -1 && (Sk += Tk - this.countColumn(Ck, Ck.search(/\S|$/))), Sk
+       }
+       countColumn(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk.length;
+         return (0, Tk.S)(kk, this.state.tabSize, ek)
+       }
+       lineIndent(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+ ... (8 more added lines; see GitHub link above)
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3317` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3764) · [Before (L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3317)

```diff
-         return aZ
+         return this.countColumn(Ck, Ck.search(/\S|$/))
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3319-L3321` → after: `L3766-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3766-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3766-L3767) · [Before (L3319-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3319-L3321)

```diff
- 
-       function sa(ZZ, fZ, QZ) {
-         return QZ ? bQ(ZZ.slice(0, fZ.length), fZ) : 0 === ZZ.lastIndexOf(fZ, 0)
+       get simulatedBreak() {
+         return this.options.simulateBreak || null
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3324-L3325` → after: `L3772-L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3772-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3772-L3775) · [Before (L3324-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3324-L3325)

```diff
-       function Ga(ZZ, fZ) {
-         return sa(ZZ, fZ) ? ZZ.substr(fZ.length) : ZZ
+     function zk(kk, ek, Ck) {
+       for (let Xk = kk; Xk; Xk = Xk.next) {
+         let kk = hk(Xk.node);
+         if (kk) return kk(Ek.create(ek, Ck, Xk))
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3328-L3330` → after: `L3780-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3780-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3780-L3789) · [Before (L3328-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3328-L3330)

```diff
-       function pa(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vQ;
-         return sa(QZ(ZZ), QZ(fZ)) ? ZZ.substring(fZ.length) : void 0
+     function hk(kk) {
+       let ek = kk.type.prop(Lk);
+       if (ek) return ek;
+       let Ck, Xk = kk.firstChild;
+       if (Xk && (Ck = Xk.type.prop(Sk.h.closedBy))) {
+         let ek = kk.lastChild,
+           Xk = ek && Ck.indexOf(ek.name) > -1;
+         return kk => tk(kk, !0, 1, void 0, Xk && ! function(kk) {
+           return kk.pos == kk.options.simulateBreak && kk.options.simulateDoubleBreak
+         }(kk) ? ek.from : void 0)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3333-L3338` → after: `L3794-L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3794-L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3794-L3799) · [Before (L3333-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3333-L3338)

```diff
-       function ya(ZZ, fZ) {
-         let {
-           prefix: QZ,
-           suffix: aZ
-         } = ZZ;
-         return fZ.length >= QZ.length + aZ.length && sa(fZ, QZ) && TQ(fZ, aZ)
+     function Dk() {
+       return 0
+     }
+     class Ek extends jk {
+       constructor(kk, ek, Ck) {
+         super(kk.state, kk.options), this.base = kk, this.pos = ek, this.context = Ck
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3340-L3342` → after: `L3801-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3801-L3802) · [Before (L3340-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3340-L3342)

```diff
- 
-       function ra(ZZ, fZ) {
-         return QZ => ZZ(QZ) && fZ(QZ)
+       get node() {
+         return this.context.node
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3344-L3352` → after: `L3804-L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3804-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3804-L3805) · [Before (L3344-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3344-L3352)

```diff
- 
-       function Na() {
-         for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
-         return function() {
-           let ZZ;
-           for (const QZ of fZ)
-             if (ZZ = QZ(...arguments), ZZ) return ZZ;
-           return ZZ
-         }
+       static create(kk, ek, Ck) {
+         return new Ek(kk, ek, Ck)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3354-L3358` → after: `L3807-L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3807-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3807-L3808) · [Before (L3354-L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3354-L3358)

```diff
- 
-       function ga(ZZ) {
-         return function() {
-           return !ZZ(...arguments)
-         }
+       get textAfter() {
+         return this.textAfterPos(this.pos)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3360-L3364` → after: `L3810-L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3810-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3810-L3811) · [Before (L3360-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3360-L3364)

```diff
- 
-       function Ia(ZZ) {}
- 
-       function Ca(ZZ) {
-         return void 0 === ZZ ? void 0 : [ZZ]
+       get baseIndent() {
+         return this.baseIndentFor(this.node)
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3367-L3381` → after: `L3873-L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3873-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3873-L3880) · [Before (L3367-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3367-L3381)

```diff
-       function Ka(ZZ, fZ, QZ, aZ, sZ, GZ) {
-         GZ ?? (GZ = gQ);
-         let pZ = 0,
-           yZ = 0;
-         const rZ = ZZ.length,
-           NZ = fZ.length;
-         let gZ = !1;
-         for (; pZ < rZ && yZ < NZ;) {
-           const rZ = ZZ[pZ],
-             NZ = fZ[yZ],
-             IZ = QZ(rZ, NZ); - 1 === IZ ? (aZ(rZ), pZ++, gZ = !0) : 1 === IZ ? (sZ(NZ), yZ++, gZ = !0) : (GZ(NZ, rZ), pZ++, yZ++)
-         }
-         for (; pZ < rZ;) aZ(ZZ[pZ++]), gZ = !0;
-         for (; yZ < NZ;) sZ(fZ[yZ++]), gZ = !0;
-         return gZ
+     function Hk() {
+       let {
+         except: kk,
+         units: ek = 1
+       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return Ck => {
+         let Xk = kk && kk.test(Ck.textAfter);
+         return Ck.baseIndent + (Xk ? 0 : ek * Ck.unit)
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3384-L3392` → after: `L3885-L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3885-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3885-L3916) · [Before (L3384-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3384-L3392)

```diff
-       function va(ZZ) {
-         const fZ = [];
-         return ua(ZZ, fZ, void 0, 0), fZ
-       }
- 
-       function ua(ZZ, fZ, QZ, aZ) {
-         for (const sZ of ZZ[aZ]) {
-           let GZ;
-           QZ ? (GZ = QZ.slice(), GZ.push(sZ)) : GZ = [sZ], aZ === ZZ.length - 1 ? fZ.push(GZ) : ua(ZZ, fZ, GZ, aZ + 1)
+     function mk() {
+       return Tk.n.transactionFilter.of((kk => {
+         if (!kk.docChanged || !kk.isUserEvent("input.type") && !kk.isUserEvent("input.complete")) return kk;
+         let ek = kk.startState.languageDataAt("indentOnInput", kk.startState.selection.main.head);
+         if (!ek.length) return kk;
+         let Ck = kk.newDoc,
+           {
+             head: Xk
+           } = kk.newSelection.main,
+           Sk = Ck.lineAt(Xk);
+         if (Xk > Sk.from + vk) return kk;
+         let Tk = Ck.sliceString(Sk.from, Xk);
+         if (!ek.some((kk => kk.test(Tk)))) return kk;
+         let {
+           state: wk
+         } = kk, ik = -1, Gk = [];
+ ... (16 more added lines; see GitHub link above)
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3395-L3401` → after: `L3946-L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3946-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3946-L3958) · [Before (L3395-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3395-L3401)

```diff
- 
-       function qa(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           const QZ = ZZ.length;
-           let aZ = 0;
-           for (; aZ < QZ && fZ(ZZ[aZ]);) aZ++;
-           return ZZ.slice(0, aZ)
+       return function(kk, ek, Ck) {
+         let Xk = Jk(kk);
+         if (Xk.length < Ck) return null;
+         let Sk = null;
+         for (let Tk = Xk.resolveStack(Ck, 1); Tk; Tk = Tk.next) {
+           let wk = Tk.node;
+           if (wk.to <= Ck || wk.from > Ck) continue;
+           if (Sk && wk.from < ek) break;
+           let ik = wk.type.prop(gk);
+           if (ik && (wk.to < Xk.length - 50 || Xk.length == kk.doc.length || !Bk(wk))) {
+             let Xk = ik(wk, kk);
+             Xk && Xk.from <= Ck && Xk.from >= ek && Xk.to > Ck && (Sk = Xk)
+           }
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3403` → after: `L3960-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3960-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3960-L3977) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3403)

```diff
-       }
+         return Sk
+       }(kk, ek, Ck)
+     }
+ 
+     function ke(kk, ek) {
+       let Ck = ek.mapPos(kk.from, 1),
+         Xk = ek.mapPos(kk.to, -1);
+       return Ck >= Xk ? void 0 : {
+         from: Ck,
+         to: Xk
+       }
+     }
+     const ee = Tk.C.define({
+         map: ke
+       }),
+       Ce = Tk.C.define({
+ ... (2 more added lines; see GitHub link above)
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3405-L3410` → after: `L3979-L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L3979-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L3979-L4078) · [Before (L3405-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3405-L3410)

```diff
-       function za(ZZ, fZ) {
-         if (void 0 !== ZZ) {
-           const QZ = ZZ.length;
-           let aZ = 0;
-           for (; aZ < QZ && fZ(ZZ[aZ]);) aZ++;
-           return ZZ.slice(aZ)
+     function Xe(kk) {
+       let ek = [];
+       for (let {
+           head: Ck
+         }
+         of kk.state.selection.Ld) ek.some((kk => kk.from <= Ck && kk.to >= Ck)) || ek.push(kk.lineBlockAt(Ck));
+       return ek
+     }
+     const Se = Tk.D.define({
+       create: () => wk.c.none,
+       update(kk, ek) {
+         ek.isUserEvent("delete") && ek.changes.iterChangedRanges(((ek, Ck) => kk = oe(kk, ek, Ck))), kk = kk.map(ek.changes);
+         for (let Ck of ek.effects)
+           if (Ck.is(ee) && !we(kk, Ck.value.from, Ck.value.to)) {
+             let {
+               preparePlaceholder: Xk
+ ... (84 more added lines; see GitHub link above)
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3412-L3422` → after: `L4080-L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4080-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4080-L4092) · [Before (L3412-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3412-L3422)

```diff
-       }
- 
-       function ha() {
-         return "undefined" !== typeof process && !!process.nextTick && !process.browser && !0
-       }
-       var oa, na = (ZZ => (ZZ[ZZ.Off = 0] = "Off", ZZ[ZZ.Error = 1] = "Error", ZZ[ZZ.Warning = 2] = "Warning", ZZ[ZZ.Info = 3] = "Info", ZZ[ZZ.Verbose = 4] = "Verbose", ZZ))(na || {});
-       (ZZ => {
-         let fZ = 0;
- 
-         function QZ(fZ) {
-           return ZZ.currentLogLevel <= fZ
+       }, {
+         key: "Ctrl-Shift-]",
+         mac: "Cmd-Alt-]",
+         run: kk => {
+           if (!kk.state.field(Se, !1)) return !1;
+           let ek = [];
+           for (let Ck of Xe(kk)) {
+             let Xk = Te(kk.state, Ck.from, Ck.to);
+             Xk && ek.push(Ce.of(Xk), Ge(kk, Xk, !1))
+           }
+           return ek.length && kk.dispatch({
+             effects: ek
+           }), ek.length > 0
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3424-L3426` → after: `L4094-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4094-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4094-L4122) · [Before (L3424-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3424-L3426)

```diff
- 
-         function aZ(fZ, aZ) {
-           ZZ.loggingHost && QZ(fZ) && ZZ.loggingHost.log(fZ, aZ)
+       }, {
+         key: "Ctrl-Alt-[",
+         run: kk => {
+           let {
+             state: ek
+           } = kk, Ck = [];
+           for (let Xk = 0; Xk < ek.doc.length;) {
+             let Sk = kk.lineBlockAt(Xk),
+               Tk = Fk(ek, Sk.from, Sk.to);
+             Tk && Ck.push(ee.of(Tk)), Xk = (Tk ? kk.lineBlockAt(Tk.to) : Sk).to + 1
+           }
+           return Ck.length && kk.dispatch({
+             effects: ie(kk.state, Ck)
+           }), !!Ck.length
+         }
+       }, {
+ ... (13 more added lines; see GitHub link above)
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3429-L3442` → after: `L4134-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4134-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4134-L4258) · [Before (L3429-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3429-L3442)

```diff
-         function sZ(ZZ) {
-           aZ(3, ZZ)
-         }
-         var GZ;
-         ZZ.currentLogLevel = 2, ZZ.isDebugging = !1, ZZ.shouldLog = QZ, ZZ.log = sZ, (GZ = sZ = ZZ.log || (ZZ.log = {})).error = function(ZZ) {
-           aZ(1, ZZ)
-         }, GZ.warn = function(ZZ) {
-           aZ(2, ZZ)
-         }, GZ.log = function(ZZ) {
-           aZ(3, ZZ)
-         }, GZ.trace = function(ZZ) {
-           aZ(4, ZZ)
-         };
-         const pZ = {};
+     function ue(kk) {
+       let ek = [Se, Ae];
+       return kk && ek.push(de.of(kk)), ek
+     }
+ 
+     function Ke(kk, ek) {
+       let {
+         state: Ck
+       } = kk, Xk = Ck.facet(de), Sk = ek => {
+         let Ck = kk.lineBlockAt(kk.posAtDOM(ek.target)),
+           Xk = Te(kk.state, Ck.from, Ck.to);
+         Xk && kk.dispatch({
+           effects: Ce.of(Xk)
+         }), ek.preventDefault()
+       };
+       if (Xk.placeholderDOM) return Xk.placeholderDOM(kk, Sk, ek);
+ ... (109 more added lines; see GitHub link above)
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3445-L3465` → after: `L4261-L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4261-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4261-L4262) · [Before (L3445-L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3445-L3465)

```diff
-           return fZ >= ZZ
-         }
- 
-         function rZ(fZ, QZ) {
-           return !!yZ(fZ) || (pZ[QZ] = {
-             level: fZ,
-             assertion: ZZ[QZ]
-           }, ZZ[QZ] = gQ, !1)
-         }
- 
-         function NZ(ZZ, fZ) {
-           const QZ = new Error(ZZ ? `Debug Failure. ${ZZ}` : "Debug Failure.");
-           throw Error.captureStackTrace && Error.captureStackTrace(QZ, fZ || NZ), QZ
-         }
- 
-         function gZ(ZZ, fZ, QZ, aZ) {
- ... (5 more removed lines; see GitHub link above)
+           let ek = Gk.c.newName();
+           return (Ck || (Ck = Object.create(null)))["." + ek] = kk, ek
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3468-L3470` → after: `L4285-L4408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4285-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4285-L4408) · [Before (L3468-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3468-L3470)

```diff
-         function CZ(ZZ, fZ, QZ) {
-           for (const aZ of ZZ) IZ(aZ, fZ, QZ || CZ)
-         }
+     function le(kk) {
+       let ek = kk.facet(Ue);
+       return ek.length ? ek : kk.facet(Re)
+     }
+ 
+     function pe(kk, ek) {
+       let Ck, Xk = [fe];
+       return kk instanceof ye && (kk.module && Xk.push(wk.j.styleModule.of(kk.module)), Ck = kk.themeType), (null === ek || void 0 === ek ? void 0 : ek.fallback) ? Xk.push(Re.of(kk)) : Ck ? Xk.push(Ue.computeN([wk.j.darkTheme], (ek => ek.facet(wk.j.darkTheme) == ("dark" == Ck) ?  … [truncated]
+     }
+     class ne {
+       constructor(kk) {
+         this.markCache = Object.create(null), this.tree = Jk(kk.state), this.xe = this.buildDeco(kk, le(kk.state)), this.decoratedTo = kk.viewport.to
+       }
+       update(kk) {
+         let ek = Jk(kk.state),
+           Ck = le(kk.state),
+ ... (108 more added lines; see GitHub link above)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3472-L3474` → after: `L4410-L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4410-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4410-L4468) · [Before (L3472-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3472-L3474)

```diff
-         function KZ(ZZ) {
-           let fZ = arguments.length > 2 ? arguments[2] : void 0;
-           return NZ(`${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Illegal value:"} ${"object"===typeof ZZ&&Ef(ZZ,"kind")&&Ef(ZZ,"pos")?"SyntaxKind: "+nZ(ZZ.kind):JSON.stringify(ZZ)}`, fZ || KZ)
+     function Le(kk) {
+       let ek = [],
+         Ck = kk.matched ? Me : je;
+       return ek.push(Ck.range(kk.start.from, kk.start.to)), kk.end && ek.push(Ck.range(kk.end.from, kk.end.to)), ek
+     }
+ 
+     function ze(kk) {
+       let ek = [],
+         Ck = kk.facet(re);
+       for (let Xk of kk.selection.Ld) {
+         if (!Xk.empty) continue;
+         let Sk = te(kk, Xk.head, -1, Ck) || Xk.head > 0 && te(kk, Xk.head - 1, 1, Ck) || Ck.afterCursor && (te(kk, Xk.head, 1, Ck) || Xk.head < kk.doc.length && te(kk, Xk.head + 1, -1, Ck));
+         Sk && (ek = ek.concat(Ck.renderMatch(Sk, kk)))
+       }
+       return wk.c.set(ek, !0)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3476-L3485` → after: `L4470-L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4470-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4470-L4500) · [Before (L3476-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3476-L3485)

```diff
- 
-         function vZ(ZZ) {}
- 
-         function uZ(ZZ) {
-           if ("function" !== typeof ZZ) return "";
-           if (Ef(ZZ, "name")) return ZZ.name;
-           {
-             const fZ = Function.prototype.toString.call(ZZ),
-               QZ = /^function\s+([\w$]+)\s*\(/.exec(fZ);
-             return QZ ? QZ[1] : ""
+       }
+       return function(kk, ek, Ck, Xk, Sk, Tk, wk) {
+         if (Ck < 0 ? !ek : ek == kk.doc.length) return null;
+         let ik = Ck < 0 ? kk.sliceDoc(ek - 1, ek) : kk.sliceDoc(ek, ek + 1),
+           Gk = wk.indexOf(ik);
+         if (Gk < 0 || Gk % 2 == 0 != Ck > 0) return null;
+         let Vk = {
+             from: Ck < 0 ? ek - 1 : ek,
+             to: Ck > 0 ? ek + 1 : ek
+           },
+           Yk = kk.doc.iterRange(ek, Ck > 0 ? kk.doc.length : 0),
+           dk = 0;
+         for (let uk = 0; !Yk.next().done && uk <= Tk;) {
+           let kk = Yk.value;
+           Ck < 0 && (uk += kk.length);
+           let Tk = ek + uk * Ck;
+ ... (15 more added lines; see GitHub link above)
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3489-L3498` → after: `L4511-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4511-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4511-L4531) · [Before (L3489-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3489-L3498)

```diff
-         function qZ() {
-           let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             fZ = arguments.length > 2 ? arguments[2] : void 0;
-           const QZ = function(ZZ) {
-             const fZ = hZ.get(ZZ);
-             if (fZ) return fZ;
-             const QZ = [];
-             for (const sZ in ZZ) {
-               const fZ = ZZ[sZ];
-               "number" === typeof fZ && QZ.push([fZ, sZ])
+     function We(kk, ek, Ck, Xk, Sk, Tk, wk) {
+       let ik = Xk.parent,
+         Gk = {
+           from: Sk.from,
+           to: Sk.to
+         },
+         Vk = 0,
+         Yk = null === ik || void 0 === ik ? void 0 : ik.cursor();
+       if (Yk && (Ck < 0 ? Yk.childBefore(Xk.from) : Yk.childAfter(Xk.to)))
+         do {
+           if (Ck < 0 ? Yk.to <= Xk.from : Yk.from >= Xk.to) {
+             if (0 == Vk && Tk.indexOf(Yk.type.name) > -1 && Yk.from < Yk.to) {
+               let kk = Ie(Yk);
+               return {
+                 start: Gk,
+                 end: kk ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3500-L3509` → after: `L4533-L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4533-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4533-L4546) · [Before (L3500-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3500-L3509)

```diff
-             const aZ = Kf(QZ, ((ZZ, fZ) => SQ(ZZ[0], fZ[0])));
-             return hZ.set(ZZ, aZ), aZ
-           }(arguments.length > 1 ? arguments[1] : void 0);
-           if (0 === ZZ) return QZ.length > 0 && 0 === QZ[0][0] ? QZ[0][1] : "0";
-           if (fZ) {
-             const fZ = [];
-             let aZ = ZZ;
-             for (const [sZ, GZ] of QZ) {
-               if (sZ > ZZ) break;
-               0 !== sZ && sZ & ZZ && (fZ.push(GZ), aZ &= ~sZ)
+             if (se(Yk.type, Ck, wk)) Vk++;
+             else if (se(Yk.type, -Ck, wk)) {
+               if (0 == Vk) {
+                 let kk = Ie(Yk);
+                 return {
+                   start: Gk,
+                   end: kk && kk.from < kk.to ? {
+                     from: kk.from,
+                     to: kk.to
+                   } : void 0,
+                   matched: !1
+                 }
+               }
+               Vk--
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3511-L3524` → after: `L4548-L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4548-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4548-L4644) · [Before (L3511-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3511-L3524)

```diff
-             if (0 === aZ) return fZ.join("|")
-           } else
-             for (const [aZ, sZ] of QZ)
-               if (aZ === ZZ) return sZ;
-           return ZZ.toString()
-         }
-         ZZ.getAssertionLevel = function() {
-           return fZ
-         }, ZZ.setAssertionLevel = function(QZ) {
-           const aZ = fZ;
-           if (fZ = QZ, QZ > aZ)
-             for (const fZ of Hf(pZ)) {
-               const aZ = pZ[fZ];
-               void 0 !== aZ && ZZ[fZ] !== aZ.assertion && QZ >= aZ.level && (ZZ[fZ] = aZ, pZ[fZ] = void 0)
+           }
+         } while (Ck < 0 ? Yk.prevSibling() : Yk.nextSibling());
+       return {
+         start: Gk,
+         matched: !1
+       }
+     }
+     const He = Object.create(null),
+       ve = [Sk.n.none],
+       me = [],
+       Oe = Object.create(null),
+       ge = Object.create(null);
+     for (let [Fe, kC] of [
+         ["variable", "variableName"],
+         ["variable-2", "variableName.special"],
+         ["string-2", "string.special"],
+ ... (81 more added lines; see GitHub link above)
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3526-L3530` → after: `L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4646) · [Before (L3526-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3526-L3530)

```diff
-         }, ZZ.shouldAssert = yZ, ZZ.fail = NZ, ZZ.failBadSyntaxKind = function ZZ(fZ, QZ, aZ) {
-           return NZ(`${QZ||"Unexpected node."}\r\nNode ${nZ(fZ.kind)} was unexpected.`, aZ || ZZ)
-         }, ZZ.assert = gZ, ZZ.assertEqual = function ZZ(fZ, QZ, aZ, sZ, GZ) {
-           if (fZ !== QZ) {
-             NZ(`Expected ${fZ} === ${QZ}. ${aZ?sZ?`${aZ} ${sZ}`:aZ:""}`, GZ || ZZ)
+             Yk.push(Ck), Sk++, ek = Math.min(Ck.to, ek)
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3532-L3564` → after: `L4648-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4648-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4648-L4676) · [Before (L3532-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3532-L3564)

```diff
-         }, ZZ.assertLessThan = function ZZ(fZ, QZ, aZ, sZ) {
-           fZ >= QZ && NZ(`Expected ${fZ} < ${QZ}. ${aZ||""}`, sZ || ZZ)
-         }, ZZ.assertLessThanOrEqual = function ZZ(fZ, QZ, aZ) {
-           fZ > QZ && NZ(`Expected ${fZ} <= ${QZ}`, aZ || ZZ)
-         }, ZZ.assertGreaterThanOrEqual = function ZZ(fZ, QZ, aZ) {
-           fZ < QZ && NZ(`Expected ${fZ} >= ${QZ}`, aZ || ZZ)
-         }, ZZ.assertIsDefined = IZ, ZZ.checkDefined = function ZZ(fZ, QZ, aZ) {
-           return IZ(fZ, QZ, aZ || ZZ), fZ
-         }, ZZ.assertEachIsDefined = CZ, ZZ.checkEachDefined = function ZZ(fZ, QZ, aZ) {
-           return CZ(fZ, QZ, aZ || ZZ), fZ
-         }, ZZ.assertNever = KZ, ZZ.assertEachNode = function ZZ(fZ, QZ, aZ, sZ) {
-           rZ(1, "assertEachNode") && gZ(void 0 === QZ || oZ(fZ, QZ), aZ || "Unexpected node.", (() => `Node array did not pass test '${uZ(QZ)}'.`), sZ || ZZ)
-         }, ZZ.assertNode = function ZZ(fZ, QZ, aZ, sZ) {
-           rZ(1, "assertNode") && gZ(void 0 !== fZ && (void 0 === QZ || QZ(fZ)), aZ || "Unexpected node.", (() => `Node ${nZ(null==fZ?void 0:fZ.kind)} did not pass test '${uZ(QZ)}'.`), sZ || ZZ)
-         }, ZZ.assertNotNode = function ZZ(fZ, QZ, aZ, sZ) {
-           rZ(1, "assertNotNode") && gZ(void 0 === fZ || void 0 === QZ || !QZ(fZ), aZ || "Unexpected node.", (() => `Node ${nZ(fZ.kind)} should not have passed test '${uZ(QZ)}'.`), sZ || ZZ)
- ... (17 more removed lines; see GitHub link above)
+           ek = Math.min(ek, Qk);
+           let Tk = !1;
+           if (Yk.some((Ck => Ck.from == kk && (Ck.to == ek || ek == Qk))) && (Tk = kk == ek, !Tk && ek - kk < 10)) {
+             let Ck = kk - (Kk + uk.value.length);
+             Ck > 0 && (uk.next(Ck), Kk = kk);
+             for (let Xk = kk;;) {
+               if (Xk >= ek) {
+                 Tk = !0;
+                 break
+               }
+               if (!uk.lineBreak && Kk + uk.value.length > Xk) break;
+               Xk = Kk + uk.value.length, Kk += uk.value.length, uk.next()
+             }
+           }
+           let ik = jk(Yk);
+           if (Tk) Vk.add(kk, kk, Xk.c.widget({
+ ... (13 more added lines; see GitHub link above)
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3567-L3569` → after: `L4683-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4683-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4683-L4737) · [Before (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3567-L3569)

```diff
-         function cZ(ZZ) {
-           return qZ(ZZ, Ls, !0)
-         }
+     function Gk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         Xk = null;
+       return kk.between(Ck, 1e9, ((kk, Ck, Sk) => {
+         let {
+           spec: Tk
+         } = Sk;
+         if (!(ek && Tk.diagnostics.indexOf(ek) < 0))
+           if (Xk) {
+             if (Tk.diagnostics.indexOf(Xk.diagnostic) < 0) return !1;
+             Xk = new wk(Xk.from, Ck, Xk.diagnostic)
+           } else Xk = new wk(kk, Ck, ek || Tk.diagnostics[0])
+       })), Xk
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3571-L3572` → after: `L4739-L4797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4739-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4739-L4797) · [Before (L3571-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3571-L3572)

```diff
-         function bZ(ZZ) {
-           return qZ(ZZ, VG, !0)
+     function Pk(kk, ek, Ck) {
+       let Xk, {
+           diagnostics: Sk
+         } = kk.state.field(Qk),
+         Tk = -1,
+         wk = -1;
+       Sk.between(ek - (Ck < 0 ? 1 : 0), ek + (Ck > 0 ? 1 : 0), ((kk, Sk, ik) => {
+         let {
+           spec: Gk
+         } = ik;
+         if (ek >= kk && ek <= Sk && (kk == Sk || (ek > kk || Ck > 0) && (ek < Sk || Ck < 0))) return Xk = Gk.diagnostics, Tk = kk, wk = Sk, !1
+       }));
+       let ik = kk.state.facet(Uk).tooltipFilter;
+       return Xk && ik && (Xk = ik(Xk, kk.state)), Xk ? {
+         pos: Tk,
+         end: wk,
+ ... (43 more added lines; see GitHub link above)
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3574-L3576` → after: `L4799-L4834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4799-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4799-L4834) · [Before (L3574-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3574-L3576)

```diff
- 
-         function AZ(ZZ) {
-           return qZ(ZZ, YG, !0)
+       }],
+       yk = Xk.m.fromClass(class {
+         constructor(kk) {
+           this.view = kk, this.timeout = -1, this.set = !0;
+           let {
+             delay: ek
+           } = kk.state.facet(Uk);
+           this.lintTime = Date.now() + ek, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, ek)
+         }
+         run() {
+           clearTimeout(this.timeout);
+           let kk = Date.now();
+           if (kk < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - kk);
+           else {
+             this.set = !1;
+             let {
+ ... (20 more added lines; see GitHub link above)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3578-L3580` → after: `L4836-L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4836-L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4836-L4838) · [Before (L3578-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3578-L3580)

```diff
- 
-         function WZ(ZZ) {
-           return qZ(ZZ, aG, !0)
+         update(kk) {
+           let ek = kk.state.facet(Uk);
+           (kk.docChanged || ek != kk.startState.facet(Uk) || ek.needsRefresh && ek.needsRefresh(kk)) && (this.lintTime = Date.now() + ek.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, ek.delay)))
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3582-L3584` → after: `L4840-L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4840-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4840-L4841) · [Before (L3582-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3582-L3584)

```diff
- 
-         function SZ(ZZ) {
-           return qZ(ZZ, yG, !0)
+         force() {
+           this.set && (this.lintTime = Date.now(), this.run())
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3586-L3588` → after: `L4843-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4843-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4843-L4844) · [Before (L3586-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3586-L3588)

```diff
- 
-         function LZ(ZZ) {
-           return qZ(ZZ, uG, !0)
+         destroy() {
+           clearTimeout(this.timeout)
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3590-L3592` → after: `L4846-L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4846-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4846-L4882) · [Before (L3590-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3590-L3592)

```diff
- 
-         function eZ(ZZ) {
-           return qZ(ZZ, rG, !0)
+       });
+     const Uk = Sk.o.define({
+       combine: kk => ({
+         sources: kk.map((kk => kk.source)).filter((kk => null != kk)),
+         ...(0, Sk.R)(kk.map((kk => kk.config)), {
+           delay: 750,
+           markerFilter: null,
+           tooltipFilter: null,
+           needsRefresh: null,
+           hideOn: () => null
+         }, {
+           delay: Math.max,
+           markerFilter: Rk,
+           tooltipFilter: Rk,
+           needsRefresh: (kk, ek) => kk ? ek ? Ck => kk(Ck) || ek(Ck) : kk : ek,
+           hideOn: (kk, ek) => kk ? ek ? (Ck, Xk, Sk) => kk(Ck, Xk, Sk) || ek(Ck, Xk, Sk) : kk : ek,
+ ... (21 more added lines; see GitHub link above)
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3594-L3596` → after: `L4884-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4884-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4884-L4890) · [Before (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3594-L3596)

```diff
- 
-         function MZ(ZZ) {
-           return qZ(ZZ, Hs, !0)
+         of kk) {
+         for (let kk = 0; kk < Ck.length; kk++) {
+           let Xk = Ck[kk];
+           if (/[a-zA-Z]/.test(Xk) && !ek.some((kk => kk.toLowerCase() == Xk.toLowerCase()))) {
+             ek.push(Xk);
+             continue kk
+           }
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3598-L3613` → after: `L4892-L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4892-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4892-L4895) · [Before (L3598-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3598-L3613)

```diff
-         ZZ.formatSyntaxKind = nZ, ZZ.formatSnippetKind = function(ZZ) {
-           return qZ(ZZ, DG, !1)
-         }, ZZ.formatScriptKind = function(ZZ) {
-           return qZ(ZZ, tG, !1)
-         }, ZZ.formatNodeFlags = JZ, ZZ.formatNodeCheckFlags = function(ZZ) {
-           return qZ(ZZ, pG, !0)
-         }, ZZ.formatModifierFlags = cZ, ZZ.formatTransformFlags = bZ, ZZ.formatEmitFlags = AZ, ZZ.formatSymbolFlags = WZ, ZZ.formatTypeFlags = SZ, ZZ.formatSignatureFlags = LZ, ZZ.formatObjectFlags = eZ, ZZ.formatFlowFlags = MZ, ZZ.formatRelationComparisonResult = function(ZZ) {
-           return qZ(ZZ, Ms, !0)
-         }, ZZ.formatCheckMode = function(ZZ) {
-           return qZ(ZZ, lO, !0)
-         }, ZZ.formatSignatureCheckMode = function(ZZ) {
-           return qZ(ZZ, xO, !0)
-         }, ZZ.formatTypeFacts = function(ZZ) {
-           return qZ(ZZ, RO, !0)
-         };
-         let dZ, EZ, tZ = !1;
+         ek.push("")
+       }
+       return ek
+     }
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3615-L3631` → after: `L4897-L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4897-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4897-L4973) · [Before (L3615-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3615-L3631)

```diff
-         function iZ(ZZ) {
-           "__debugFlowFlags" in ZZ || Object.defineProperties(ZZ, {
-             __tsDebuggerDisplay: {
-               value() {
-                 const ZZ = 2 & this.flags ? "FlowStart" : 4 & this.flags ? "FlowBranchLabel" : 8 & this.flags ? "FlowLoopLabel" : 16 & this.flags ? "FlowAssignment" : 32 & this.flags ? "FlowTrueCondition" : 64 & this.flags ? "FlowFalseCondition" : 128 & this.flags ? "FlowSwitchCl … [truncated]
-                   fZ = -2048 & this.flags;
-                 return `${ZZ}${fZ?` (${MZ(fZ)})`:""}`
-               }
-             },
-             __debugFlowFlags: {
-               get() {
-                 return qZ(this.flags, Hs, !0)
-               }
-             },
-             __debugToString: {
-               value() {
- ... (1 more removed lines; see GitHub link above)
+     function nk(kk, ek, Ck) {
+       var Xk;
+       let Sk = Ck ? pk(ek.actions) : [];
+       return (0, Tk.c)("li", {
+         class: "cm-diagnostic cm-diagnostic-" + ek.severity
+       }, (0, Tk.c)("span", {
+         class: "cm-diagnosticText"
+       }, ek.renderMessage ? ek.renderMessage(kk) : ek.message), null === (Xk = ek.actions) || void 0 === Xk ? void 0 : Xk.map(((Ck, Xk) => {
+         let wk = !1,
+           ik = Xk => {
+             if (Xk.preventDefault(), wk) return;
+             wk = !0;
+             let Sk = Gk(kk.state.field(Qk).diagnostics, ek);
+             Sk && Ck.apply(kk, Sk.from, Sk.to)
+           },
+           {
+ ... (61 more added lines; see GitHub link above)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3634-L3862` → after: `L4977-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4977-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/363.js#L4977-L4979) · [Before (L3634-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/363.js#L3634-L3862)

```diff
-           })
-         }
- 
-         function HZ(ZZ) {
-           "__tsDebuggerDisplay" in ZZ || Object.defineProperties(ZZ, {
-             __tsDebuggerDisplay: {
-               value: ZZ => `NodeArray ${ZZ=String(ZZ).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
-             }
-           })
-         }
-         ZZ.attachFlowNodeDebugInfo = function(ZZ) {
-           return tZ && ("function" === typeof Object.setPrototypeOf ? (dZ || (dZ = Object.create(Object.prototype), iZ(dZ)), Object.setPrototypeOf(ZZ, dZ)) : iZ(ZZ)), ZZ
-         }, ZZ.attachNodeArrayDebugInfo = function(ZZ) {
-           tZ && ("function" === typeof Object.setPrototypeOf ? (EZ || (EZ = Object.create(Array.prototype), HZ(EZ)), Object.setPrototypeOf(ZZ, EZ)) : HZ(ZZ))
-         }, ZZ.enableDebugInfo = function() {
-           if (tZ) return;
- ... (213 more removed lines; see GitHub link above)
+           },
+           onclick: kk => {
+             for (let ek = 0; ek < this.items.length; ek++) this.items[ek].dom.contains(kk.target) && this.moveSelection(ek)
```
