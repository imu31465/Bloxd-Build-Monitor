# Changed — Bundle Modifications Report (Part 009 / 093)

- **Updated at**: `2026-12-30T00:03 JST`
- **Part**: `9 / 93` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (169 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 76. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L992` → after: `L1938-L1952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1938-L1952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1938-L1952) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L992)

```diff
-     function XZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
+     function hC() {
+       const {
+         t: kk
+       } = (0, Rk.D)(), {
+         isTouchScreen: ek,
+         isChatFoldedByPostMatch: Ck,
+         isUiHiddenByPostMatch: Xk,
+         isUiHiddenByCamera: Sk
+       } = (0, Ak.r)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), wk = (0, MC.e)("experimentalNewHud"), Gk = wk && ek && !Xk && !Ck, uk = (0, be.b)(), Kk = ek && uk, Jk = (0, Nk.y)(), [xk, ck] = (0, Tk.useState)(!1), yk = (0, Tk.use … [truncated]
+         Uk.current = kk, ck(kk)
+       }, pk = (0, Tk.useRef)(null), nk = (0, qC.e)(pk), {
+         messages: fk,
+         reportedPlayers: ak,
+         channel: qk
+       } = (0, dC.m)(), bk = (0, Tk.useRef)(0), rk = (0, Tk.useRef)(""), Mk = (0, Tk.useRef)(null);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L994-L1005` → after: `L1954-L1978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1954-L1978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1954-L1978) · [Before (L994-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L994-L1005)

```diff
-       if ("icon" === ZZ.kind) {
-         var NZ;
-         const aZ = QZ + uZ.VERTICAL_PADDING / 2,
-           yZ = null !== (NZ = ZZ.opacity) && void 0 !== NZ ? NZ : 1,
-           rZ = (0, vZ.c)(ZZ.icon);
-         var IZ;
-         if (rZ) return iZ(rZ, fZ, aZ, ZZ.size, null !== (IZ = ZZ.colour) && void 0 !== IZ ? IZ : "white", yZ, sZ), ZZ.size;
-         if ((0, vZ.j)(ZZ.icon, GZ.isItemName)) {
-           const QZ = GZ.rankIcon(ZZ.icon);
-           var hZ;
-           if (QZ) iZ(QZ, fZ, aZ, ZZ.size, null !== (hZ = ZZ.colour) && void 0 !== hZ ? hZ : "white", yZ, sZ);
-           return ZZ.size
+       jk = Mk, (0, Tk.useEffect)((() => {
+         if (!(0, TC.isIOS)()) return;
+         const kk = jk.current;
+         let ek = null;
+         const Ck = Ck => {
+             const Xk = Ck.changedTouches[0];
+             ek = "none" === getComputedStyle(kk).pointerEvents ? {
+               id: Xk.identifier,
+               y: Xk.clientY
+             } : null
+           },
+           Xk = Ck => {
+             const Xk = ek,
+               Sk = Xk && JC(Ck.changedTouches, Xk.id);
+             Sk && (Ck.preventDefault(), kk.scrollBy({
+               top: Xk.y - Sk.clientY,
+ ... (9 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1007-L1014` → after: `L1980-L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1980-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1980-L1986) · [Before (L1007-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1007-L1014)

```diff
-         const gZ = GZ.iconImage(ZZ.icon);
-         return gZ && pZ.push({
-           image: gZ,
-           x: fZ,
-           y: aZ,
-           size: ZZ.size,
-           opacity: yZ
-         }), ZZ.size
+       }), [jk]);
+       const [zk, hk] = (0, Tk.useState)(!1), [Dk, Ek] = (0, Tk.useState)(!1), sk = (0, Tk.useRef)(zk), Ik = (0, Tk.useRef)(null), tk = (0, Tk.useRef)(!1), Hk = (0, Tk.useRef)(null), vk = (0, Tk.useRef)(null), mk = (0, Tk.useRef)(null), Ok = (0, Tk.useRef)(null), gk = (0, Tk.useRe … [truncated]
+       gk.current = Ce;
+       const Bk = (0, Pk.i)();
+ 
+       function Fk() {
+         lk(!0), Ok.current.style.display = "flex", (0, TC.isIOS)() && mk.current.focus()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1016-L1039` → after: `L1988-L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1988-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1988-L1990) · [Before (L1016-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1016-L1039)

```diff
-       if ("bar" === ZZ.kind) return (0, CZ.m)(sZ, ZZ.bar, {
-         x: fZ,
-         y: QZ + (aZ - ZZ.height) / 2,
-         width: ZZ.width,
-         height: ZZ.height
-       }), ZZ.width;
-       if ("rank" === ZZ.kind) {
-         const pZ = null !== yZ && void 0 !== yZ ? yZ : LZ(ZZ, sZ, GZ);
-         return function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-           var yZ, rZ;
-           const {
-             rank: NZ
-           } = ZZ;
-           if (NZ.icon === gZ.j) return void(0, KZ.g)(GZ, fZ, QZ, aZ, sZ, ((ZZ, fZ, QZ, aZ, sZ, pZ) => {
-             HZ(GZ, ZZ, fZ, QZ, aZ, sZ, pZ)
-           }));
- ... (8 more removed lines; see GitHub link above)
+ 
+       function ke() {
+         yk.current = !1, lk(!1), mk.current.blur()
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1041-L1045` → after: `L1992-L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L1992-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L1992-L2014) · [Before (L1041-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1041-L1045)

```diff
-       if (0 === ZZ.text.length) return 0;
-       const oZ = zZ(ZZ);
-       sZ.font = oZ;
-       const nZ = null !== yZ && void 0 !== yZ ? yZ : sZ.measureText(ZZ.text).width;
-       return (0, CZ.u)(sZ, null !== (rZ = ZZ.opacity) && void 0 !== rZ ? rZ : 1, (() => {
+ 
+       function ee(kk) {
+         sk.current = kk, hk(kk)
+       }
+ 
+       function Ce() {
+         const kk = mk.current.value;
+         mk.current.value = "", Xe(kk)
+       }
+ 
+       function Xe(kk) {
+         (0, dC.j)(kk), (0, nC.i)(), bk.current = 0, ee(!1)
+       }
+ 
+       function Se(kk, ek) {
+         0 === bk.current && (rk.current = mk.current.value);
+ ... (7 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1047-L1054` → after: `L2016-L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2016-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2016-L2239) · [Before (L1047-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1047-L1054)

```diff
-         ! function(ZZ, fZ, QZ, aZ, sZ, GZ) {
-           const pZ = uZ.TEXT_SHADOW_WIDTH;
-           GZ.font = aZ, GZ.fillStyle = "black";
-           for (const yZ of [-1, 1])
-             for (const aZ of [-1, 1]) GZ.fillText(ZZ, fZ + pZ * yZ, QZ + pZ * aZ);
-           GZ.fillStyle = sZ, GZ.fillText(ZZ, fZ, QZ)
-         }(ZZ.text, fZ, dZ(QZ, aZ), oZ, null !== (GZ = ZZ.colour) && void 0 !== GZ ? GZ : "white", sZ)
-       })), nZ
+         let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         null === (kk = Hk.current) || void 0 === kk || kk.scroll(ek)
+       }
+       return (0, oC.e)(!0, xk, "ChatComponent", !0), (0, aC.e)("ChatOpen", xk), (0, Tk.useEffect)((() => ((0, nC.r)(xk), () => {
+           (0, nC.r)(!1)
+         })), [xk]), (0, fC.m)(), (0, Vk.h)("appManagerUpdated|menuStack", (() => {
+           (0, iC.u)() && lk(!1)
+         })), (0, Tk.useEffect)((() => {
+           mk.current.addEventListener("blur", (kk => {
+             if (null === mk.current) return;
+             Array.from(document.querySelectorAll(":hover")).some((kk => kk.classList.contains("ChatInputChannel") || kk.classList.contains("ChatMsgSelectWrapper"))) || ((0, TC.isMobile)() && yk.current && "" !== mk.current.value && gk.current(), lk(!1))
+           }));
+           const kk = kk => {
+             pk.current.contains(kk.target) || (0, GC.m)(kk.target) || lk(!1)
+           };
+           document.addEventListener("touchstart", kk, {
+ ... (208 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1057-L1058` → after: `L2249-L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2249-L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2249-L2262) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1057-L1058)

```diff
-     function dZ(ZZ, fZ) {
-       return ZZ + fZ - uZ.VERTICAL_PADDING + 5
+     function vC(kk, ek, Ck, Xk) {
+       kk.style.display = "";
+       const Sk = kk.offsetWidth,
+         Tk = kk.offsetHeight,
+         wk = Math.min(Math.max((ek.left + ek.right) / 2 - Sk / 2, 8), window.innerWidth - 8 - Sk);
+       let ik = ek.top - Ck - Tk;
+       const Gk = [...Xk].sort(((kk, ek) => ek.top - kk.top));
+       for (const Vk of Gk) wk < Vk.right && wk + Sk > Vk.left && ik < Vk.bottom && ik + Tk > Vk.top && (ik = Vk.top - 8 - Tk);
+       return ik < 8 ? (kk.style.display = "none", null) : (kk.style.transform = `translate(${wk-ek.left}px, ${ik-ek.top}px)`, {
+         left: wk,
+         top: ik,
+         right: wk + Sk,
+         bottom: ik + Tk
+       })
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1061-L1064` → after: `L2265-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2265-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2265-L2270) · [Before (L1061-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1061-L1064)

```diff
-     function EZ(ZZ, fZ, QZ, aZ) {
-       const sZ = dZ(fZ, QZ);
-       let GZ = fZ + QZ;
-       for (const pZ of ZZ) "text" === pZ.kind && pZ.text.length > 0 && (aZ.font = zZ(pZ), GZ = Math.max(GZ, sZ + Math.ceil(aZ.measureText(pZ.text).actualBoundingBoxDescent) + uZ.TEXT_SHADOW_WIDTH + 1));
+     function mC(kk) {
+       const ek = [];
+       for (const Ck of document.querySelectorAll(kk)) {
+         const kk = Ck.getBoundingClientRect();
+         kk.width > 0 && "visible" === getComputedStyle(Ck).visibility && ek.push(kk)
+       }
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1069-L1078` → after: `L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2275) · [Before (L1069-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1069-L1078)

```diff
-       for (const {
-           image: QZ,
-           x: aZ,
-           y: sZ,
-           size: GZ,
-           opacity: pZ
-         }
-         of ZZ) fZ.imageSmoothingEnabled = !1, (0, CZ.u)(fZ, pZ, (() => {
-         fZ.drawImage(QZ, aZ, sZ, GZ, GZ)
-       }))
+       return kk.clientX >= ek.left - 8 && kk.clientX <= ek.right + 8 && kk.clientY >= ek.top - 8 && kk.clientY <= ek.bottom + 8
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1080-L1085` → after: `L2277-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2277-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2277-L2336) · [Before (L1080-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1080-L1085)

```diff
- 
-     function iZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = aZ / Math.max(ZZ.width, ZZ.height);
-       (0, CZ.u)(pZ, GZ, (() => {
-         HZ(pZ, new Path2D(ZZ.path), fZ + (aZ - ZZ.width * yZ) / 2, QZ + (aZ - ZZ.height * yZ) / 2, yZ, sZ, "black")
-       }))
+     var gC = Ck(13848);
+     const NC = 1e3;
+     class BC {
+       constructor(kk) {
+         this.deps = kk, this.phase = "idle", this.armTimer = null, this.suspended = !1
+       }
+       get locked() {
+         return "locked" === this.phase
+       }
+       get offered() {
+         return "armed" === this.phase || "ready" === this.phase
+       }
+       target(kk) {
+         kk && "armed" === this.phase ? this.setPhase("ready") : kk || "ready" !== this.phase || this.setPhase("armed")
+       }
+       lift() {
+ ... (44 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1088-L1092` → after: `L2340-L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2340-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2340-L2349) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1088-L1092)

```diff
-     function HZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-       const yZ = uZ.TEXT_SHADOW_WIDTH;
-       for (const rZ of [-1, 1])
-         for (const GZ of [-1, 1]) PZ(ZZ, fZ, QZ + yZ * rZ, aZ + yZ * GZ, sZ, pZ);
-       PZ(ZZ, fZ, QZ, aZ, sZ, GZ)
+     function XX(kk) {
+       return kk.animate([{
+         strokeDashoffset: 1
+       }, {
+         strokeDashoffset: 0
+       }], {
+         delay: 400,
+         duration: 600,
+         fill: "forwards"
+       })
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1095-L1096` → after: `L2373-L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2373-L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2373-L2416) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1095-L1096)

```diff
-     function PZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
-       ZZ.save(), ZZ.translate(QZ, aZ), ZZ.scale(sZ, sZ), ZZ.fillStyle = GZ, ZZ.fill(fZ), ZZ.restore()
+     function TX(kk, ek) {
+       const Ck = (0, Tk.useRef)(ek);
+       Ck.current = ek;
+       const Xk = (0, Tk.useRef)(kk);
+       Xk.current = kk, (0, Tk.useEffect)((() => {
+         if (!kk) return;
+         const ek = kk => {
+             Ck.current(kk)
+           },
+           Xk = () => {
+             "hidden" === document.visibilityState && ek({
+               cause: "hidden"
+             })
+           },
+           Sk = () => {
+             ek({
+ ... (28 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1099-L1180` → after: `L2419-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2419-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2419-L2444) · [Before (L1099-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1099-L1180)

```diff
-     function UZ(ZZ, fZ, QZ) {
-       const aZ = "object" === typeof ZZ && null !== ZZ ? ZZ : {},
-         sZ = function(ZZ, fZ, QZ) {
-           if (!Array.isArray(ZZ) || 0 === ZZ.length) return [];
-           const aZ = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const GZ of bZ(ZZ, uZ.DEFAULT_FONT_SIZE, QZ)) {
-             if ("text" !== GZ.kind) {
-               aZ[aZ.length - 1].items.push({
-                 content: GZ,
-                 chars: 1,
-                 size: {
- ... (66 more removed lines; see GitHub link above)
+     function wX(kk, ek) {
+       const Ck = (0, Tk.useRef)(null),
+         Xk = (0, Tk.useRef)(ek);
+       return Xk.current = ek, (0, Tk.useEffect)((() => {
+         if (!kk) return;
+         const {
+           create: ek,
+           elementRef: Sk,
+           ringRef: Tk,
+           classPrefix: wk
+         } = Xk.current, ik = {
+           charging: `${wk}Charging`,
+           armed: `${wk}Armed`,
+           ready: `${wk}Ready`,
+           locked: `${wk}Locked`
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1183` → after: `L2451-L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2451-L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2451-L2481) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1183)

```diff
-           tZ(aZ, ZZ)
+         });
+         return Ck.current = Vk, () => {
+           Vk.cancel(), Ck.current = null
+         }
+       }), [kk]), TX(kk, (kk => {
+         const ek = Ck.current;
+         if (null === ek) return;
+         const {
+           keptBehindMovementPanels: Sk,
+           resizeEnds: Tk
+         } = Xk.current;
+         "unlock" === kk.cause && kk.keepsMovement && Sk || "resize" === kk.cause && !(Tk && kk.widthChanged) ? ek.suspendArming() : ek.suspend()
+       })), Ck
+     }
+     const iX = "data-joystick-tap";
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1187-L1196` → after: `L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2504) · [Before (L1187-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1187-L1196)

```diff
-     const kZ = [{
-       healthFraction: .25,
-       colour: "#ff0000"
-     }, {
-       healthFraction: .5,
-       colour: "#ffaa00"
-     }, {
-       healthFraction: 1,
-       colour: "#00ff00"
-     }];
+     var YX = Ck(4919);
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1198-L1203` → after: `L2506-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2506-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2506-L2539) · [Before (L1198-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1198-L1203)

```diff
-     function VZ(ZZ, fZ) {
-       const QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.foregroundColour;
-       if ("string" === typeof QZ) return QZ;
-       const aZ = [...Array.isArray(QZ) && QZ.length > 0 ? QZ : kZ].sort(((ZZ, fZ) => ZZ.healthFraction - fZ.healthFraction)),
-         sZ = aZ.find((ZZ => fZ <= ZZ.healthFraction));
-       return (null !== sZ && void 0 !== sZ ? sZ : aZ[aZ.length - 1]).colour
+     function dX(kk, ek, Ck) {
+       const Xk = function(kk, ek, Ck) {
+         const Xk = Ck.map((Ck => ({
+             left: Math.max(0, Ck.left),
+             top: Math.max(0, Ck.top),
+             right: Math.min(kk, Ck.right),
+             bottom: Math.min(ek, Ck.bottom)
+           }))).filter((kk => kk.right > kk.left && kk.bottom > kk.top)),
+           Sk = [...new Set([0, ek, ...Xk.flatMap((kk => [kk.top, kk.bottom]))])].sort(((kk, ek) => kk - ek)),
+           Tk = [];
+         for (let wk = 0; wk < Sk.length - 1; wk++) {
+           const ek = Sk[wk],
+             Ck = Sk[wk + 1],
+             ik = Xk.filter((kk => kk.top <= ek && kk.bottom >= Ck)).map((kk => [kk.left, kk.right])).sort(((kk, ek) => kk[0] - ek[0]));
+           let Gk = 0;
+           for (const [kk, Xk] of ik) kk > Gk && Tk.push({
+ ... (18 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1206-L1208` → after: `L2542-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2542-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2542-L2558) · [Before (L1206-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1206-L1208)

```diff
-     function DZ(ZZ, fZ) {
-       const QZ = ["#000000", "#ffffff"].map((QZ => (fZ.fillStyle = QZ, fZ.fillStyle = ZZ, fZ.fillStyle)));
-       return QZ[0] === QZ[1] && /^#[0-9a-f]{6}$/.test(QZ[0]) ? parseInt(`${QZ[0].slice(1)}ff`, 16) : null
+     function uX(kk, ek, Ck) {
+       let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
+       const Sk = [],
+         Tk = 2 * Ck / Xk;
+       for (let wk = 0; wk < Xk; wk++) {
+         const Xk = ek - Ck + wk * Tk,
+           ik = Xk + Tk,
+           Gk = Math.min(Math.max(ek, Xk), ik) - ek,
+           Vk = Math.sqrt(Math.max(0, Ck * Ck - Gk * Gk));
+         Sk.push({
+           left: kk - Vk,
+           top: Xk,
+           right: kk + Vk,
+           bottom: ik
+         })
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1212` → after: `L2563-L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2563-L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2563-L2601) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1212)

```diff
-       return "number" === typeof ZZ ? Math.max(0, Math.min(1, ZZ)) : null
+       const ek = kk.getBoundingClientRect(),
+         Ck = {
+           left: ek.left,
+           top: ek.top,
+           right: ek.right,
+           bottom: ek.bottom
+         },
+         Xk = (0, IC.i)(kk);
+       if (Xk.whole) return [Ck];
+       const Sk = function(kk) {
+           const ek = kk.right - kk.left,
+             Ck = kk.bottom - kk.top,
+             Xk = Math.min(ek, Ck) / 2,
+             Sk = (kk.left + kk.right) / 2,
+             Tk = (kk.top + kk.bottom) / 2;
+           return ek >= Ck ? [{
+ ... (23 more added lines; see GitHub link above)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1229` → after: `L2605-L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2605-L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2605-L2606) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1229)

```diff
-       return "object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ) ? void 0 : ZZ
+       const ek = kk.getBoundingClientRect();
+       return 0 === ek.width && 0 === ek.height || "visible" !== getComputedStyle(kk).visibility ? [] : [(0, KX.q)(ek, 44)]
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1234` → after: `L2610-L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2610-L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2610-L2647) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1234)

```diff
-       return "string" === typeof ZZ ? oZ(ZZ, fZ) : fZ
+       (0, Tk.useEffect)((() => {
+         const Ck = kk.current;
+         if (!ek || !Ck) return;
+         const Xk = () => {
+           const kk = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
+             ek = kk.find((kk => kk.classList.contains("TouchInteractHit")));
+           ek !== Sk && (Sk && Tk.unobserve(Sk), Sk = ek, ek && Tk.observe(ek));
+           const Xk = Array.from(document.querySelectorAll(Qe.c)),
+             wk = [...kk.flatMap((kk => QX(kk))), ...Xk.flatMap(JX)],
+             ik = function(kk, ek) {
+               const Ck = ek.map((ek => ({
+                 left: ek.left - kk.left,
+                 top: ek.top - kk.top,
+                 right: ek.right - kk.left,
+                 bottom: ek.bottom - kk.top
+               })));
+ ... (22 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1238-L1239` → after: `L2652-L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2652-L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2652-L2714) · [Before (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1238-L1239)

```diff
-       return Gf(ZZ.width, wZ)
-     }
+       let {
+         onMove: ek,
+         mode: Ck,
+         speedCurve: Xk,
+         autorun: Sk = !1,
+         keys: wk
+       } = kk;
+       const ik = (0, Tk.useRef)(null),
+         Gk = (0, Tk.useRef)(null),
+         Vk = (0, Tk.useRef)(null),
+         Yk = (0, Tk.useRef)(null),
+         uk = (0, Tk.useRef)(null),
+         Jk = (0, Tk.useRef)(null),
+         Pk = (0, Tk.useRef)(null),
+         xk = (0, Tk.useRef)(new VX).current,
+         ck = (0, Tk.useRef)(null),
+ ... (47 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1241-L1245` → after: `L2716-L2719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2716-L2719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2716-L2719) · [Before (L1241-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1241-L1245)

```diff
-     function yf(ZZ, fZ) {
-       var QZ;
-       const aZ = null !== (QZ = ZZ.applyTo) && void 0 !== QZ ? QZ : "both";
-       return "both" === aZ || aZ === fZ
-     }
+       function Ek() {
+         const kk = Vk.current.getBoundingClientRect();
+         Uk.current = vC(yk.current, kk, 80, mC(`.TouchInventoryKey, .TouchSprintKey, ${Qe.c}`)), lk.current = null !== Uk.current && OC(pk.current, Uk.current)
+       }
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1247-L1250` → after: `L2721-L2730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2721-L2730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2721-L2730) · [Before (L1247-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1247-L1250)

```diff
-     function rf(ZZ) {
-       const fZ = pf(ZZ);
-       return "glow" === ZZ.style ? fZ * jZ : Math.ceil(fZ / 2) + 1
-     }
+       function sk() {
+         const {
+           innerWidth: kk,
+           innerHeight: ek
+         } = window, Ck = (0, Qe.J)(zk, kk, ek, (0, Qe.S)(Zk, kk, ek), qk.current);
+         return {
+           left: Ck[3],
+           bottom: Ck[2]
+         }
+       }
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1252-L1274` → after: `L2732-L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2732-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2732-L2761) · [Before (L1252-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1252-L1274)

```diff
-     function Nf(ZZ, fZ, QZ) {
-       var aZ, sZ;
-       const GZ = null !== (aZ = af(ZZ.info)) && void 0 !== aZ ? aZ : {},
-         pZ = "string" === typeof ZZ.name ? ZZ.name : "",
-         yZ = GZ.subtitle;
-       if (Array.isArray(GZ.content) && 0 === GZ.content.length && !(Array.isArray(yZ) && yZ.length > 0)) return null;
-       const rZ = "number" === typeof ZZ.hideNameSeed ? ZZ.hideNameSeed : null,
-         NZ = "" === pZ || !0 === ZZ.mesh ? pZ : (0, TZ.e)(pZ, !QZ.canSeeRealPlayerNames, rZ);
-       if (!NZ && !GZ.content) return null;
-       const IZ = "string" === typeof ZZ.colour ? ZZ.colour : "default",
-         KZ = Object.hasOwn(gZ.s, IZ) ? gZ.s[IZ] : void 0,
-         vZ = GZ.content ? bZ(GZ.content, uZ.DEFAULT_FONT_SIZE, QZ, KZ) : [{
-           kind: "text",
-           text: NZ,
-           size: uZ.DEFAULT_FONT_SIZE,
-           colour: KZ
- ... (7 more removed lines; see GitHub link above)
+       function Ik() {
+         const {
+           innerWidth: kk,
+           innerHeight: ek
+         } = window, Ck = sk(), Xk = ak * kk / 100 + Ck.left, Sk = ik.current.offsetHeight || ek, Tk = ((0, ye.f)(kk, ek) ? xX.e : xX.d) + Ck.bottom;
+         return {
+           x: Math.min(kk - hk, Math.max(hk, Xk + xX.g + rk * kk)),
+           y: Math.min(Sk - hk, Math.max(hk, Sk - Tk + Mk * Sk))
+         }
+       }
+ 
+       function tk(kk) {
+         Vk.current.style.transform = `translate(${kk.x-hk}px, ${kk.y-hk}px)`
+       }
+ 
+       function Wk(kk) {
+ ... (14 more added lines; see GitHub link above)
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1276-L1280` → after: `L2763-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2763-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2763-L2767) · [Before (L1276-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1276-L1280)

```diff
-       for (const gZ of Array.isArray(ZZ.ranks) ? ZZ.ranks : []) {
-         const ZZ = JZ(gZ);
-         null !== ZZ && void 0 !== ZZ && ZZ.nameTag && ZZ.visible && qZ.push({
-           kind: "rank",
-           rank: ZZ
+ 
+       function mk() {
+         fk ? Wk("fixed_shown" === Ck) : "floating" === Ck && (Vk.current.style.display = "none"), ek({
+           x: 0,
+           y: 0
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1283-L1419` → after: `L2770-L2794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2770-L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2770-L2794) · [Before (L1283-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1283-L1419)

```diff
-       qZ.push(...vZ);
-       const oZ = zZ && "" !== pZ ? QZ.socialBadge(pZ) : null;
-       null !== oZ && qZ.push({
-         kind: "rank",
-         rank: BZ.h[oZ]
-       }), "number" === typeof ZZ.lg && qZ.push({
-         kind: "text",
-         text: ` ${ZZ.lg}m`,
-         size: uZ.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const nZ = yZ ? bZ(yZ, uZ.DEFAULT_SUBTITLE_FONT_SIZE, QZ) : null,
-         cZ = af(GZ.healthbar),
-         AZ = af(GZ.border),
-         WZ = Array.isArray(ZZ.effects) ? ZZ.effects.filter((ZZ => "string" === typeof ZZ && sf.has(ZZ))) : [],
-         SZ = eZ(qZ, fZ, QZ),
- ... (121 more removed lines; see GitHub link above)
+ 
+       function Ok() {
+         Jk.current = null, Pk.current = null, uk.current = null, Vk.current.classList.remove("Held"), Yk.current.style.transform = "translate(-50%, -50%)"
+       }
+ 
+       function gk(kk) {
+         Ok();
+         const Ck = Dk.current;
+         kk && null !== Ck && void 0 !== Ck && Ck.lift() ? ek({
+           x: 0,
+           y: -Ck.lockedSpeed
+         }) : (null === Ck || void 0 === Ck || Ck.cancel(), mk())
+       }
+ 
+       function Nk(kk) {
+         var ek;
+ ... (9 more added lines; see GitHub link above)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1421-L1437` → after: `L2796-L2835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2796-L2835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2796-L2835) · [Before (L1421-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1421-L1437)

```diff
-         },
-         bar: (ZZ, fZ) => {
-           const {
-             y: QZ
-           } = Cf, aZ = Math.round(gf);
-           if (!vf || AZ || "never" === (null === cZ || void 0 === cZ ? void 0 : cZ.display) || Math.abs(aZ - gf) > 1e-6 || !Number.isInteger(QZ) || !Number.isInteger(OZ)) return null;
-           if (iZ <= 0 || aZ > 0 || aZ + Nf < Math.ceil(YZ)) return null;
-           if (zf ??= Math.max(EZ(qZ, If, SZ.height, fZ), EZ(null !== nZ && void 0 !== nZ ? nZ : [], If + SZ.height, LZ.height, fZ)), !(zf <= QZ)) return null;
-           const sZ = {
-             top: QZ,
-             rows: iZ
-           };
-           if (null === ZZ) return {
-             ...sZ,
-             split: 0,
-             fill: 0,
- ... (1 more removed lines; see GitHub link above)
+         } else {
+           uk.current = {
+             x: kk.clientX,
+             y: kk.clientY
+           }, Vk.current.classList.remove("Resting", "Returning", "AutorunHome"), Vk.current.style.display = "block";
+           const ek = ik.current.getBoundingClientRect();
+           tk({
+             x: kk.clientX - ek.left,
+             y: kk.clientY - ek.top
+           }), Sk && (pk.current = {
+             clientX: kk.clientX,
+             clientY: kk.clientY
+           }, Ek())
+         }
+       }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1439-L1447` → after: `L2837-L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2837-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2837-L2838) · [Before (L1439-L1447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1439-L1447)

```diff
-           const GZ = Kf(ZZ),
-             pZ = DZ(GZ.fill, fZ),
-             yZ = GZ.back ? DZ(GZ.back, fZ) : 0;
-           return null === pZ || null === yZ ? null : {
-             ...sZ,
-             split: Math.max(0, aZ + GZ.filled),
-             fill: pZ,
-             back: yZ
-           }
+           const kk = lk.current;
+           lk.current = OC(Sk, Uk.current), lk.current !== kk && Tk.target(lk.current)
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1451` → after: `L2996-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2996-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L2996-L2997) · [Before (L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1451)

```diff
-     var gf = QZ(746);
+     const AX = .35,
+       yX = .22;
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1454-L1455` → after: `L3000-L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3000-L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3000-L3029) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1454-L1455)

```diff
-       const fZ = /(\d*\.?\d+)px/.exec(ZZ);
-       return fZ ? Number(fZ[1]) : null
+       if (kk < .1) return 0;
+       if (kk < AX) {
+         const ek = (kk - .1) / (AX - .1);
+         return .06 + .16 * ek * ek
+       }
+       return kk < .85 ? yX + .78 * (kk - AX) / .5 : 1
+     }
+     var RX = Ck(43051);
+     class lX extends BC {
+       constructor() {
+         super(...arguments), this.start = {
+           x: 0,
+           y: 0
+         }, this.moved = !1
+       }
+       press(kk, ek) {
+ ... (14 more added lines; see GitHub link above)
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1458-L1459` → after: `L3033-L3034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3033-L3034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3033-L3034) · [Before (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1458-L1459)

```diff
-     function Cf(ZZ) {
-       return ZZ.split(/[\s,]+/).pop()
+     function nX(kk, ek) {
+       return null === ek ? null : JC(kk.nativeEvent.changedTouches, ek.id)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1461-L1475` → after: `L3036-L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3036-L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3036-L3058) · [Before (L1461-L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1461-L1475)

```diff
-     let Kf = !1;
-     const vf = {
-         debug: !1,
-         align: "center",
-         vAlign: "middle",
-         fontSize: 14,
-         fontWeight: "",
-         fontStyle: "",
-         fontVariant: "",
-         font: "Arial",
-         lineHeight: null,
-         justify: !1,
-         drawText: function(ZZ, fZ, QZ, aZ, sZ, GZ) {
-           if (sZ <= 0 || GZ <= 0 || this.fontSize <= 0) return {
-             height: 0
+ 
+     function fX(kk) {
+       let {
+         lockable: ek
+       } = kk;
+       const {
+         t: Ck
+       } = (0, Rk.D)(), Xk = (0, Tk.useRef)(!1);
+       (0, RX.n)(EC.v.Jump, Xk);
+       const Sk = (0, Tk.useRef)(null),
+         wk = (0, Tk.useRef)(null),
+         ik = (0, Tk.useRef)(null),
+         Gk = (0, Tk.useRef)(null),
+         Vk = (0, Tk.useRef)(null),
+         Yk = (0, Tk.useRef)(null),
+         uk = (0, Tk.useRef)(!1),
+ ... (7 more added lines; see GitHub link above)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1477-L1489` → after: `L3060-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3060-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3060-L3092) · [Before (L1477-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1477-L1489)

```diff
-           const {
-             contextPx: pZ,
-             scale: yZ
-           } = this.setFont(ZZ);
-           if (1 !== yZ) {
-             ZZ.save();
-             try {
-               return ZZ.scale(yZ, yZ), {
-                 height: this.drawLines(ZZ, fZ, QZ / yZ, aZ / yZ, sZ / yZ, GZ / yZ, pZ).height * yZ
-               }
-             } finally {
-               ZZ.restore()
-             }
+           Xk.current && (Sk.current && (0, le.h)(Sk.current, !1), Kk(!1, kk))
+         },
+         Jk = wX(ek, {
+           create: kk => new lX(kk),
+           elementRef: Sk,
+           ringRef: wk,
+           classPrefix: "JumpLock",
+           keptBehindMovementPanels: !1,
+           resizeEnds: !1,
+           onArmed: () => {
+             const kk = Sk.current.getBoundingClientRect(),
+               ek = ik.current.parentElement,
+               Ck = ek.getBoundingClientRect(),
+               Xk = {
+                 left: Ck.left + ek.clientLeft,
+                 top: Ck.top + ek.clientTop,
+ ... (17 more added lines; see GitHub link above)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1491` → after: `L3094-L3097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3094-L3097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3094-L3097) · [Before (L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1491)

```diff
-           return this.drawLines(ZZ, fZ, QZ, aZ, sZ, GZ, pZ)
+         }),
+         Pk = kk => {
+           var ek;
+           Gk.current = null, null === (ek = Jk.current) || void 0 === ek || ek.cancel(), Qk(kk)
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1493-L1529` → after: `L3099-L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3099-L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3099-L3129) · [Before (L1493-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1493-L1529)

```diff
-         setFont: function(ZZ) {
-           const {
-             fontStyle: fZ,
-             fontVariant: aZ,
-             fontWeight: sZ,
-             fontSize: GZ,
-             font: pZ
-           } = this, yZ = [fZ, aZ, sZ, `${GZ}px`, pZ].filter(Boolean).join(" "), rZ = [
-             [sZ, `${GZ}px`, Cf(pZ)].filter(Boolean).join(" "), `${GZ}px sans-serif`
-           ], NZ = ZZ.font, gZ = function(ZZ, fZ, QZ) {
-             for (const aZ of fZ) {
-               ZZ.font = aZ;
-               const fZ = If(ZZ.font),
-                 sZ = Cf(aZ);
-               if (null !== fZ && Math.abs(fZ - QZ) <= .5 && ZZ.font.toLowerCase().includes(sZ.toLowerCase())) return aZ
-             }
- ... (21 more removed lines; see GitHub link above)
+         xk = (0, pX.e)((() => {
+           Pk()
+         })),
+         ck = kk => {
+           const ek = Gk.current;
+           var Ck;
+           return null === ek ? null !== (Ck = Jk.current) && void 0 !== Ck && Ck.locked ? null : "lifted" : nX(kk, ek) ? "lifted" : PC(kk.nativeEvent.touches, ek.id) ? null : "dropped"
+         };
+       return (0, dk.jsxs)(RX.b, {
+         ref: Sk,
+         slot: RX.f.Jump,
+         className: "JumpKey",
+         onTouchStart: kk => {
+           xk.onTouchStart(kk), (0, le.h)(kk.currentTarget, !0), null === Gk.current || PC(kk.nativeEvent.touches, Gk.current.id) || Pk();
+           const ek = kk.changedTouches[0];
+           var Ck;
+ ... (15 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1532-L1536` → after: `L3133-L3199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3133-L3199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3133-L3199) · [Before (L1532-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1532-L1536)

```diff
-         shrinkToFit: function(ZZ, fZ, QZ, aZ) {
-           const {
-             scale: sZ
-           } = this.setFont(ZZ), GZ = fZ => fZ.split("\n").reduce(((fZ, QZ) => Math.max(fZ, ZZ.measureText(QZ).width * sZ)), 0);
-           if (GZ((0, gf.Q)(fZ)) <= QZ) return 1;
+         onTouchEnd: kk => {
+           var ek;
+           xk.onTouchEnd(kk);
+           const Ck = ck(kk);
+           null !== Ck && ("dropped" !== Ck ? (Gk.current = null, null !== (ek = Jk.current) && void 0 !== ek && ek.lift() ? (0, le.h)(kk.currentTarget, !1) : Qk(kk.nativeEvent)) : Pk(kk.nativeEvent))
+         },
+         onTouchCancel: kk => {
+           xk.onTouchCancel(kk), null !== ck(kk) && Pk(kk.nativeEvent)
+         },
+         children: [(0, dk.jsx)(Lk.c, {
+           name: "arrow-up-from-line"
+         }), ek && (0, dk.jsxs)(dk.Fragment, {
+           children: [(0, dk.jsx)("span", {
+             className: "JumpLockBadge",
+             children: (0, dk.jsx)(Lk.c, {
+               name: "lock"
+ ... (51 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1538-L1550` → after: `L3201-L3214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3201-L3214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3201-L3214) · [Before (L1538-L1550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1538-L1550)

```diff
-             text: pZ,
-             rows: yZ,
-             rowHeight: rZ
-           } = this.wrapLines(ZZ, fZ, QZ / sZ), NZ = pZ.split("\n"), gZ = ZZ => (ZZ + 1) * rZ * sZ, IZ = ZZ => "" !== ZZ.trim(), CZ = yZ.findIndex(IZ), KZ = [...yZ].reverse().findIndex(IZ), vZ = gZ(yZ.length - 2 * CZ) > aZ + .8 * this.fontSize, uZ = gZ(yZ.length - 2 * KZ - 2) > aZ … [truncated]
-           if (yZ.length === NZ.length || !vZ && !uZ) return 1;
-           const qZ = NZ.map((ZZ => ZZ.trim()));
-           return 1 === new Set(qZ.join("").replaceAll("\ufe0f", "")).size ? 1 : Math.max(.4, Math.min(.99 * QZ / GZ(pZ), aZ / gZ(NZ.length)))
-         },
-         drawLines: function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
-           const yZ = QZ + sZ,
-             rZ = aZ + GZ;
-           let NZ, gZ = aZ + GZ / 2 + pZ / 2;
-           "right" === this.align ? (NZ = yZ, ZZ.textAlign = "right") : "left" === this.align ? (NZ = QZ, ZZ.textAlign = "left") : (NZ = QZ + sZ / 2, ZZ.textAlign = "center");
+             pointerId: Ck
+           } = ek, Xk = kk => {
+             kk.pointerId !== Ck && Vk()
+           };
+           window.addEventListener("pointerdown", Xk, {
+             capture: !0
+           });
+           let Sk = () => {};
+           if (null === Qk.gameBridge.untilState("hotbar")) {
+             const kk = Qk.gameBridge.latest("hotbar").selectedSlot;
+             Sk = Qk.gameBridge.subscribe("hotbar", (ek => {
+               ek.selectedSlot !== kk && Vk()
+             }))
+           }
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1552-L1560` → after: `L3216-L3231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3216-L3231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3216-L3231) · [Before (L1552-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1552-L1560)

```diff
-             rows: IZ,
-             rowHeight: CZ
-           } = this.wrapLines(ZZ, fZ, sZ), KZ = CZ * (IZ.length - 1), vZ = KZ / 2;
-           let uZ = aZ;
-           "top" === this.vAlign ? gZ = aZ + pZ : "bottom" === this.vAlign ? (gZ = rZ - KZ, uZ = rZ) : (uZ = aZ + GZ / 2, gZ -= vZ), IZ.forEach((fZ => {
-             fZ = fZ.trim(), ZZ.fillText(fZ, NZ, gZ), gZ += CZ
-           })), this.debug && (ZZ.lineWidth = 3, ZZ.strokeStyle = "#00909e", ZZ.strokeRect(QZ, aZ, sZ, GZ), ZZ.lineWidth = 2, ZZ.strokeStyle = "#f6d743", ZZ.beginPath(), ZZ.moveTo(NZ, aZ), ZZ.lineTo(NZ, rZ), ZZ.stroke(), ZZ.strokeStyle = "#ff6363", ZZ.beginPath(), ZZ.moveTo(QZ, uZ … [truncated]
-           return {
-             height: KZ + CZ
+             isTrusted: Tk
+           } = ek;
+           ik.current = {
+             pointerId: Ck,
+             ring: XX(wk.current),
+             stopWatching: () => {
+               window.removeEventListener("pointerdown", Xk, {
+                 capture: !0
+               }), Sk()
+             },
+             timer: setTimeout((() => {
+               Gk(), (0, sC.f)(EC.v.DropStack, {
+                 isTrusted: Tk,
+                 timeStamp: performance.now()
+               }) && gC.h.play("lockLocked")
+             }), NC)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1563-L1565` → after: `L3234-L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3234-L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3234-L3273) · [Before (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1563-L1565)

```diff
-         wrapLines: function(ZZ, fZ, QZ) {
-           for (const pZ of fZ) {
-             ZZ.measureText(pZ).width >= QZ && (fZ = fZ.replace(pZ, ""))
+         onPointerUp: Yk,
+         onPointerCancel: Yk,
+         onPointerMove: kk => {
+           null !== ik.current && (ik.current.pointerId !== kk.pointerId || OC(kk, kk.currentTarget.getBoundingClientRect()) || Vk())
+         },
+         children: [(0, dk.jsx)(Lk.c, {
+           name: "hand-holding-box"
+         }), (0, dk.jsx)(SX, {
+           ref: wk,
+           className: "DropKeyRing"
+         })]
+       }) : null
+     }
+     var qX = Ck(13844);
+ 
+     function bX(kk) {
+ ... (24 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1567-L1589` → after: `L3275-L3336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3275-L3336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3275-L3336) · [Before (L1567-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1567-L1589)

```diff
-           fZ = (0, gf.Q)(fZ);
-           const aZ = [],
-             sZ = fZ.split("\n"),
-             GZ = this.justify ? ZZ.measureText("\u200a").width : 0;
-           return sZ.forEach((fZ => {
-             let sZ = ZZ.measureText(fZ).width;
-             if (sZ <= QZ) aZ.push(fZ);
-             else {
-               let pZ = fZ;
-               const yZ = QZ;
-               let rZ, NZ, gZ;
-               for (sZ = ZZ.measureText(pZ).width; sZ > yZ;) {
-                 for (rZ = 0, NZ = 0, gZ = ""; NZ < yZ;) rZ++, gZ = pZ.substr(0, rZ), NZ = ZZ.measureText(gZ).width;
-                 rZ--, gZ = gZ.substr(0, rZ);
-                 const fZ = rZ;
-                 if (" " !== pZ.substr(rZ, 1)) {
- ... (7 more removed lines; see GitHub link above)
+         }), [ek, kk]), [ek, () => {
+           Ck(!0)
+         }]
+       }(uk);
+       return (0, Tk.useEffect)((() => {
+         Xk && !Sk || (0, qX.j)(!0)
+       }), [Xk, Sk]), (0, Tk.useEffect)((() => () => {
+         (0, qX.j)(!0)
+       }), []), Yk || Kk ? (0, dk.jsx)("div", {
+         ref: uk,
+         className: Yk ? ik()("TouchSprintHit", {
+           AtHome: ek
+         }) : void 0,
+         role: "switch",
+         "data-click-sound": "off",
+         "aria-checked": wk,
+ ... (46 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1591-L1594` → after: `L3338-L3346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3338-L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3338-L3346) · [Before (L1591-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1591-L1594)

```diff
-           })), {
-             text: fZ,
-             rows: aZ,
-             rowHeight: this.lineHeight ? this.lineHeight : this.getTextHeight(ZZ, fZ)
+         }, this.onMove = kk => {
+           this.releaseMissing(kk.touches);
+           for (let ek = 0; ek < kk.changedTouches.length; ek++) {
+             const {
+               identifier: Ck,
+               clientX: Xk,
+               clientY: Sk
+             } = kk.changedTouches[ek], Tk = this.followed.get(Ck);
+             Tk && jX(Tk, Xk, Sk)
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1596-L1619` → after: `L3348-L3351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3348-L3351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3348-L3351) · [Before (L1596-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1596-L1619)

```diff
-         },
-         getTextHeight: function(ZZ, fZ) {
-           const QZ = ZZ.textBaseline;
-           ZZ.textBaseline = "bottom";
-           const {
-             actualBoundingBoxAscent: aZ
-           } = ZZ.measureText(fZ);
-           return ZZ.textBaseline = QZ, aZ
-         },
-         justifyLine: function(ZZ, fZ, QZ, aZ, sZ) {
-           const GZ = fZ.trim(),
-             pZ = ZZ.measureText(GZ).width,
-             yZ = GZ.split(/\s+/).length - 1,
-             rZ = Math.floor((sZ - pZ) / QZ);
-           if (yZ <= 0 || rZ <= 0) return GZ;
-           const NZ = Math.floor(rZ / yZ);
- ... (8 more removed lines; see GitHub link above)
+         }, this.onEnd = kk => {
+           for (let ek = 0; ek < kk.changedTouches.length; ek++) this.release(kk.changedTouches[ek].identifier)
+         }, this.onVisibilityChange = () => {
+           document.hidden && this.releaseAll()
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1621-L1623` → after: `L3353-L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3353-L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3353-L3400) · [Before (L1621-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1621-L1623)

```diff
-       },
-       uf = 256,
-       qf = 1024,
+       }
+       start() {
+         const kk = {
+           passive: !0
+         };
+         return document.addEventListener("touchstart", this.onStart, kk), document.addEventListener("touchmove", this.onMove, kk), document.addEventListener("touchend", this.onEnd, kk), document.addEventListener("touchcancel", this.onEnd, kk), document.addEventListener("visibilit … [truncated]
+           document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychang … [truncated]
+         }
+       }
+       releaseMissing(kk) {
+         for (const ek of [...this.followed.keys()]) PC(kk, ek) || this.release(ek)
+       }
+       releaseAll() {
+         for (const kk of [...this.followed.keys()]) this.release(kk)
+       }
+       release(kk) {
+ ... (32 more added lines; see GitHub link above)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1625-L1626` → after: `L3402-L3403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3402-L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3402-L3403) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1625-L1626)

```diff
-         width: 1,
-         height: 7 / 8
+         android: "touchHint:threeFingerAndroid",
+         ios: "touchHint:threeFingerIos"
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1628-L1645` → after: `L3405-L3406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3405-L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3405-L3406) · [Before (L1628-L1645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1628-L1645)

```diff
-     var hf = QZ(8271);
-     const of = {
-       leaderboard: ""
-     };
-     var nf = QZ(42205),
-       Jf = QZ(42120);
-     const bf = 2048,
-       Af = 256,
-       Wf = 10,
-       Sf = 4,
-       Lf = 65536,
-       ef = new TextDecoder;
-     let Mf = nf.v,
-       Xf = -1;
-     const df = new Map,
-       Ef = new Map;
- ... (2 more removed lines; see GitHub link above)
+     let DX = 0,
+       EX = !1;
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1647-L1672` → after: `L3408-L3442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3408-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3408-L3442) · [Before (L1647-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1647-L1672)

```diff
-     function Pf(ZZ, fZ) {
-       const QZ = Hf.encode(JSON.stringify(fZ)),
-         aZ = new Uint8Array(QZ.length + 1);
-       return aZ[0] = ZZ, aZ.set(QZ, 1), aZ
-     }
-     const Uf = {
-         name: "Ag",
-         info: null,
-         colour: "default",
-         ranks: [],
-         effects: [],
-         health: .5,
-         lg: null,
-         hideNameSeed: null
-       },
-       kf = [Pf(Jf.c.Nametag, Uf), Pf(Jf.c.Nametag, {
- ... (10 more removed lines; see GitHub link above)
+     function sX() {
+       const kk = new Set;
+       let ek = -1 / 0,
+         Ck = -1 / 0,
+         Xk = null,
+         Tk = 0;
+       const wk = () => {
+           kk.clear()
+         },
+         ik = wk => {
+           if (wk.touches.length > 0) return;
+           for (let ek = 0; ek < wk.changedTouches.length; ek++) kk.add(wk.changedTouches[ek].identifier);
+           const ik = kk.size;
+           if (ik < 3 || !(0, oX.q)()) return;
+           if (Tk = ik, null !== Xk) return;
+           const Gk = performance.now(),
+ ... (19 more added lines; see GitHub link above)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1674-L1678` → after: `L3444-L3445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3444-L3445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3444-L3445) · [Before (L1674-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1674-L1678)

```diff
-         shown: null
-       }), ...aZ.b.map(((ZZ, fZ) => Pf(Jf.c.Board, {
-         shared: {
-           text: "Ag",
-           textSize: fZ
+         Gk = () => {
+           Ck = performance.now()
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1680-L1682` → after: `L3447-L3464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3447-L3464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3447-L3464) · [Before (L1680-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1680-L1682)

```diff
-         w: 0,
-         h: 0
-       })))];
+         Vk = () => {
+           ek = performance.now()
+         },
+         Yk = {
+           capture: !0,
+           passive: !0
+         };
+       return document.addEventListener("touchstart", wk, Yk), document.addEventListener("touchcancel", ik, Yk), document.addEventListener("visibilitychange", Gk), window.addEventListener("blur", Vk), window.addEventListener("resize", Gk), window.addEventListener("orientationchang … [truncated]
+         document.removeEventListener("touchstart", wk, Yk), document.removeEventListener("touchcancel", ik, Yk), document.removeEventListener("visibilitychange", Gk), window.removeEventListener("blur", Vk), window.removeEventListener("resize", Gk), window.removeEventListener("ori … [truncated]
+       }
+     }
+     var IX = Ck(43058);
+     const tX = () => {
+       const kk = (0, qe.o)(),
+         ek = (0, Nk.z)(),
+         Ck = (0, tk.d)();
+ ... (2 more added lines; see GitHub link above)
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1685-L1696` → after: `L3467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3467) · [Before (L1685-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1685-L1696)

```diff
-       nf.l.load().then((() => {
-         if (ZZ()) return;
-         const fZ = "undefined" === typeof document ? (0, pZ.d)(1, 1, {
-           willReadFrequently: !0
-         }) : document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         });
-         fZ && function(ZZ) {
-           const fZ = kf.map((fZ => xf(fZ, ZZ)));
-           Bf(kf[0], wf())
-         }(fZ.canvas)
-       }))
+       (0, IC.o)(kk.x, kk.y), 0 === kk.x && 0 === kk.y || Kk.k.Xd("stickMoved")
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1698` → after: `L3469-L3525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3469-L3525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3469-L3525) · [Before (L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1698)

```diff
-     let Df = nf.B;
+     const HX = (0, Tk.memo)((function() {
+         const kk = tX(),
+           ek = (0, be.b)(),
+           {
+             joystickMode: Ck,
+             touchSpeedCurve: Xk,
+             autorun: Sk
+           } = (0, Ak.r)(["clientEscMenuOptions"]).clientEscMenuOptions;
+         return (0, Tk.useEffect)((() => ((0, tC.h)(EC.x.TouchControls, EC.x.TouchControls), () => {
+           (0, tC.h)(EC.x.TouchControls, 0), (0, IC.o)(0, 0)
+         })), []), (0, Tk.useEffect)(sX, []), (0, dk.jsx)("div", {
+           className: ik()("TouchMovementWrapper", {
+             Hidden: kk,
+             UnderInventory: ek
+           }),
+           "data-camera-keeper": "",
+ ... (41 more added lines; see GitHub link above)
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1701` → after: `L3528-L3546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3528-L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3528-L3546) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1701)

```diff
-       df.clear(), Ef.clear()
+       const kk = (0, yk.i)("canCrouch"),
+         ek = (0, mk.i)("crouching"),
+         {
+           keyRef: Ck,
+           handlers: Xk
+         } = (0, RX.m)(EC.v.Crouch, !1 !== kk),
+         Sk = (0, IX.i)();
+       return !1 === kk ? null : (0, dk.jsx)(RX.b, {
+         ref: Ck,
+         slot: RX.f.Crouch,
+         className: ik()("CrouchKey", {
+           CrouchKeyHinted: Sk
+         }),
+         lit: ek,
+         ...Xk,
+         children: (0, dk.jsx)(Lk.c, {
+ ... (3 more added lines; see GitHub link above)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1704-L1706` → after: `L3549-L3566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3549-L3566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3549-L3566) · [Before (L1704-L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1704-L1706)

```diff
-     function Of(ZZ, fZ) {
-       const QZ = ZZ.get(fZ);
-       return void 0 !== QZ && (ZZ.delete(fZ), ZZ.set(fZ, QZ)), QZ
+     function OX() {
+       const {
+         t: kk
+       } = (0, Rk.D)(), ek = (0, yk.i)("canUseZoomKey"), {
+         keyRef: Ck,
+         handlers: Xk
+       } = (0, RX.m)(EC.v.Zoom, !1 !== ek);
+       return !1 === ek ? null : (0, dk.jsx)(RX.b, {
+         ref: Ck,
+         slot: RX.f.Zoom,
+         className: "ZoomKey",
+         role: "img",
+         "aria-label": kk("touchKeys:zoom"),
+         ...Xk,
+         children: (0, dk.jsx)(Lk.c, {
+           name: "magnifying-glass-plus"
+ ... (2 more added lines; see GitHub link above)
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1709-L1710` → after: `L3587-L3597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3587-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3587-L3597) · [Before (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1709-L1710)

```diff
-     function Ff(ZZ, fZ, QZ) {
-       ZZ.set(fZ, QZ), ZZ.size > Af && ZZ.delete(ZZ.keys().next().value)
+     function CS(kk, ek, Ck, Xk) {
+       return {
+         id: JSON.stringify(ek),
+         render: Sk => (0, dk.jsx)(TS, {
+           code: kk,
+           slot: Sk,
+           icon: ek,
+           label: Xk,
+           hidden: Ck
+         })
+       }
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1714-L1733` → after: `L3601-L3607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3601-L3607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3601-L3607) · [Before (L1714-L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1714-L1733)

```diff
-       const {
-         rest: QZ,
-         health: aZ
-       } = function(ZZ) {
-         const fZ = ZZ.lastIndexOf(OZ) + OZ.length,
-           QZ = ZZ.indexOf(",", fZ),
-           aZ = ZZ.slice(fZ, QZ),
-           sZ = "null" === aZ ? null : Number(aZ);
-         return fZ < OZ.length || QZ < 0 || Number.isNaN(sZ) ? {
-           rest: ZZ,
-           health: YZ(JSON.parse(ZZ).health)
-         } : {
-           rest: ZZ.slice(0, fZ) + ZZ.slice(QZ),
-           health: YZ(sZ)
-         }
-       }(ZZ);
- ... (4 more removed lines; see GitHub link above)
+       return {
+         id: "fly",
+         render: Ck => (0, dk.jsx)(SS, {
+           slot: Ck,
+           flying: kk,
+           label: ek
+         })
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1737-L1800` → after: `L3611-L3748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3611-L3748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3611-L3748) · [Before (L1737-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1737-L1800)

```diff
-     function Rf(ZZ, fZ, QZ) {
-       if (ZZ === Jf.c.Nametag) {
-         const {
-           layout: ZZ,
-           health: aZ
-         } = Tf(fZ, QZ);
-         return ZZ && {
-           width: ZZ.width,
-           height: ZZ.height,
-           draw: fZ => {
-             ZZ.draw(fZ, aZ)
-           }
-         }
-       }
-       if (ZZ === Jf.c.MultilineText) {
-         var sZ;
- ... (48 more removed lines; see GitHub link above)
+     function SS(kk) {
+       let {
+         slot: ek,
+         flying: Ck,
+         label: Xk
+       } = kk;
+       return (0, dk.jsx)(RX.b, {
+         slot: ek,
+         className: "FlyKey",
+         lit: Ck,
+         label: Xk,
+         ...(0, RX.i)(((kk, ek) => {
+           (0, sC.s)(EC.v.Fly, kk, ek)
+         })),
+         children: (0, dk.jsx)(Lk.c, {
+           name: "feather-pointed"
+ ... (122 more added lines; see GitHub link above)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1803-L1812` → after: `L3751-L3873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3751-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3751-L3873) · [Before (L1803-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1803-L1812)

```diff
-       }(JSON.parse(fZ), Mf);
-       if (ZZ === Jf.c.Leaderboard) return function(ZZ, fZ, QZ) {
-         var aZ;
-         const sZ = (0, hf.i)(ZZ.opts, of),
-           GZ = (0, hf.d)(sZ, QZ),
-           pZ = {
-             top: (0, hf.h)(sZ, (0, hf.m)(ZZ.top)),
-             around: null !== (aZ = ZZ.around) && void 0 !== aZ ? aZ : null,
-             showPlayerText: fZ.canSeePlayerWrittenText,
-             localPlayerDbId: fZ.localPlayerDbId
+         Ck ||= wk.includes("+")
+       }
+       return ek
+     }
+ 
+     function KS(kk) {
+       return "string" === typeof kk ? "" : {
+         ...kk,
+         str: ""
+       }
+     }
+ 
+     function QS(kk, ek) {
+       const Ck = uS(kk),
+         Xk = uS(ek);
+       if (null === Ck || null === Xk || kk.length !== ek.length || Ck.part !== Xk.part || Ck.before !== Xk.before) return null;
+ ... (107 more added lines; see GitHub link above)
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1814-L1817` → after: `L3875-L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R3875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L3875-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L3875-L4208) · [Before (L1814-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1814-L1817)

```diff
-         return {
-           width: GZ.pixelWidth,
-           height: GZ.pixelHeight,
-           draw: ZZ => {
+           wk.current = setInterval(kk, 200), Ck.current + 200 < Date.now() && kk()
+         }
+         for (; Sk.current.length > 4;) Yk()
+       })), (0, Vk.h)("forceFlyingMiddleMessage", (kk => {
+         let {
+           content: ek,
+           TX: Ck,
+           angle: Xk,
+           wX: Sk
+         } = kk;
+         Gk(ek, Ck, Xk, Sk, !0)
+       })), (0, Tk.useEffect)((() => () => {
+         clearInterval(wk.current), wk.current = null;
+         for (const ek of kk.current) clearTimeout(ek.removeTimeout)
+       }), []), (0, GS.f)(kk.current.some((kk => kk.isMessage))), (0, dk.jsx)("div", {
+         className: "FlyingMiddleTextWrapper",
+ ... (318 more added lines; see GitHub link above)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1819-L1822` → after: `L4210-L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4210-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L4210-L4384) · [Before (L1819-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1819-L1822)

```diff
-               a: fZ,
-               d: QZ
-             } = ZZ.getTransform();
-             (0, hf.b)(ZZ, Math.round(GZ.pixelWidth * fZ), Math.round(GZ.pixelHeight * QZ), GZ, sZ, pZ)
+               top: kk,
+               bottom: ek,
+               left: wk,
+               right: ik,
+               height: Gk
+             } = Xk.getBoundingClientRect();
+             Tk = Gk;
+             let Vk = 0;
+             if (Ak.b.get("isTouchScreen") && window.matchMedia(ye.c).matches) {
+               const Xk = Ak.b.get("notchSize").top * window.innerHeight / 100;
+               Vk = function(kk, ek, Ck, Xk) {
+                 if (!ek || !Go(kk, ek) || kk.bottom <= ek.top || kk.top >= ek.bottom) return 0;
+                 const Sk = Ck.filter((ek => Go(kk, ek))).reduce(((kk, ek) => Math.max(kk, ek.bottom)), Xk),
+                   Tk = Math.floor(kk.top - Sk - 4);
+                 return Math.max(0, Math.min(Math.ceil(kk.bottom - ek.top), Tk))
+               }({
+ ... (159 more added lines; see GitHub link above)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1825-L1826` → after: `L4443-L22052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4443-L22052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L4443-L22052) · [Before (L1825-L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1825-L1826)

```diff
-       }(JSON.parse(fZ), Mf, bf);
-       throw new Error(`unknown text plane kind ${ZZ}`)
+       }), [Qe]);
+       const ce = de || Qe && !Yk && !Mk.current || Wk,
+         Ae = (Yk && Kk || ce) && !wk,
+         ye = function(kk, ek) {
+           const {
+             isUiHiddenByPostMatch: Ck
+           } = (0, Ak.r)(["isUiHiddenByPostMatch"]), Xk = Co(), [Sk, wk] = (0, Tk.useState)(!1), [ik, Gk] = (0, Tk.useState)(!1);
+           !Sk && kk && Xk && wk(!0), !ik || Sk && !Ck ? Sk && ik && !kk && wk(!1) : Gk(!1);
+           const Vk = Sk && !Ck && !ik && !ek;
+           return (0, Tk.useEffect)((() => {
+             if (!Vk) return;
+             const kk = setTimeout((() => {
+               Gk(!0)
+             }), 1e4);
+             return () => {
+               clearTimeout(kk)
+ ... (17594 more added lines; see GitHub link above)
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1829-L1830` → after: `L22057-L22058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22057-L22058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22057-L22058) · [Before (L1829-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1829-L1830)

```diff
-     function mf(ZZ, fZ) {
-       tf < Wf && (tf++, console.warn(`[bloxd-wasm-client] ${ZZ}`, fZ))
+     function Pk() {
+       return (0, Sk.d)() ? null : Jk
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1834-L1884` → after: `L22061-L22063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22061-L22063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22061-L22063) · [Before (L1834-L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1834-L1884)

```diff
-     function xf(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       try {
-         if (ZZ.length < 2) return [0, 0];
-         const rZ = (0, pZ.c)(fZ);
-         if (!rZ) return [0, 0];
-         const NZ = Df();
-         NZ !== Xf && (Xf = NZ, Yf());
-         const [gZ] = ZZ, IZ = ef.decode(ZZ.subarray(1));
-         gZ !== Jf.c.Board && gZ !== Jf.c.Leaderboard || (Mf.boardDrawn(IZ, gZ === Jf.c.Leaderboard), Mf.canSeePlayerWrittenText && Mf.glyphsShown(IZ));
-         const CZ = gZ === Jf.c.Leaderboard && (0, GZ.l)("boards") ? performance.now() : null;
-         let KZ;
-         rZ.save();
-         try {
-           KZ = Rf(gZ, IZ, rZ)
- ... (35 more removed lines; see GitHub link above)
+     function xk(kk) {
+       return Jk = kk, Xk.k.Xd(Qk), () => {
+         Jk === kk && (Jk = null, Xk.k.Xd(Qk))
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1889` → after: `L22078-L22089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22078-L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22078-L22089) · [Before (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1889)

```diff
-       return Df() >>> 0
+       for (const kk of [...Sk]) kk()
+     }
+ 
+     function wk(kk) {
+       let ek = !0;
+       Xk++, 1 === Xk && Tk();
+       const Ck = () => {
+         ek && (ek = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", Ck), Xk--, 0 === Xk && Tk())
+       };
+       return null !== kk && void 0 !== kk && kk.aborted ? Ck() : null === kk || void 0 === kk || kk.addEventListener("abort", Ck, {
+         once: !0
+       }), Ck
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1894-L1905` → after: `L22093-L22103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22093-L22103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22093-L22103) · [Before (L1894-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1894-L1905)

```diff
-       try {
-         if (fZ !== wf() || fZ !== Xf >>> 0) return null;
-         if (jf ??= (0, pZ.d)(1, 1), !jf) return null;
-         const {
-           layout: QZ,
-           health: aZ
-         } = Tf(ef.decode(ZZ.subarray(1)), jf);
-         if (!QZ || QZ.width > bf || QZ.height > bf) return null;
-         const sZ = QZ.bar(aZ, jf);
-         return sZ && Uint32Array.of(sZ.top, sZ.rows, sZ.split, sZ.fill, sZ.back)
-       } catch (QZ) {
-         return mf("could not work out a health bar", QZ), null
+       const Ck = wk(ek);
+       return kk.then(Ck, Ck), kk
+     }
+ 
+     function Gk() {
+       return Xk > 0
+     }
+ 
+     function Vk(kk) {
+       return Sk.add(kk), () => {
+         Sk.delete(kk)
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1910-L1917` → after: `L22107-L22230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22107-L22230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22107-L22230) · [Before (L1910-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1910-L1917)

```diff
-   10258: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       let fZ = GZ[ZZ];
-       const QZ = ZZ.split(" ");
-       if (QZ.splice(QZ.length - 2, 2), QZ.length > 0) {
-         const ZZ = QZ.join(" "),
-           aZ = sZ[ZZ];
-         aZ && (fZ = aZ)
+   39836: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       soundManager: () => xk,
+       soundVolumes: () => Jk
+     });
+     var Xk = Ck(14288),
+       Sk = Ck(8679),
+       Tk = Ck(14273),
+       wk = Ck(39839),
+       ik = Ck(39850),
+       Gk = Ck(26),
+       Vk = Ck(21),
+       Yk = Ck(39841),
+       dk = Ck(14296),
+       uk = Ck(14299),
+       Kk = Ck(14282),
+ ... (108 more added lines; see GitHub link above)
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1923` → after: `L22237-L22239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22237-L22239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22237-L22239) · [Before (L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1923)

```diff
-       i: () => aZ
+       g: () => Zk,
+       i: () => ak,
+       j: () => qk
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1926-L1941` → after: `L22260-L22276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22260-L22276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22260-L22276) · [Before (L1926-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1926-L1941)

```diff
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
-         Magenta: [199, 78, 189],
-         Orange: [249, 128, 29],
-         White: [249, 255, 254]
+         redTeam: Tk.h,
+         blueTeam: Pk.g,
+         greenTeam: Ak.g,
+         yellowTeam: xk.c,
+         cyanTeam: Gk.c,
+         whiteTeam: Kk.faPlus,
+         pinkTeam: Yk.i,
+         grayTeam: dk.f,
+         blackTeam: Jk.e,
+         orangeTeam: ck.e,
+         lilacTeam: wk.d,
+         purpleTeam: uk.e,
+         magentaTeam: ik.f,
+         brownTeam: Xk.g,
+         limeTeam: Sk.faBolt,
+         lightGrayTeam: Vk.f,
+ ... (1 more added lines; see GitHub link above)
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1943-L1948` → after: `L22278-L22315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22278-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22278-L22315) · [Before (L1943-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1943-L1948)

```diff
-       GZ = {
-         "Wood Helmet": [163, 120, 69],
-         "Wood Chestplate": [163, 120, 69],
-         "Wood Leggings": [163, 120, 69],
-         "Wood Boots": [163, 120, 69],
-         "Wood Gauntlets": [163, 120, 69]
+       Rk = Object.fromEntries(Object.values(Uk).map((kk => [lk(kk), kk])));
+ 
+     function lk(kk) {
+       return `team-${kk.iconName}`
+     }
+     const pk = new Map;
+     for (const [bk, rk] of Object.entries(Uk)) {
+       const kk = lk(rk),
+         ek = yk.x[bk];
+       ek && pk.set(ek.toLowerCase(), {
+         icon: kk,
+         mainRGB: "transparent",
+         chatTag: [],
+         nameTag: {
+           iconRGB: "white",
+           iconShadowRGB: "black"
+ ... (22 more added lines; see GitHub link above)
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1951` → after: `L22319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22319) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1951)

```diff
-   42202: (ZZ, fZ, QZ) => {
+   43182: (kk, ek, Ck) => {
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1960-L1966` → after: `L22322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22322) · [Before (L1960-L1966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1960-L1966)

```diff
-       f: () => vZ,
-       j: () => pZ,
-       m: () => uZ,
-       q: () => nZ,
-       r: () => CZ,
-       t: () => cZ,
-       w: () => GZ
+       d: () => Tk
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1968-L1984` → after: `L22324-L22325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22324-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22324-L22325) · [Before (L1968-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1968-L1984)

```diff
-     var aZ = QZ(2586);
-     const sZ = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (1 more removed lines; see GitHub link above)
+     var Xk = Ck(42441);
+     let Sk = null;
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1987` → after: `L22328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22328) · [Before (L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1987)

```diff
-       return (0, aZ.o)(ZZ.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+       Sk = kk
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1990-L1995` → after: `L22331-L22339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22331-L22339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22331-L22339) · [Before (L1990-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1990-L1995)

```diff
-     function pZ(ZZ, fZ) {
-       const {
-         numLines: QZ,
-         charsPerLine: aZ
-       } = sZ[fZ];
-       return bZ(ZZ, QZ, aZ, !1)
+     function wk() {
+       const kk = Sk;
+       if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.iN)) return null;
+       if ((0, Xk.j)(kk)) return !1;
+       try {
+         return kk.iN()
+       } catch (ek) {
+         return (0, Xk.k)(kk, ek), !1
+       }
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L1997-L1999` → after: `L22341-L22372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22341-L22372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22341-L22372) · [Before (L1997-L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L1997-L1999)

```diff
-     const yZ = 7 / 8,
-       rZ = .25,
-       NZ = 8;
+   },
+   42283: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       D: () => Zk,
+       H: () => Rk,
+       I: () => pk,
+       e: () => rk,
+       f: () => Ak,
+       i: () => bk,
+       m: () => nk,
+       o: () => Uk,
+       p: () => lk,
+       s: () => yk,
+       w: () => Mk,
+       z: () => fk
+     });
+ ... (16 more added lines; see GitHub link above)
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2001-L2004` → after: `L22374-L22378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22374-L22378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22374-L22378) · [Before (L2001-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2001-L2004)

```diff
-     function gZ(ZZ, fZ) {
-       return {
-         width: Math.min(ZZ, NZ) - 2 * rZ,
-         height: Math.min(fZ, NZ) - 2 * rZ
+     function Ak() {
+       0 === Vk && (dk = !1, uk = !1, Kk = null, Qk = !1), Vk++;
+       let kk = !1;
+       return () => {
+         kk || (kk = !0, Vk--)
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2008-L2016` → after: `L22382-L22393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22382-L22393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22382-L22393) · [Before (L2008-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2008-L2016)

```diff
-     function IZ(ZZ, fZ, QZ) {
-       const aZ = gZ(ZZ, fZ),
-         {
-           numLines: GZ,
-           charsPerLine: pZ
-         } = sZ[QZ];
-       return {
-         numLines: Math.max(1, Math.floor(GZ / yZ * aZ.height)),
-         charsPerLine: Math.max(1, Math.floor(pZ * aZ.width))
+     function yk() {
+       var kk;
+       let ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sk,
+         Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       Vk + Yk.length === 0 && (dk = !1);
+       const Xk = {
+         fps: ek,
+         costAware: null !== (kk = Ck.costAware) && void 0 !== kk && kk
+       };
+       return Xk.costAware && !Yk.some(ak) && (xk = []), Yk.push(Xk), () => {
+         const kk = Yk.indexOf(Xk);
+         kk >= 0 && Yk.splice(kk, 1)
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2020-L2025` → after: `L22397-L22402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22397-L22402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22397-L22402) · [Before (L2020-L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2020-L2025)

```diff
-     function CZ(ZZ, fZ, QZ, aZ) {
-       const {
-         numLines: sZ,
-         charsPerLine: GZ
-       } = IZ(QZ, aZ, fZ);
-       return bZ(ZZ, sZ, GZ, !1)
+     function Uk(kk) {
+       kk && !uk && (uk = !0, Kk = performance.now())
+     }
+ 
+     function Rk() {
+       return Kk
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2037` → after: `L22406-L22410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22406-L22410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22406-L22410) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2037)

```diff
-       return ZZ.slice(0, vZ)
+       Qk = kk
+     }
+ 
+     function pk() {
+       return Qk
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2044-L2045` → after: `L22414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22414) · [Before (L2044-L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2044-L2045)

```diff
-       const fZ = Math.max(0, hZ - ZZ);
-       return Math.min(qZ, fZ)
+       dk = kk
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2048-L2049` → after: `L22417-L22418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22417-L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22417-L22418) · [Before (L2048-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2048-L2049)

```diff
-     function nZ(ZZ, fZ) {
-       return ZZ.slice(0, oZ(fZ))
+     function fk() {
+       return Vk > 0
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2051-L2065` → after: `L22420-L22426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22420-L22426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22420-L22426) · [Before (L2051-L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2051-L2065)

```diff
-     const JZ = {
-       book: {
-         numLines: 13,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       sg: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
-       },
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
+ 
+     function Zk(kk) {
+       if ((0, Xk.e)(kk), Vk + Yk.length > 0) {
+         const ek = qk() ? xk.length < Gk ? 0 : Math.min(...xk) : 0;
+         if (dk || kk - Jk < function(kk, ek) {
+             return Math.max(1e3 / kk, wk * ek)
+           }(Math.min(Vk > 0 ? Sk : 1 / 0, ...Yk.map((kk => kk.fps))), ek) - Tk) return !1
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2067` → after: `L22428-L22429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22428-L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22428-L22429) · [Before (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2067)

```diff
-     };
+       return Jk = kk, !0
+     }
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2069-L2074` → after: `L22431-L22432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22431-L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22431-L22432) · [Before (L2069-L2074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2069-L2074)

```diff
-     function cZ(ZZ, fZ) {
-       const {
-         numLines: QZ,
-         charsPerLine: aZ
-       } = JZ[fZ];
-       return bZ(ZZ, QZ, aZ, !1)
+     function ak(kk) {
+       return kk.costAware
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2077-L2085` → after: `L22435-L22445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22435-L22445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22435-L22445) · [Before (L2077-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2077-L2085)

```diff
-     function bZ(ZZ, fZ, QZ, aZ, sZ) {
-       (sZ || aZ) && (ZZ = ZZ.slice(0, null !== sZ && void 0 !== sZ ? sZ : fZ * QZ));
-       const GZ = ZZ.split("\n");
-       if (GZ.length > fZ && GZ.splice(fZ, GZ.length - fZ), !aZ)
-         for (let pZ = 0; pZ < GZ.length; pZ++) {
-           const ZZ = GZ[pZ];
-           ZZ.length > QZ && (GZ[pZ] = ZZ.substring(0, QZ), GZ.length < fZ && GZ.splice(pZ + 1, 0, ZZ.substring(QZ)))
-         }
-       return GZ.join("\n")
+     function qk() {
+       return 0 === Vk && Yk.length > 0 && Yk.every(ak)
+     }
+ 
+     function bk() {
+       const kk = {
+         draws: 0,
+         costMs: 0,
+         maxMs: 0
+       };
+       return ck.push(kk), () => (ck = ck.filter((ek => ek !== kk)), kk)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2109` → after: `L22449-L22451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22449-L22451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22449-L22451) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2109)

```diff
-       return ZZ < pZ ? rZ[ZZ + 1] - rZ[ZZ] : GZ
+       return Pk.push(kk), () => {
+         Pk = Pk.filter((ek => ek !== kk))
+       }
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2113` → after: `L22455-L22469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22455-L22469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22455-L22469) · [Before (L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2113)

```diff
-       return ZZ <= pZ ? rZ[Math.max(ZZ, 1)] : rZ[pZ] + (ZZ - pZ) * GZ
+       qk() && (xk.push(kk), xk.length > ik && xk.shift());
+       for (const Xk of ck) Xk.draws++, Xk.costMs += kk, Xk.maxMs = Math.max(Xk.maxMs, kk);
+       if (0 === Pk.length) return;
+       const ek = Pk;
+       Pk = [];
+       for (const Xk of ek) try {
+         Xk()
+       } catch (Ck) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Ck)
+       }
+     }
+   },
+   43355: (kk, ek, Ck) => {
+     function Xk(kk) {
+       return kk.includes("Leaf Bed")
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2117-L2146` → after: `L22473-L22474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22473-L22474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22473-L22474) · [Before (L2117-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2117-L2146)

```diff
-       let fZ;
-       if (ZZ >= rZ[pZ]) fZ = pZ + Math.floor((ZZ - rZ[pZ]) / GZ);
-       else
-         for (fZ = 1; rZ[fZ + 1] <= ZZ;) fZ++;
-       return {
-         level: fZ,
-         xpIntoLevel: ZZ - gZ(fZ),
-         xpForNextLevel: NZ(fZ)
-       }
-     }
-     const CZ = [
-         ["plain", 1],
-         ["bronze", 10],
-         ["silver", 20],
-         ["gold", 30],
-         ["diamond", 40],
- ... (14 more removed lines; see GitHub link above)
+       return / Bed(?: Head)?(?:\||$)/.test(kk) && !Xk(kk)
+     }
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2149-L2155` → after: `L22477-L22481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22477-L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22477-L22481) · [Before (L2149-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2149-L2155)

```diff
-       return KZ[function(ZZ) {
-         var fZ;
-         return (null !== (fZ = CZ.findLast((fZ => {
-           let [, QZ] = fZ;
-           return ZZ >= QZ
-         }))) && void 0 !== fZ ? fZ : CZ[0])[0]
-       }(ZZ)]
+       return kk.includes(" Strongbed")
+     }
+ 
+     function wk(kk) {
+       return Xk(kk) || Sk(kk) || Tk(kk)
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2162-L2165` → after: `L22485-L22488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22485-L22488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22485-L22488) · [Before (L2162-L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2162-L2165)

```diff
-       h: () => sZ
-     });
-     const aZ = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrow … [truncated]
-       sZ = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack",  … [truncated]
+       g: () => Xk,
+       i: () => Tk,
+       j: () => Sk
+     })
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2167` → after: `L22490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22490) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2167)

```diff
-   39965: (ZZ, fZ, QZ) => {
+   43349: (kk, ek, Ck) => {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2169` → after: `L22492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22492) · [Before (L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2169)

```diff
-       b: () => aZ
+       c: () => ik
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2171` → after: `L22494-L22530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22494-L22530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22494-L22530) · [Before (L2171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2171)

```diff
-     const aZ = 10
+     var Xk = Ck(43355),
+       Sk = Ck(10567);
+     let Tk = null;
+ 
+     function wk() {
+       if (null !== Tk) return Tk;
+       const kk = [],
+         ek = [],
+         Ck = [],
+         wk = [];
+       for (const Tk of Object.keys(Sk.n))(0, Xk.g)(Tk) ? kk.push(Tk) : (0, Xk.j)(Tk) && ek.push(Tk), (0, Xk.i)(Tk) && Ck.push(Tk), (Tk.includes(" Bed Head") || Tk.includes(" Strongbed Head")) && wk.push(Tk);
+       return Tk = {
+         leafBeds: kk,
+         woolBeds: ek,
+         strongBeds: Ck,
+         beds: [...kk, ...ek, ...Ck],
+ ... (21 more added lines; see GitHub link above)
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2173-L2177` → after: `L22532-L22545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22532-L22545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22532-L22545) · [Before (L2173-L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2173-L2177)

```diff
-   8407: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ
-     });
-     const aZ = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
+   15007: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
+   },
+   23093: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
+   },
+   25043: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
+   },
+   25052: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
+   },
+   25060: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2179-L2180` → after: `L22547-L22548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22547-L22548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22547-L22548) · [Before (L2179-L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2179-L2180)

```diff
-   42221: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   25064: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2182-L2183` → after: `L22550-L22551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22550-L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/112.js#L22550-L22551) · [Before (L2182-L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/112.js#L2182-L2183)

```diff
-   42230: (ZZ, fZ, QZ) => {
-     ZZ.exports = QZ.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   25066: kk => {
+     kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [113];
+ export const ids = [113, 296, 315];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4-L6` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L11) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/113.js#L4-L6)

```diff
-   8287: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       reportCarriedGlLossWait: () => sZ
+   8485: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => ik,
+       i: () => Gk,
+       k: () => uk,
+       l: () => wk,
+       n: () => Kk,
+       q: () => Qk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L8` → after: `L13-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L13-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/113.js#L13-L106) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/113.js#L8)

```diff
-     var aZ = QZ(7329);
+     var Xk = Ck(1808),
+       Sk = Ck(8490);
+     const Tk = "skyblock_hub";
+ 
+     function wk() {
+       var kk;
+       const ek = (0, Xk.c)();
+       return ek.gameNameWithVariation !== Tk || null === ek.websocketUrl ? null : `${ek.websocketUrl} ${null!==(kk=ek.lobbyName)&&void 0!==kk?kk:""}`
+     }
+     const ik = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+ ... (78 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L12` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/113.js#L134-L135) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/113.js#L12)

```diff
-         (0, aZ.b)(ZZ.message, ZZ.code, void 0, {}, {})
+         const Ck = JSON.parse(kk);
+         return Ck && "object" === typeof Ck ? Ck : ek
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L14` → after: `L137-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L137-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/113.js#L137-L149) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/113.js#L14)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", fZ)
+         return void 0 !== Ck && console.error(`Couldn't parse ${Ck}`, Xk), ek
+       }
+     }
+ 
+     function dk(kk) {
+       return Yk(kk, null, "a leaderboard's rows")
+     }
+ 
+     function uk(kk, ek) {
+       var Ck, Xk;
+       return null !== ek && void 0 !== ek ? ek : {
+         status: null !== (Ck = kk.status) && void 0 !== Ck ? Ck : "loading",
+         entries: null !== (Xk = kk.entries) && void 0 !== Xk ? Xk : []
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/114.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/114.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L4-L332` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L6) · [Before (L4-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/114.js#L4-L332)

```diff
-   8304: ZZ => {
-     function fZ(ZZ) {
-       return ZZ instanceof Map ? ZZ.clear = ZZ.delete = ZZ.set = function() {
-         throw new Error("map is read-only")
-       } : ZZ instanceof Set && (ZZ.add = ZZ.clear = ZZ.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(ZZ), Object.getOwnPropertyNames(ZZ).forEach((QZ => {
-         const aZ = ZZ[QZ],
-           sZ = typeof aZ;
-         "object" !== sZ && "function" !== sZ || Object.isFrozen(aZ) || fZ(aZ)
-       })), ZZ
-     }
-     class QZ {
-       constructor(ZZ) {
-         void 0 === ZZ.data && (ZZ.data = {}), this.data = ZZ.data, this.isMatchIgnored = !1
-       }
- ... (313 more removed lines; see GitHub link above)
+   8500: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       reportCarriedGlLossWait: () => Sk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L334-L450` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/114.js#L8) · [Before (L334-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/114.js#L334-L450)

```diff
- 
-     function VZ(ZZ, fZ) {
-       "." === ZZ.input[ZZ.index - 1] && fZ.ignoreMatch()
-     }
- 
-     function DZ(ZZ, fZ) {
-       void 0 !== ZZ.className && (ZZ.scope = ZZ.className, delete ZZ.className)
-     }
- 
-     function YZ(ZZ, fZ) {
-       fZ && ZZ.beginKeywords && (ZZ.KC = "\\b(" + ZZ.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", ZZ.__beforeBegin = VZ, ZZ.keywords = ZZ.keywords || ZZ.beginKeywords, delete ZZ.beginKeywords, void 0 === ZZ.relevance && (ZZ.relevance = 0))
-     }
- 
-     function OZ(ZZ, fZ) {
-       Array.isArray(ZZ.illegal) && (ZZ.illegal = uZ(...ZZ.illegal))
-     }
- ... (101 more removed lines; see GitHub link above)
+     var Xk = Ck(7571);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/114.js` (Changed code · before: `L453-L477` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-55cd60f084a5f9830f16b7cf5cef8f9c512a49e5b0dac9c1739ca8ad99f38cf1) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/114.js#L11-L14) · [Before (L453-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/114.js#L453-L477)

```diff
-       function fZ(fZ, QZ) {
-         return new RegExp(gZ(fZ), "m" + (ZZ.case_insensitive ? "i" : "") + (ZZ.unicodeRegex ? "u" : "") + (QZ ? "g" : ""))
-       }
-       class QZ {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(ZZ, fZ) {
-           fZ.position = this.position++, this.matchIndexes[this.matchAt] = fZ, this.regexes.push([fZ, ZZ]), this.matchAt += qZ(ZZ) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const ZZ = this.regexes.map((ZZ => ZZ[1]));
-           this.matcherRe = fZ(hZ(ZZ, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (9 more removed lines; see GitHub link above)
+       try {
+         (0, Xk.c)(kk.message, kk.code, void 0, {}, {})
+       } catch (ek) {
+         console.warn("Couldn't report the last page's WebGL context wait", ek)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/115.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/115.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L4-L18` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L4) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L4-L18)

```diff
-   8316: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => uZ
-     });
-     const aZ = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       sZ = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       GZ = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       pZ = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       yZ = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       rZ = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var NZ = QZ(8321),
-       gZ = QZ(8323);
-     const IZ = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       CZ = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
- 
+   8507: kk => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L20` → after: `L6-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L6-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L6-L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L20)

```diff
-       return ZZ.split("\n").filter((ZZ => ZZ.startsWith("## "))).map((ZZ => ZZ.replace(/^## (.+)$/gm, "$1").trim()))
+       return kk instanceof Map ? kk.clear = kk.delete = kk.set = function() {
+         throw new Error("map is read-only")
+       } : kk instanceof Set && (kk.add = kk.clear = kk.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(kk), Object.getOwnPropertyNames(kk).forEach((Ck => {
+         const Xk = kk[Ck],
+           Sk = typeof Xk;
+         "object" !== Sk && "function" !== Sk || Object.isFrozen(Xk) || ek(Xk)
+       })), kk
+     }
+     class Ck {
+       constructor(kk) {
+         void 0 === kk.data && (kk.data = {}), this.data = kk.data, this.isMatchIgnored = !1
+       }
+       ignoreMatch() {
+         this.isMatchIgnored = !0
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L24` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L26) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L24)

```diff
-       return ZZ.split("\n").map(((ZZ, fZ) => 0 === fZ ? ZZ.trim() : ZZ.trim().replace(/^# ?/gm, " "))).join("\n\n")
+       return kk.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L131-L134` → after: `L30-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L30-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L30-L140) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L131-L134)

```diff
-       try {
-         return decodeURIComponent(ZZ.slice(1))
-       } catch {
-         return ZZ.slice(1)
+       const ek = Object.create(null);
+       for (const Tk in kk) ek[Tk] = kk[Tk];
+       for (var Ck = arguments.length, Xk = new Array(Ck > 1 ? Ck - 1 : 0), Sk = 1; Sk < Ck; Sk++) Xk[Sk - 1] = arguments[Sk];
+       return Xk.forEach((function(kk) {
+         for (const Ck in kk) ek[Ck] = kk[Ck]
+       })), ek
+     }
+     const Tk = kk => !!kk.scope;
+     class wk {
+       constructor(kk, ek) {
+         this.buffer = "", this.classPrefix = ek.classPrefix, kk.walk(this)
+       }
+       addText(kk) {
+         this.buffer += Xk(kk)
+       }
+       openNode(kk) {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L139` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L145) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L139)

```diff
-       return ZZ.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
+       return kk ? "string" === typeof kk ? kk : kk.source : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L143-L144` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L148-L149) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L143-L144)

```diff
-     function yZ(ZZ, fZ) {
-       return 2 === ZZ.length ? fZ.replace(/^ (.*) $/, "$1") : fZ
+     function dk(kk) {
+       return Qk("(?=", kk, ")")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L148` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L153) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L148)

```diff
-       return "" === ZZ.trim()
+       return Qk("(?:", kk, ")*")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L152-L154` → after: `L157-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L157-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L157-L171) · [Before (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L152-L154)

```diff
-       const fZ = [];
-       for (const QZ of ZZ.trim().replace(/^\|/, "").replace(/\|$/, "").split("|")) fZ.length > 0 && fZ[fZ.length - 1].endsWith("\\") ? fZ[fZ.length - 1] += `|${QZ}` : fZ.push(QZ);
-       return fZ.map((ZZ => ZZ.trim().replaceAll("\\|", "|")))
+       return Qk("(?:", kk, ")?")
+     }
+ 
+     function Qk() {
+       for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
+       return ek.map((kk => Yk(kk))).join("")
+     }
+ 
+     function Jk() {
+       for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
+       const Xk = function(kk) {
+         const ek = kk[kk.length - 1];
+         return "object" === typeof ek && ek.constructor === Object ? (kk.splice(kk.length - 1, 1), ek) : {}
+       }(ek);
+       return "(" + (Xk.capture ? "" : "?:") + ek.map((kk => Yk(kk))).join("|") + ")"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L160-L170` → after: `L175-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L175-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L175-L194) · [Before (L160-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L160-L170)

```diff
-       const fZ = [],
-         QZ = [{
-           indent: -1,
-           items: fZ
-         }];
-       let aZ = null;
-       for (const sZ of ZZ) {
-         const ZZ = sZ.match(gZ);
-         if (!ZZ) {
-           aZ && (aZ.text += ` ${sZ.trim()}`);
-           continue
+       return new RegExp(kk.toString() + "|").exec("").length - 1
+     }
+     const xk = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
+ 
+     function ck(kk, ek) {
+       let {
+         joinWith: Ck
+       } = ek, Xk = 0;
+       return kk.map((kk => {
+         Xk += 1;
+         const ek = Xk;
+         let Ck = Yk(kk),
+           Sk = "";
+         for (; Ck.length > 0;) {
+           const kk = xk.exec(Ck);
+           if (!kk) {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L172-L179` → after: `L196-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L196-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L196-L302) · [Before (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L172-L179)

```diff
-         const fZ = ZZ[1].replace(/\t/g, "  ").length;
-         for (; fZ <= QZ[QZ.length - 1].indent;) QZ.pop();
-         aZ = {
-           text: ZZ[3].trim(),
-           children: []
-         }, QZ[QZ.length - 1].items.push(aZ), QZ.push({
-           indent: fZ,
-           items: aZ.children
+         return Sk
+       })).map((kk => `(${kk})`)).join(Ck)
+     }
+     const Ak = "[a-zA-Z]\\w*",
+       yk = "[a-zA-Z_]\\w*",
+       Uk = "\\b\\d+(\\.\\d+)?",
+       Rk = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
+       lk = "\\b(0b[01]+)",
+       pk = {
+         xd: "\\\\[\\s\\S]",
+         relevance: 0
+       },
+       nk = {
+         scope: "string",
+         xd: "'",
+         end: "'",
+ ... (91 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L182` → after: `L356-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L356-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L356-L449) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L182)

```diff
-       return fZ
+     }
+ 
+     function vk(kk, ek) {
+       void 0 === kk.relevance && (kk.relevance = 1)
+     }
+     const mk = (kk, ek) => {
+         if (!kk.beforeMatch) return;
+         if (kk.starts) throw new Error("beforeMatch cannot be used with starts");
+         const Ck = Object.assign({}, kk);
+         Object.keys(kk).forEach((ek => {
+           delete kk[ek]
+         })), kk.keywords = Ck.keywords, kk.xd = Qk(Ck.beforeMatch, dk(Ck.xd)), kk.starts = {
+           relevance: 0,
+           contains: [Object.assign(Ck, {
+             endsParent: !0
+           })]
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L186-L193` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L453-L458) · [Before (L186-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L186-L193)

```diff
-       const fZ = ZZ.replace(/\r\n/g, "\n").split("\n"),
-         QZ = [];
-       let aZ = 0;
-       for (; aZ < fZ.length;) {
-         const ZZ = fZ[aZ];
-         if (rZ(ZZ)) {
-           aZ++;
-           continue
+       function ek(ek, Ck) {
+         return new RegExp(Yk(ek), "m" + (kk.case_insensitive ? "i" : "") + (kk.unicodeRegex ? "u" : "") + (Ck ? "g" : ""))
+       }
+       class Ck {
+         constructor() {
+           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L195-L204` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L460-L461) · [Before (L195-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L195-L204)

```diff
-         const sZ = ZZ.match(/^\s*```\s*(\w*)\s*$/);
-         if (sZ) {
-           const ZZ = [];
-           for (aZ++; aZ < fZ.length && !/^\s*```\s*$/.test(fZ[aZ]);) ZZ.push(fZ[aZ]), aZ++;
-           aZ++, QZ.push({
-             kind: "code",
-             lang: sZ[1] || "text",
-             code: ZZ.join("\n").replace(/\s+$/, "")
-           });
-           continue
+         addRule(kk, ek) {
+           ek.position = this.position++, this.matchIndexes[this.matchAt] = ek, this.regexes.push([ek, kk]), this.matchAt += Pk(kk) + 1
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L206-L215` → after: `L463-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L463-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L463-L468) · [Before (L206-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L206-L215)

```diff
-         const pZ = ZZ.match(/^(#{1,6})\s+(.+?)\s*#*$/);
-         if (pZ) {
-           const ZZ = pZ[2].trim();
-           QZ.push({
-             kind: "heading",
-             level: pZ[1].length,
-             text: ZZ,
-             anchor: GZ(ZZ)
-           }), aZ++;
-           continue
+         compile() {
+           0 === this.regexes.length && (this.exec = () => null);
+           const kk = this.regexes.map((kk => kk[1]));
+           this.matcherRe = ek(ck(kk, {
+             joinWith: "|"
+           }), !0), this.lastIndex = 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L217-L221` → after: `L470-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L470-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L470-L476) · [Before (L217-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L217-L221)

```diff
-         if (/^\s*(-{3,}|\*{3,})\s*$/.test(ZZ)) {
-           QZ.push({
-             kind: "rule"
-           }), aZ++;
-           continue
+         exec(kk) {
+           this.matcherRe.lastIndex = this.lastIndex;
+           const ek = this.matcherRe.exec(kk);
+           if (!ek) return null;
+           const Ck = ek.findIndex(((kk, ek) => ek > 0 && void 0 !== kk)),
+             Xk = this.matchIndexes[Ck];
+           return ek.splice(0, Ck), Object.assign(ek, Xk)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L223-L232` → after: `L478-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L478-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L478-L481) · [Before (L223-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L223-L232)

```diff
-         if (ZZ.trim().startsWith("|") && aZ + 1 < fZ.length && /^\s*\|[\s:|-]+\|\s*$/.test(fZ[aZ + 1])) {
-           const sZ = NZ(ZZ),
-             GZ = [];
-           for (aZ += 2; aZ < fZ.length && fZ[aZ].trim().startsWith("|");) GZ.push(NZ(fZ[aZ])), aZ++;
-           QZ.push({
-             kind: "table",
-             header: sZ,
-             rows: GZ
-           });
-           continue
+       }
+       class Xk {
+         constructor() {
+           this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L234-L241` → after: `L483-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L483-L489) · [Before (L234-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L234-L241)

```diff
-         if (ZZ.startsWith(">")) {
-           const ZZ = [];
-           for (; aZ < fZ.length && fZ[aZ].startsWith(">");) ZZ.push(fZ[aZ].replace(/^>\s?/, "")), aZ++;
-           QZ.push({
-             kind: "quote",
-             blocks: KZ(ZZ.join("\n"))
-           });
-           continue
+         getMatcher(kk) {
+           if (this.multiRegexes[kk]) return this.multiRegexes[kk];
+           const ek = new Ck;
+           return this.rules.slice(kk).forEach((kk => {
+             let [Ck, Xk] = kk;
+             return ek.addRule(Ck, Xk)
+           })), ek.compile(), this.multiRegexes[kk] = ek, ek
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L243-L250` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L491-L492) · [Before (L243-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L243-L250)

```diff
-         const yZ = ZZ.match(IZ);
-         if (yZ) {
-           QZ.push({
-             kind: "image",
-             alt: yZ[1],
-             src: yZ[2]
-           }), aZ++;
-           continue
+         resumingScanAtSamePosition() {
+           return 0 !== this.regexIndex
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L252-L261` → after: `L494-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L494-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L494-L509) · [Before (L252-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L252-L261)

```diff
-         if (gZ.test(ZZ)) {
-           const sZ = [],
-             GZ = /^\s*\d+\./.test(ZZ);
-           for (; aZ < fZ.length && !rZ(fZ[aZ]) && (gZ.test(fZ[aZ]) || /^\s+\S/.test(fZ[aZ]));) sZ.push(fZ[aZ]), aZ++;
-           QZ.push({
-             kind: "list",
-             ordered: GZ,
-             items: CZ(sZ)
-           });
-           continue
+         considerAll() {
+           this.regexIndex = 0
+         }
+         addRule(kk, ek) {
+           this.rules.push([kk, ek]), "xd" === ek.type && this.count++
+         }
+         exec(kk) {
+           const ek = this.getMatcher(this.regexIndex);
+           ek.lastIndex = this.lastIndex;
+           let Ck = ek.exec(kk);
+           if (this.resumingScanAtSamePosition())
+             if (Ck && Ck.index === this.lastIndex);
+             else {
+               const ek = this.getMatcher(0);
+               ek.lastIndex = this.lastIndex + 1, Ck = ek.exec(kk)
+             } return Ck && (this.regexIndex += Ck.position + 1, this.regexIndex === this.count && this.considerAll()), Ck
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L270` → after: `L512-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L512-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L512-L546) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L270)

```diff
-       return QZ
+       if (kk.compilerExtensions || (kk.compilerExtensions = []), kk.contains && kk.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
+       return kk.classNameAliases = Sk(kk.classNameAliases || {}),
+         function Ck(Tk, wk) {
+           const ik = Tk;
+           if (Tk.isCompiled) return ik;
+           [Ik, Hk, Se, mk].forEach((kk => kk(Tk, wk))), kk.compilerExtensions.forEach((kk => kk(Tk, wk))), Tk.__beforeBegin = null, [tk, Wk, vk].forEach((kk => kk(Tk, wk))), Tk.isCompiled = !0;
+           let Gk = null;
+           return "object" === typeof Tk.keywords && Tk.keywords.$pattern && (Tk.keywords = Object.assign({}, Tk.keywords), Gk = Tk.keywords.$pattern, delete Tk.keywords.$pattern), Gk = Gk || /\w+/, Tk.keywords && (Tk.keywords = gk(Tk.keywords, kk.case_insensitive)), ik.keywordPat … [truncated]
+             return function(kk) {
+               kk.variants && !kk.cachedVariants && (kk.cachedVariants = kk.variants.map((function(ek) {
+                 return Sk(kk, {
+                   variants: null
+                 }, ek)
+               })));
+               if (kk.cachedVariants) return kk.cachedVariants;
+               if (Te(kk)) return Sk(kk, {
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L274-L284` → after: `L550-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L550-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L550-L874) · [Before (L274-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L274-L284)

```diff
-       let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-       const QZ = KZ(ZZ);
-       let aZ = "";
-       const sZ = [],
-         GZ = [],
-         pZ = new Map;
-       for (const NZ of QZ) {
-         if ("heading" === NZ.kind) {
-           var yZ;
-           const ZZ = (null !== (yZ = pZ.get(NZ.anchor)) && void 0 !== yZ ? yZ : 0) + 1;
-           pZ.set(NZ.anchor, ZZ), ZZ > 1 && (NZ.anchor = `${NZ.anchor}-${ZZ}`)
+       return !!kk && (kk.endsWithParent || Te(kk.starts))
+     }
+     class we extends Error {
+       constructor(kk, ek) {
+         super(kk), this.name = "HTMLInjectionError", this.html = ek
+       }
+     }
+     const ie = Xk,
+       Ge = Sk,
+       Ve = Symbol("nomatch"),
+       Ye = function(kk) {
+         const Xk = Object.create(null),
+           Sk = Object.create(null),
+           Tk = [];
+         let wk = !0;
+         const ik = "Could not find the language '{}', did you forget to load/include a language module?",
+ ... (309 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L286-L288` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L876-L878) · [Before (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L286-L288)

```diff
-         if ("heading" === NZ.kind && 1 === NZ.level && !aZ) {
-           aZ = NZ.text;
-           continue
+ 
+         function lk(kk) {
+           return kk = (kk || "").toLowerCase(), Xk[kk] || Xk[Sk[kk]]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L290-L295` → after: `L880-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L880-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L880-L887) · [Before (L290-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L290-L295)

```diff
-         if ("heading" === NZ.kind && NZ.level <= fZ) {
-           GZ.push({
-             heading: NZ,
-             blocks: []
-           });
-           continue
+ 
+         function pk(kk, ek) {
+           let {
+             languageName: Ck
+           } = ek;
+           "string" === typeof kk && (kk = [kk]), kk.forEach((kk => {
+             Sk[kk.toLowerCase()] = Ck
+           }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L297-L304` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L889-L892) · [Before (L297-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L297-L304)

```diff
-         const ZZ = GZ.at(-1);
-         ZZ ? ZZ.blocks.push(NZ) : sZ.push(NZ)
-       }
-       const rZ = ZZ => {
-         for (;
-           "rule" === (null === (fZ = ZZ.at(-1)) || void 0 === fZ ? void 0 : fZ.kind);) {
-           var fZ;
-           ZZ.pop()
+ 
+         function nk(kk) {
+           const ek = lk(kk);
+           return ek && !ek.disableAutodetect
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L307-L308` → after: `L1189-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1189-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L1189-L1217) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L307-L308)

```diff
-       rZ(sZ);
-       for (const NZ of GZ) rZ(NZ.blocks);
+       var jk;
+       const Lk = {
+           xd: ek.concat(/\./, ek.lookahead(ek.concat(Ck, /(?![0-9A-Za-z$_(])/))),
+           end: Ck,
+           excludeBegin: !0,
+           keywords: "prototype",
+           className: "property",
+           relevance: 0
+         },
+         zk = {
+           match: [/get|set/, /\s+/, Ck, /(?=\()/],
+           className: {
+             1: "keyword",
+             3: "title.function"
+           },
+           contains: [{
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L310-L312` → after: `L1219-L1322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1219-L1322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L1219-L1322) · [Before (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L310-L312)

```diff
-         title: aZ,
-         intro: sZ,
-         sections: GZ
+         name: "JavaScript",
+         aliases: ["js", "jsx", "mjs", "cjs"],
+         keywords: Qk,
+         exports: {
+           PARAMS_CONTAINS: Zk,
+           CLASS_REFERENCE: bk
+         },
+         illegal: /#(?![$_A-z])/,
+         contains: [kk.SHEBANG({
+           label: "shebang",
+           binary: "node",
+           relevance: 5
+         }), {
+           label: "use_strict",
+           className: "meta",
+           relevance: 10,
+ ... (88 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L317-L327` → after: `L1340-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1340-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L1340-L1669) · [Before (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L317-L327)

```diff
-       return [{
-         heading: null,
-         blocks: ZZ.intro
-       }, ...ZZ.sections.map((ZZ => ({
-         heading: ZZ.heading,
-         blocks: ZZ.blocks
-       })))]
-     }
- 
-     function qZ(ZZ) {
-       return ZZ.flatMap((ZZ => "code" === ZZ.kind ? [ZZ] : "quote" === ZZ.kind ? qZ(ZZ.blocks) : []))
+       const ek = kk.regex,
+         Ck = Xk,
+         dk = "<>",
+         uk = "</>",
+         Kk = {
+           xd: /<[A-Za-z0-9\\._:-]+/,
+           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
+           isTrulyOpeningTag: (kk, ek) => {
+             const Ck = kk[0].length + kk.index,
+               Xk = kk.input[Ck];
+             if ("<" === Xk || "," === Xk) return void ek.ignoreMatch();
+             let Sk;
+             ">" === Xk && (((kk, ek) => {
+               let {
+                 after: Ck
+               } = ek;
+ ... (314 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/115.js` (Changed code · before: `L331-L349` → after: `L1673-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7406faa7a08362bd57849682f7b85755718d285bc6f1ec3326084a9523516ad6) · [After (L1673-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/115.js#L1673-L1723) · [Before (L331-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/115.js#L331-L349)

```diff
-       switch (ZZ.kind) {
-         case "heading":
-         case "paragraph":
-           return ZZ.text;
-         case "code":
-           return ZZ.code;
-         case "table":
-           return [ZZ.header, ...ZZ.rows].map((ZZ => ZZ.join(" "))).join(" ");
-         case "list": {
-           const fZ = ZZ => ZZ.map((ZZ => `${ZZ.text} ${fZ(ZZ.children)}`)).join(" ");
-           return fZ(ZZ.items)
-         }
-         case "quote":
-           return ZZ.blocks.map(zZ).join(" ");
-         case "image":
-           return ZZ.alt;
- ... (3 more removed lines; see GitHub link above)
+       const ek = kk.regex,
+         Ck = dk(kk),
+         wk = Xk,
+         ik = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
+         Gk = {
+           xd: [/namespace/, /\s+/, kk.IDENT_RE],
+           beginScope: {
+             1: "keyword",
+             3: "title.class"
+           }
+         },
+         uk = {
+           beginKeywords: "interface",
+           end: /\{/,
+           excludeEnd: !0,
+           keywords: {
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/116.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/116.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/116.js` (Changed code · before: `L4-L5` → after: `L4-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-160d8d133f99cf27bb51fb98612336b5c837809afd7a7034977b3a4dc4cf72d1) · [After (L4-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L350) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/116.js#L4-L5)

```diff
-   8321: ZZ => {
-     ZZ.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   8528: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       d: () => Jk
+     });
+     const Xk = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       Sk = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       Tk = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       wk = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       ik = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       Gk = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var Vk = Ck(8532),
+       Yk = Ck(8540);
+     const dk = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       uk = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function Kk(kk) {
+ ... (331 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/117.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/117.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/117.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-8199194668348c85f0a12d34a03d4a398b77303fa4bab85648967f671e8367cc) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/117.js#L4-L5)

```diff
-   8323: ZZ => {
-     ZZ.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   8532: kk => {
+     kk.exports = '# Block Names (1641 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/118.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/118.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/118.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/118.js#L2)

```diff
- export const ids = [118, 149];
+ export const ids = [118];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/118.js` (Changed code · before: `L4-L32568` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-7d7caf0291d707f16baa3b5cc394bb6a6e11402401203a7aa160813d002c050b) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L9) · [Before (L4-L32568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/118.js#L4-L32568)

```diff
-     10149: (ZZ, fZ, QZ) => {
-       QZ.d(fZ, {
-         d: () => oZ
-       });
-       var aZ = QZ(74),
-         sZ = QZ(1909),
-         GZ = QZ(1957),
-         pZ = QZ(3040),
-         yZ = QZ(1422),
-         rZ = QZ(1923),
-         NZ = QZ(1794),
-         gZ = QZ(1829),
-         IZ = QZ(1360),
-         CZ = QZ.n(IZ),
-         KZ = QZ(10141),
-         vZ = QZ(1395);
- ... (32549 more removed lines; see GitHub link above)
+   8540: kk => {
+     kk.exports = "# Item Names (1572 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   }
+ };
+ Object.freeze(modules);
+ for (const kk in modules) Object.freeze(modules[kk]);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/119.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/119.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/119.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/119.js#L2)

```diff
- export const ids = [119];
+ export const ids = [119, 150];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/119.js` (Changed code · before: `L4-L4702` → after: `L4-L32636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e5037de68cc14b0efdb67687af1db4344787a02ef71be4a94af43ce11a4be67d) · [After (L4-L32636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L32636) · [Before (L4-L4702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/119.js#L4-L4702)

```diff
-   8347: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => aZ
-     });
-     const aZ = String.raw`export interface GameApi {
- 		/** The ID of the player running the code.
- 		 *
- 		 * Lobby code usually has nobody running it, so this is null.
- 		 */
- 		myId: string | null
- 		/** The position of the code block or press to code board */
- 		thisPos: [number, number, number]
- 		/** The owner of the current custom lobby */
- 		lobbyOwnerId: string | null
- 		/**
-  * Get position of a player / entity.
- ... (4683 more removed lines; see GitHub link above)
+     10419: (kk, ek, Ck) => {
+       Ck.d(ek, {
+         d: () => Ak
+       });
+       var Xk = Ck(62),
+         Sk = Ck(2007),
+         Tk = Ck(2058),
+         wk = Ck(3168),
+         ik = Ck(1414),
+         Gk = Ck(2019),
+         Vk = Ck(1884),
+         Yk = Ck(1917),
+         dk = Ck(1363),
+         uk = Ck.n(dk),
+         Kk = Ck(10407),
+         Qk = Ck(1402);
+ ... (32617 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/120.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/120.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/120.js#L4-L7)

```diff
-   8413: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => qZ,
-       g: () => zZ
+   8575: (kk, ek, Ck) => {
+     Ck.r(ek), Ck.d(ek, {
+       default: () => Xk
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/120.js` (Changed code · before: `L9-L1284` → after: `L8-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-c4b1e07d015b67da80ae77b6e75533cba57f73bb89a07595bb73d177209cfa9b) · [After (L8-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/120.js#L8-L4700) · [Before (L9-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/120.js#L9-L1284)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(1509),
-       yZ = QZ(8420),
-       rZ = QZ(2593),
-       NZ = QZ(4573),
-       gZ = QZ(8425),
-       IZ = QZ(1395);
-     const CZ = new WeakMap;
-     let KZ = 0;
- 
-     function vZ(ZZ) {
-       let fZ = CZ.get(ZZ);
-       return void 0 === fZ && (fZ = KZ++, CZ.set(ZZ, fZ)), fZ
-     }
- ... (1260 more removed lines; see GitHub link above)
+     const Xk = String.raw`export interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (4677 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L4)

```diff
-   8383: (ZZ, fZ, QZ) => {
+   8653: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L6-L110` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L6-L7) · [Before (L6-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L6-L110)

```diff
-       $: () => jZ,
-       $c: () => aZ.Hb,
-       Ab: () => aZ.$,
-       Ad: () => aZ.pc,
-       B: () => uZ,
-       Bb: () => IZ,
-       Be: () => HZ,
-       Cc: () => aZ.vb,
-       Cd: () => aZ.uc,
-       D: () => Cf,
-       Dd: () => aZ.vc,
-       E: () => SZ,
-       Ee: () => iZ,
-       Fb: () => oZ,
-       Fc: () => dZ,
-       H: () => AZ,
- ... (89 more removed lines; see GitHub link above)
+       b: () => Pk,
+       d: () => xk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L112-L116` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L9-L19) · [Before (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L112-L116)

```diff
-     var aZ = QZ(8385),
-       sZ = QZ(4543);
-     const GZ = Math.round(1e3 / aZ.Kc),
-       pZ = 4,
-       yZ = 2;
+     var Xk = Ck(1363),
+       Sk = Ck.n(Xk),
+       Tk = Ck(62),
+       wk = Ck(1510),
+       ik = Ck(8659),
+       Gk = Ck(2721),
+       Vk = Ck(4762),
+       Yk = Ck(8662),
+       dk = Ck(1402);
+     const uk = new WeakMap;
+     let Kk = 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L118-L119` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L21-L23) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L118-L119)

```diff
-     function rZ() {
-       return crypto.getRandomValues(new Uint32Array(yZ))
+     function Qk(kk) {
+       let ek = uk.get(kk);
+       return void 0 === ek && (ek = Kk++, uk.set(kk, ek)), ek
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L142` → after: `L27-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L27-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L27-L40) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L142)

```diff
-       return (ZZ.nametagsHidden ? bZ.NametagsHidden : 0) | (ZZ.crouchToggle ? bZ.CrouchToggle : 0) | (ZZ.bhopDisabled ? bZ.BhopDisabled : 0) | (ZZ.disableBobbing ? bZ.DisableBobbing : 0) | (ZZ.ezTowering ? bZ.EzTowering | bZ.EzTowerJump : 0) | (ZZ.ezBridging ? bZ.EzBridging : 0)  … [truncated]
+       let {
+         piece: ek
+       } = kk;
+       return "space" === ek.kind ? (0, dk.jsx)(dk.Fragment, {
+         children: ek.text
+       }) : (0, dk.jsx)("span", {
+         className: "DialogueWord",
+         style: {
+           "--word-delay": `${ek.delayMs}ms`
+         },
+         children: (0, dk.jsx)(ik.e, {
+           text: "icon" === ek.kind ? `[[${ek.icon}]]` : ek.text
+         })
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L181-L186` → after: `L44-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L44-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L44-L66) · [Before (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L181-L186)

```diff
-       const fZ = {
-         off: 0,
-         lit: KZ.CellLight,
-         all: KZ.CellLight | KZ.CellLightUnlit
-       } [ZZ.cellLight];
-       return (ZZ.showFog ? KZ.ShowFog : 0) | (ZZ.lighting ? KZ.Lighting : 0) | (ZZ.chunkFade ? KZ.ChunkFade : 0) | fZ
+       let {
+         display: ek
+       } = kk;
+       const {
+         selectedLanguage: Ck
+       } = (0, wk.D)(), Xk = (0, Tk.useMemo)((() => (0, Yk.e)((0, Yk.i)(ek).plan.pieces)), [ek, Ck.code]);
+       return (0, dk.jsxs)("div", {
+         className: Sk()("Dialogue", {
+           DialogueAnimateIn: !1 !== ek.animateIn
+         }),
+         children: [ek.speakerName && (0, dk.jsx)(Gk.c, {
+           text: ek.speakerName,
+           className: "DialogueSpeaker"
+         }), (0, dk.jsx)("p", {
+           className: "DialogueLine",
+           children: Xk.map(((kk, ek) => 1 === kk.length && "space" === kk[0].kind ? kk[0].text : (0, dk.jsx)("span", {
+ ... (7 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L189-L220` → after: `L560-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L560-L561) · [Before (L189-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L189-L220)

```diff
-         ResetFirst: 1,
-         AdStart: 2,
-         PreventMovement: 4,
-         AdEnd: 8,
-         PayloadMaxBytes: 1 << 20
-       },
-       bZ = {
-         NametagsHidden: 1,
-         CrouchToggle: 2,
-         BhopDisabled: 4,
-         DisableBobbing: 8,
-         EzTowering: 16,
-         EzBridging: 32,
-         ShowChunkBorders: 64,
-         TouchWalk: 128,
-         EdgeGuard: 256,
- ... (16 more removed lines; see GitHub link above)
+         getState: () => Tk.e.getCurrentState(),
+         onFrame: Sk.ib
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L222` → after: `L563-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L563-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L563-L583) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L222)

```diff
-       LZ = 1,
+       ik = (0, Xk.createContext)(wk);
+ 
+     function Gk() {
+       return (0, Xk.useContext)(ik)
+     }
+   },
+   8662: (kk, ek, Ck) => {
+     Ck.d(ek, {
+       e: () => jk,
+       i: () => Mk
+     });
+     var Xk = Ck(8667),
+       Sk = Ck(447);
+     const Tk = 120,
+       wk = 260,
+       ik = 1.15,
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L224-L231` → after: `L585-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L585-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L585-L593) · [Before (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L224-L231)

```diff
-       MZ = 16777215,
-       XZ = 4,
-       dZ = {
-         Resume: 1
-       },
-       EZ = {
-         Held: 1
-       };
+       Qk = "[\"')\\]\u300d\u300f\uff09]*",
+       Jk = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Qk}$`),
+       Pk = new RegExp(`[?\uff1f]${Qk}$`),
+       xk = new RegExp(`[!\uff01]${Qk}$`),
+       ck = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+       Ak = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
+       yk = new RegExp(`[${Ak}]`),
+       Uk = new RegExp(`[${Ak}]|[^${Ak}]+`, "g"),
+       Rk = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L233-L234` → after: `L595-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L595-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L595-L598) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L233-L234)

```diff
-     function tZ(ZZ, fZ) {
-       return (ZZ | fZ << 8) >>> 0
+     function lk(kk) {
+       let ek = 2166136261;
+       for (let Ck = 0; Ck < kk.length; Ck++) ek ^= kk.charCodeAt(Ck), ek = Math.imul(ek, 16777619);
+       return (ek >>> 0) / 4294967295 * 2 - 1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L238` → after: `L602-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L602-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L602-L615) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L238)

```diff
-       return 255 & ZZ
+       var ek;
+       if (yk.test(kk)) return 1;
+       const Ck = kk.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         Xk = Ck.replace(/[^0-9]/g, "");
+       if (Xk.length > 0 && !/\p{L}/u.test(Ck)) return Math.min(Xk.length, 4);
+       const Sk = null !== (ek = Ck.match(Rk)) && void 0 !== ek ? ek : [];
+       if (0 === Sk.length) {
+         var Tk, wk;
+         const kk = null !== (Tk = null === (wk = Ck.match(/\p{L}/gu)) || void 0 === wk ? void 0 : wk.length) && void 0 !== Tk ? Tk : 0;
+         return 0 === kk ? 0 : Math.min(Math.max(1, Math.round(kk / 2.5)), Kk)
+       }
+       const ik = Ck.replace(/[^\p{L}]/gu, ""),
+         Gk = Sk.length > 1 && "e" === Sk.at(-1) && ik.endsWith("e") && !ik.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(kk.replace(/[^\p{L}]/gu, ""));
+       return Math.min(Sk.length - (Gk ? 1 : 0), Kk)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L242` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L619) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L242)

```diff
-       return ZZ >>> 8
+       return kk.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L246` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L623-L624) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L246)

```diff
-       return ZZ + 3 & -4
+       const ek = kk.replace(/[^\p{L}]/gu, "");
+       return ek.length >= 2 && ek === ek.toUpperCase() && ek !== ek.toLowerCase()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L248-L279` → after: `L626-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L626-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L626-L724) · [Before (L248-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L248-L279)

```diff
-     const UZ = 16777216,
-       kZ = 20;
-     const VZ = 8,
-       DZ = 8,
-       YZ = 16777216,
-       OZ = {
-         JobResult: 1,
-         WorkerStarted: 2,
-         WorkerLost: 3,
-         WorldgenResult: 4,
-         WorldgenStarted: 5,
-         WorldgenLost: 6
-       },
-       FZ = {
-         Ok: 0,
-         Refused: 1,
- ... (16 more removed lines; see GitHub link above)
+ 
+     function Zk(kk, ek) {
+       var Ck;
+       const Kk = ek && (0, Xk.j)(ek),
+         Qk = null !== (Ck = null === Kk || void 0 === Kk ? void 0 : Kk.syllableMs) && void 0 !== Ck ? Ck : Xk.c,
+         Ak = function(kk) {
+           const ek = [];
+           for (const Xk of (0, Sk.Lc)(kk))
+             if ("string" === typeof Xk)
+               for (const kk of Xk.split(/(\s+)/)) {
+                 if ("" === kk) continue;
+                 if (/^\s+$/.test(kk)) {
+                   ek.push({
+                     kind: "space",
+                     text: kk
+                   });
+ ... (83 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L282` → after: `L727-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L727-L729) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L282)

```diff
-       return ZZ === mZ.WorldgenSeed || ZZ === mZ.Generate
+       if ("string" === typeof kk) return kk;
+       const ek = qk.e.get().getCurrentLanguageCode();
+       return (0, ak.u)(ek, kk.translationKey, (0, ak.s)(kk.params, bk.e.shown))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L284-L346` → after: `L731-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L731-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L731-L845) · [Before (L284-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L284-L346)

```diff
-     const xZ = 4,
-       wZ = 99,
-       jZ = {
-         PAIRS_MAX: 16,
-         FIXED_WORDS: 2,
-         PAIR_WORDS: 2,
-         WORDS_MAX: 34
-       },
-       BZ = {
-         BYTES: 12,
-         WEBGPU: 1,
-         GL: 2,
-         WEBGPU_LOSSES_MAX: 2,
-         LOST: 0,
-         PIPELINE_FAILED: 1,
-         RESTORE_LOST: 2
- ... (47 more removed lines; see GitHub link above)
+ 
+     function Mk(kk) {
+       const ek = void 0 === kk.voice ? null : (0, Xk.l)(kk.voice),
+         Ck = ek && (0, Xk.j)(ek);
+       return {
+         plan: Zk(rk(kk.line), Ck),
+         synth: Ck
+       }
+     }
+ 
+     function jk(kk) {
+       const ek = [];
+       let Ck = [];
+       for (const [Sk, Tk] of kk.entries()) {
+         var Xk;
+         "space" === Tk.kind && (" " !== Tk.text || "icon" !== (null === (Xk = kk[Sk + 1]) || void 0 === Xk ? void 0 : Xk.kind)) ? (Ck.length > 0 && ek.push(Ck), ek.push([Tk]), Ck = []) : Ck.push(Tk)
+ ... (99 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L348-L352` → after: `L847-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L847-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L847-L878) · [Before (L348-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L348-L352)

```diff
-       vf = {
-         BYTES: 16,
-         STRING_TYPE_BYTES: 24,
-         STRING_TYPE: 65535,
-         ERROR: 65534
+       timedClick: class {
+         constructor(kk, ek, Ck) {
+           var Xk;
+           this.resolveRequest = ek, this.tearDownNotification = Ck, this.startTime = void 0, this.timeWindowMs = void 0, this.isCompleted = !1, this.parameters = void 0, this.type = "timedClick", this.parameters = kk, this.timeWindowMs = null !== (Xk = this.parameters.MS) && void … [truncated]
+         }
+         handleMouseInput(kk) {
+           if (!kk || this.isCompleted) return;
+           Date.now() - this.startTime <= this.timeWindowMs && this.complete(!0)
+         }
+         handleTick() {
+           if (this.isCompleted) return;
+           Date.now() - this.startTime > this.timeWindowMs && this.complete(!1)
+         }
+         complete(kk) {
+           this.isCompleted = !0, this.resolveRequest(kk)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L354-L358` → after: `L880-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L880-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L880-L941) · [Before (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L354-L358)

```diff
-       uf = {
-         None: 0,
-         Bytes: 1,
-         Msgpack: 2,
-         MsgpackBin: 3
+       gravityBar: class {
+         constructor(kk, ek, Ck) {
+           var Xk;
+           this.resolveRequest = ek, this.tearDownNotification = Ck, this.parameters = void 0, this.type = "gravityBar", this.catchZonePosition = .5, this.catchZoneVelocity = 0, this.isMouseDown = !1, this.moverPosition = .5, this.moverTarget = Math.random(), this.ticksUntilDirect … [truncated]
+           const Sk = kk;
+           this.parameters = {
+             ...Sk,
+             hS: Tk.e.clamp(Sk.hS, .05, 1)
+           }, this.progress = null !== (Xk = Sk.fS) && void 0 !== Xk ? Xk : 30, this.ticksUntilDirectionChange = this.randomNumTicksUntilDirectionChange()
+         }
+         handleMouseInput(kk) {
+           this.isMouseDown = kk
+         }
+         handleTick(kk) {
+           this.isCompleted || (this.updateMover(), this.updateCatchZone(), this.updateProgress(kk))
+         }
+ ... (46 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L360-L368` → after: `L943-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L943-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L943-L989) · [Before (L360-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L360-L368)

```diff
-       qf = 12,
-       zf = {
-         Activated: 1,
-         Error: 2,
-         Left: 3,
-         Closed: 4,
-         Held: 5,
-         Resumed: 6,
-         ResumeRefused: 7
+       precisionBar: class {
+         constructor(kk, ek, Ck) {
+           var Xk, Sk, wk, ik, Gk;
+           this.resolveRequest = ek, this.tearDownNotification = Ck, this.startTime = void 0, this.speed = void 0, this.mS = void 0, this.isCompleted = !1, this.markerPosition = 0, this.parameters = void 0, this.type = "precisionBar";
+           const Vk = kk;
+           this.parameters = {
+             ...Vk,
+             speed: null !== (Xk = Vk.speed) && void 0 !== Xk ? Xk : .5,
+             mS: Tk.e.clamp(Vk.mS, .05, 1),
+             label: null !== (Sk = Vk.label) && void 0 !== Sk ? Sk : [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: null !== (wk = Vk.icon) && void 0 !== wk ? wk : null,
+             scale: null !== (ik = Vk.scale) && void 0 !== ik ? ik : 1,
+             rotation: null !== (Gk = Vk.rotation) && void 0 !== Gk ? Gk : 0
+           }, this.speed = this.parameters.speed, this.mS = this.parameters.mS, this.startTime = Date.now()
+ ... (31 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L370` → after: `L991-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L991-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L991-L1034) · [Before (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L370)

```diff
-       hf = 67108864;
+       rhythmClick: class {
+         constructor(kk, ek, Ck) {
+           this.resolveRequest = ek, this.tearDownNotification = Ck, this.parameters = void 0, this.type = "rhythmClick", this.shrinkStartTime = void 0, this.isCompleted = !1, this.successes = 0, this.misses = 0, this.lastClickResult = null, this.parameters = kk, this.shrinkStartT … [truncated]
+         }
+         handleMouseInput(kk) {
+           if (!kk || this.isCompleted) return;
+           const ek = this.getOuterCircleProgress();
+           if (ek <= this.parameters.BS && ek >= -this.parameters.BS) {
+             if (this.successes++, this.lastClickResult = !0, this.successes >= this.parameters.gS) return void this.complete(!0)
+           } else this.handleMiss();
+           this.shrinkStartTime = Date.now()
+         }
+         handleMiss() {
+           this.misses++, this.lastClickResult = !1, !(0, wk.L)(this.parameters.FS) && this.misses > this.parameters.FS ? this.complete(!1) : this.shrinkStartTime = Date.now()
+         }
+         handleTick() {
+ ... (28 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L372-L375` → after: `L1036-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1036-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L1036-L1041) · [Before (L372-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L372-L375)

```diff
-     function of(ZZ) {
-       for (const [fZ, QZ] of Object.entries(aZ.H))
-         if (QZ === ZZ) return fZ;
-       return `Unknown${ZZ}`
+     function ck() {
+       (0, Yk.h)(ik.x.Qte, Pk ? ik.x.Qte : 0), Pk ? Sk.k.Xd("qteStateUpdated", Pk.getState()) : Sk.k.Xd("qteStateUpdated", {
+         type: null,
+         typeSpecificParameters: null,
+         isActive: !1
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L377-L388` → after: `L1043-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1043-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L1043-L1100) · [Before (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L377-L388)

```diff
- 
-     function nf(ZZ) {
-       return {
-         status: ZZ[aZ.fb.Status],
-         lastError: ZZ[aZ.fb.LastError],
-         lastErrorDetail: ZZ[aZ.fb.LastErrorDetail],
-         errorCount: ZZ[aZ.fb.ErrorCount],
-         frameIndex: ZZ[aZ.fb.FrameIndex],
-         tickIndex: ZZ[aZ.fb.TickIndex],
-         renderPending: ZZ[aZ.fb.RenderPending],
-         firstView: ZZ[aZ.fb.FirstView],
-         chunksCancelled: ZZ[aZ.fb.ChunksCancelled]
+     class Ak {
+       constructor(kk, ek) {
+         this.resultPromise = kk, this.tearDownQTE = ek
+       }
+       static create(kk, ek, Ck) {
+         const Xk = Promise.race([kk, ek]);
+         return new Ak(Xk, Ck)
+       }
+       async getResult() {
+         return await this.resultPromise
+       }
+     }
+     class yk {
+       static queueQTE(kk, ek, Ck) {
+         let Xk, Sk;
+         const Tk = new Promise((kk => {
+ ... (42 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L392` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L1104) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L392)

```diff
-   8376: (ZZ, fZ, QZ) => {
+   8667: (kk, ek, Ck) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L394-L396` → after: `L1106-L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1106-L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L1106-L1110) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L394-L396)

```diff
-       b: () => pZ,
-       d: () => GZ,
-       f: () => sZ
+       c: () => Sk,
+       e: () => Xk,
+       g: () => Tk,
+       j: () => Gk,
+       l: () => wk
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L398` → after: `L1112-L1251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1112-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L1112-L1251) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L398)

```diff
-     var aZ = QZ(8383);
+     const Xk = ["sine", "triangle", "square", "sawtooth"],
+       Sk = 55,
+       Tk = {
+         soft: {
+           waveform: "sine",
+           pitchHz: 300,
+           glideSemitones: -.5,
+           durationMs: 80,
+           attackMs: 6,
+           releaseMs: 18,
+           lowpassHz: null,
+           volume: .6,
+           intonation: {
+             variationSemitones: 1.2,
+             declineSemitones: 1.5,
+             questionRiseSemitones: 3.5,
+ ... (124 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L401` → after: `L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L1254) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L401)

```diff
-       return "none" !== ZZ
+       return "string" !== typeof kk ? kk : Object.hasOwn(Tk, kk) ? Tk[kk] : null
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L404-L413` → after: `L1257-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1257-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L1257-L1258) · [Before (L404-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L404-L413)

```diff
-     function GZ(ZZ, fZ) {
-       if (!ZZ) return "none";
-       switch (fZ) {
-         case aZ.Ab.Drawn:
-           return "drawn";
-         case aZ.Ab.Paced:
-           return "paced";
-         default:
-           return "skipped"
-       }
+     function ik(kk, ek, Ck) {
+       return Math.min(Ck, Math.max(ek, kk))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L417` → after: `L1262-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L1262-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/121.js#L1262-L1283) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/121.js#L417)

```diff
-       return "drawn" === ZZ
+       const ek = ik(kk.durationMs, 10, 500),
+         Ck = ik(kk.attackMs, 0, ek),
+         {
+           intonation: Sk
+         } = kk;
+       return {
+         waveform: Xk.includes(kk.waveform) ? kk.waveform : "sine",
+         pitchHz: ik(kk.pitchHz, 20, 4e3),
+         glideSemitones: ik(kk.glideSemitones, -24, 24),
+         durationMs: ek,
+         attackMs: Ck,
+         releaseMs: ik(kk.releaseMs, 0, ek - Ck),
+         lowpassHz: null === kk.lowpassHz ? null : ik(kk.lowpassHz, 20, 2e4),
+         volume: ik(kk.volume, 0, 2),
+         intonation: {
+           variationSemitones: ik(Sk.variationSemitones, 0, 6),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L4)

```diff
-   8385: (ZZ, fZ, QZ) => {
+   8610: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L7-L9` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L7-L8) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L7-L9)

```diff
-       $b: () => wZ,
-       Ab: () => SZ,
-       Bc: () => UZ,
+       $e: () => Lk,
+       Bb: () => dk,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L11-L16` → after: `L10-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L10-L18) · [Before (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L11-L16)

```diff
-       Cb: () => WZ,
-       Dc: () => kZ,
-       Eb: () => YZ,
-       F: () => dZ,
-       H: () => yf,
-       Hb: () => FZ,
+       Cc: () => Xk.Lb,
+       Cd: () => ke,
+       De: () => Ek,
+       Ed: () => Xk.Dc,
+       Fb: () => Ak,
+       Fc: () => rk,
+       Fd: () => Xk.Fc,
+       Fe: () => vk,
+       G: () => fk,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L18-L19` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L20-L22) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L18-L19)

```diff
-       Ib: () => TZ,
-       Kb: () => OZ,
+       Ib: () => Xk.mb,
+       Id: () => Xk.Hc,
+       K: () => pk,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L21-L24` → after: `L24-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L24-L31) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L21-L24)

```diff
-       L: () => vZ,
-       Nb: () => RZ,
-       Nc: () => Nf,
-       P: () => PZ,
+       Ke: () => Wk,
+       Mb: () => Xk.ob,
+       Mc: () => yk,
+       Md: () => Xk.Lc,
+       Nd: () => Xk.Nc,
+       O: () => Xk.F,
+       Oe: () => Ok,
+       Pe: () => mk,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L27-L30` → after: `L35-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L35-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L35-L46) · [Before (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L27-L30)

```diff
-       Sb: () => Qf,
-       U: () => qZ,
-       W: () => HZ,
-       Wb: () => BZ,
+       Rd: () => Xk.Oc,
+       Re: () => Ye,
+       T: () => qk,
+       Tb: () => Ge,
+       Te: () => Ae,
+       Ub: () => Yk,
+       Uc: () => Sk.h,
+       Ue: () => Uk,
+       Vd: () => uk,
+       Wb: () => Xk.sb,
+       X: () => wk,
+       Xc: () => ck,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L32` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L48-L50) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L32)

```diff
-       Yb: () => mZ,
+       Ye: () => gk,
+       Zb: () => Hk,
+       Zd: () => Zk,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L34-L38` → after: `L52-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L52-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L52-L65) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L34-L38)

```diff
-       bb: () => aZ,
-       d: () => AZ,
-       dc: () => lZ,
-       e: () => bZ,
-       f: () => JZ,
+       _c: () => we,
+       _e: () => zk,
+       ad: () => Xk.Wb,
+       b: () => Xk.c,
+       bb: () => Xk.P,
+       bc: () => Xe,
+       be: () => Xk.Sc,
+       bf: () => jk,
+       cc: () => Bk,
+       cd: () => Xk.Yb,
+       cf: () => Gk,
+       dd: () => Xk.ac,
+       de: () => Xk.Tc,
+       e: () => Xk.g,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L40` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L67-L69) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L40)

```diff
-       g: () => cZ,
+       fc: () => Xk.xb,
+       ff: () => hk,
+       gb: () => Xk.T,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L42-L43` → after: `L71-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L71-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L71-L75) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L42-L43)

```diff
-       h: () => oZ,
-       hb: () => EZ,
+       gd: () => Xk.ec,
+       he: () => Ce,
+       hf: () => ye,
+       i: () => Xk.h,
+       ib: () => ee,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L45-L58` → after: `L77-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L77-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L77-L97) · [Before (L45-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L45-L58)

```diff
-       kc: () => DZ,
-       l: () => nZ,
-       lb: () => gf,
-       mb: () => CZ,
-       mc: () => VZ,
-       nb: () => KZ,
-       o: () => uZ,
-       ob: () => IZ,
-       pc: () => xZ,
-       q: () => XZ,
-       rb: () => gZ,
-       sb: () => rZ,
-       sc: () => af,
-       t: () => MZ,
+       jd: () => Xk.fc,
+       je: () => Xk.Vc,
+       jf: () => Qk,
+       l: () => Xk.l,
+       lb: () => Xk.V,
+       mc: () => Xk.Bb,
+       n: () => oe,
+       nc: () => Ke,
+       nd: () => Xk.pc,
+       ne: () => Tk,
+       p: () => Pk,
+       pb: () => Nk,
+       pc: () => Xk.Hb,
+       pd: () => ce,
+       pe: () => xk,
+       qc: () => Sk.c,
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L60-L63` → after: `L99-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L99-L106) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L60-L63)

```diff
-       vb: () => tZ,
-       vc: () => Zf,
-       w: () => rf,
-       wb: () => NZ,
+       ud: () => Xk.qc,
+       v: () => Xk.q,
+       vb: () => Xk.fb,
+       wc: () => Dk,
+       xb: () => Xk.jb,
+       xd: () => Xk.rc,
+       xe: () => sk,
+       y: () => Jk,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L65` → after: `L108-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L108-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L108-L110) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L65)

```diff
-       z: () => hZ
+       zc: () => ak,
+       zd: () => Xk.vc,
+       ze: () => tk
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L67-L232` → after: `L112-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L112-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L112-L124) · [Before (L67-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L67-L232)

```diff
-     const aZ = 38,
-       sZ = 33.333333333333336,
-       GZ = {
-         AbiVersion: 0,
-         Status: 1,
-         LastError: 2,
-         ErrorCount: 3,
-         FrameIndex: 4,
-         TicksRun: 5,
-         TicksDropped: 6,
-         Alpha: 7,
-         NetOutPtr: 8,
-         NetOutLen: 9,
-         WorkerOutPtr: 10,
-         WorkerOutLen: 11,
-         EventsPtr: 12,
- ... (150 more removed lines; see GitHub link above)
+     var Xk = Ck(8612),
+       Sk = Ck(4728);
+     const Tk = Math.round(1e3 / Xk.Vc),
+       wk = 4,
+       ik = 2;
+ 
+     function Gk() {
+       return crypto.getRandomValues(new Uint32Array(ik))
+     }
+     const Vk = {
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L235-L236` → after: `L127-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L127-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L127-L222) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L235-L236)

```diff
-       bZ = 524288,
-       AZ = 1048576,
+       dk = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       uk = 3,
+       Kk = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+         CellLight: 8,
+         CellLightUnlit: 16
+       };
+ 
+     function Qk(kk) {
+       return (kk.nametagsHidden ? lk.NametagsHidden : 0) | (kk.crouchToggle ? lk.CrouchToggle : 0) | (kk.bhopDisabled ? lk.BhopDisabled : 0) | (kk.disableBobbing ? lk.DisableBobbing : 0) | (kk.ezTowering ? lk.EzTowering | lk.EzTowerJump : 0) | (kk.ezBridging ? lk.EzBridging : 0)  … [truncated]
+ ... (80 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L238-L361` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L224) · [Before (L238-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L238-L361)

```diff
-       SZ = 1,
-       LZ = {
-         Edit: 0,
-         Sent: 1,
-         Done: 2,
-         Failed: 3,
-         Shown: 4,
-         Replaced: 5,
-         Emptied: 6,
-         Stale: 7,
-         Audit: 8
-       },
-       eZ = {
-         Empty: 1,
-         OldGeneration: 2,
-         Waiting: 4,
- ... (108 more removed lines; see GitHub link above)
+       qk = 16777215,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L364-L441` → after: `L326-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L326-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L326-L352) · [Before (L364-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L364-L441)

```diff
-       kZ = 65535,
-       VZ = {
-         Open: 1,
-         TooLarge: 2,
-         NothingStaged: 3,
-         NotPlayback: 4,
-         NotOpen: 5,
-         BadValue: 6,
-         Crop: 7,
-         NotLive: 8,
-         ModuleLoad: 9,
-         ModuleTrap: 10,
-         Port: 11
-       },
-       DZ = {
-         Busy: 0,
- ... (62 more removed lines; see GitHub link above)
+       we = 12,
+       ie = {
+         SessionBased: 1,
+         ReplayOffer: 2
+       },
+       Ge = 4,
+       Ve = 8,
+       Ye = 8,
+       de = {
+         HEAD_BYTES: 28,
+         UPDATE: 1,
+         REMOVE: 2
+       },
+       ue = {
+         Crit: 1,
+         HitSelf: 2
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L445-L684` → after: `L356-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L356-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L356-L390) · [Before (L445-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L445-L684)

```diff
-         Paused: 1,
-         Playing: 2,
-         Cropping: 3,
-         Loading: 4
-       },
-       Qf = 2,
-       af = {
-         UiText: 0,
-         Environment: 6,
-         Hud: 12,
-         Count: 19
-       },
-       sf = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShi … [truncated]
-       Gf = {
-         SkyTable: 600,
-         SkyImagesReady: 601,
- ... (224 more removed lines; see GitHub link above)
+         Bytes: 1,
+         Msgpack: 2,
+         MsgpackBin: 3
+       },
+       Pe = 12,
+       xe = {
+         Activated: 1,
+         Error: 2,
+         Left: 3,
+         Closed: 4,
+         Held: 5,
+         Resumed: 6,
+         ResumeRefused: 7
+       },
+       ce = 67108864;
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L686` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L392) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L686)

```diff
-   39726: (ZZ, fZ, QZ) => {
+   8607: (kk, ek, Ck) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L690` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L396) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L690)

```diff
-       f: () => GZ
+       d: () => Sk
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L692-L734` → after: `L398-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L398-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L398-L401) · [Before (L692-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L692-L734)

```diff
-     var aZ = QZ(116),
-       sZ = QZ(796);
- 
-     function GZ(ZZ, fZ, QZ) {
-       if ("webgpu" === ZZ) return QZ ? ((0, aZ.seedGpuVendor)(QZ), {
-         vendor: QZ,
-         renderer: ""
-       }) : null;
-       try {
-         const QZ = gZ(ZZ, fZ);
-         "webgl" === ZZ && QZ && (0, sZ.H)(QZ);
-         const GZ = null === QZ || void 0 === QZ ? void 0 : QZ.getExtension("WEBGL_debug_renderer_info");
-         if (QZ && GZ) {
-           const ZZ = String(QZ.getParameter(GZ.UNMASKED_VENDOR_WEBGL)),
-             fZ = String(QZ.getParameter(GZ.UNMASKED_RENDERER_WEBGL));
-           return (0, aZ.seedGpuVendor)(ZZ), (0, sZ.N)(ZZ, fZ), {
- ... (27 more removed lines; see GitHub link above)
+     var Xk = Ck(8610);
+ 
+     function Sk(kk) {
+       return "none" !== kk
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L738-L761` → after: `L405-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L405-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L405-L412) · [Before (L738-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L738-L761)

```diff
-       return "transferControlToOffscreen" in fZ ? "webgl" === ZZ ? fZ.getContext("webgl2") : fZ.getContext("webgl") : fZ.getContext("webgl2")
-     }
-   },
-   39740: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => NZ,
-       g: () => CZ,
-       j: () => IZ
-     });
-     var aZ = QZ(965),
-       sZ = QZ(6322),
-       GZ = QZ(116),
-       pZ = QZ(787),
-       yZ = QZ(1053);
-     const rZ = new Set;
- 
- ... (8 more removed lines; see GitHub link above)
+       if (!kk) return "none";
+       switch (ek) {
+         case Xk.xb.Drawn:
+           return "drawn";
+         case Xk.xb.Paced:
+           return "paced";
+         default:
+           return "skipped"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L763-L794` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/122.js#L414-L417) · [Before (L763-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/122.js#L763-L794)

```diff
-       const QZ = (0, aZ.v)();
-       return null !== QZ && ZZ.has(QZ) ? ZZ => (0, aZ.t)((0, pZ.c)(ZZ).vendor, QZ) : "compat" === (0, sZ.c)() ? function(ZZ) {
-         if (null !== ZZ && sZ.b.has(ZZ)) return;
-         return fZ => {
-           const {
-             vendor: QZ,
-             architecture: yZ
-           } = (0, pZ.c)(fZ);
-           return null !== ZZ ? function(ZZ, fZ) {
-             return (0, aZ.t)(ZZ, fZ) || (0, aZ.h)(ZZ, "") === fZ
-           }(QZ, ZZ) : !gZ.has((0, GZ.normaliseGpuVendor)(QZ)) && !sZ.b.has((0, aZ.h)(QZ, yZ))
-         }
-       }(QZ) : void 0
-     }
-     const gZ = new Set(["arm", "powervr"]);
- 
- ... (16 more removed lines; see GitHub link above)
+     }
+ 
+     function wk(kk) {
+       return "drawn" === kk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L4)

```diff
-   8385: (ZZ, fZ, QZ) => {
+   8612: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L8)

```diff
-       $: () => yZ,
-       $b: () => wZ,
-       Ab: () => SZ,
+       B: () => qk,
+       Bb: () => Kk,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L15` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L13) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L15)

```diff
-       H: () => yf,
+       Fc: () => sk,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L18-L22` → after: `L16-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L16-L21) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L18-L22)

```diff
-       Ib: () => TZ,
-       Kb: () => OZ,
-       Kc: () => sZ,
-       L: () => vZ,
-       Nb: () => RZ,
+       I: () => ck,
+       J: () => xk,
+       Jc: () => Se,
+       Lb: () => jk,
+       Lc: () => Fk,
+       M: () => rk,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L26-L29` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L27-L33) · [Before (L26-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L26-L29)

```diff
-       R: () => pf,
-       Sb: () => Qf,
-       U: () => qZ,
-       W: () => HZ,
+       Sc: () => Dk,
+       T: () => Qk,
+       Tc: () => Ek,
+       Ub: () => nk,
+       Uc: () => Te,
+       V: () => hk,
+       Vc: () => Sk,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L31` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L35) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L31)

```diff
-       Y: () => iZ,
+       Wc: () => Ve,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L34-L38` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L39-L43) · [Before (L34-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L34-L38)

```diff
-       bb: () => aZ,
-       d: () => AZ,
-       dc: () => lZ,
-       e: () => bZ,
-       f: () => JZ,
+       ab: () => zk,
+       ac: () => vk,
+       c: () => pk,
+       cb: () => Lk,
+       ec: () => Wk,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L43-L45` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L48-L49) · [Before (L43-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L43-L45)

```diff
-       hb: () => EZ,
-       ic: () => eZ,
-       kc: () => DZ,
+       jb: () => ik,
+       jc: () => oe,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L47` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L51) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L47)

```diff
-       lb: () => gf,
+       lc: () => Xe,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L55` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L57-L58) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L55)

```diff
-       rb: () => gZ,
+       qc: () => Ok,
+       rc: () => Bk,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L57-L59` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L60) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L57-L59)

```diff
-       sc: () => af,
-       t: () => MZ,
-       uc: () => jZ,
+       u: () => Jk,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L62-L65` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L63-L65) · [Before (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L62-L65)

```diff
-       w: () => rf,
-       wb: () => NZ,
-       yc: () => ff,
-       z: () => hZ
+       x: () => bk,
+       xb: () => uk,
+       xc: () => Zk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L67)

```diff
-     const aZ = 38,
+     const Xk = 42,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L107` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L107-L111) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L107)

```diff
-         RenderEmitUs: 37
+         RenderEmitUs: 37,
+         UploadBytes: 38,
+         UploadImageBytes: 39,
+         UploadLargestImage: 40,
+         GrowthCopyBytes: 41
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L146` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L150-L151) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L146)

```diff
-         JoinPreload: 64
+         JoinPreload: 64,
+         ProgramsAlone: 4096
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L148` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L153) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L148)

```diff
-       CZ = 20,
+       uk = 22,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L169` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L174-L176) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L169)

```diff
-         OldestRequestMs: 19
+         OldestRequestMs: 19,
+         ChunksWanted: 20,
+         JobsQueued: 21
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L686` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L693) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L686)

```diff
-   44468: (ZZ, fZ, QZ) => {
+   40024: (kk, ek, Ck) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L688-L691` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L695-L697) · [Before (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L688-L691)

```diff
-       e: () => uZ,
-       f: () => oZ,
-       j: () => hZ,
-       k: () => qZ
+       c: () => Vk,
+       d: () => Yk,
+       f: () => wk
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L693-L699` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L699-L701) · [Before (L693-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L693-L699)

```diff
-     var aZ = QZ(23),
-       sZ = QZ(44472),
-       GZ = QZ(42445),
-       pZ = QZ(44476),
-       yZ = QZ(44466),
-       rZ = QZ(44481),
-       NZ = QZ(44501);
+     var Xk = Ck(116),
+       Sk = Ck(782),
+       Tk = Ck(6649);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L701-L704` → after: `L703-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L703-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L703-L722) · [Before (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L701-L704)

```diff
-     function gZ(ZZ) {
-       var fZ, QZ;
-       const aZ = (0, GZ.h)();
-       return aZ ? null === (fZ = (0, sZ.e)(aZ.api, ZZ[0], ZZ[1], ZZ[2])) || void 0 === fZ || null === (QZ = fZ.persisted) || void 0 === QZ ? void 0 : QZ.shared : void 0
+     function wk(kk, ek, Ck) {
+       if ("webgpu" === kk) return Ck ? ((0, Xk.seedGpuVendor)(Ck), {
+         vendor: Ck,
+         renderer: ""
+       }) : null;
+       try {
+         const Ck = dk(kk, ek);
+         "webgl" === kk && Ck && (0, Sk.H)(Ck);
+         const wk = null === Ck || void 0 === Ck ? void 0 : Ck.getExtension("WEBGL_debug_renderer_info");
+         if (Ck && wk) {
+           const kk = String(Ck.getParameter(wk.UNMASKED_VENDOR_WEBGL)),
+             ek = String(Ck.getParameter(wk.UNMASKED_RENDERER_WEBGL));
+           return (0, Xk.seedGpuVendor)(kk), (0, Sk.P)(kk, ek), (0, Tk.o)(ek), {
+             vendor: kk,
+             renderer: ek
+           }
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L708` → after: `L728-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L728-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L728-L738) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L708)

```diff
-       return `${ZZ[0]},${ZZ[1]},${ZZ[2]}`
+       const ek = [];
+       try {
+         const Ck = dk("webgl", kk);
+         if (Ck) {
+           const kk = Ck.getExtension("WEBGL_debug_renderer_info"),
+             Xk = [Ck.VENDOR, Ck.RENDERER, ...kk ? [kk.UNMASKED_VENDOR_WEBGL, kk.UNMASKED_RENDERER_WEBGL] : []];
+           ek.push(...Xk.map((kk => String(Ck.getParameter(kk)))))
+         }
+       } catch {}
+       const Ck = ek.join(" ");
+       Gk = ik && /PowerVR|Imagination/.test(Ck) && Ck.includes("ANGLE"), Gk && console.info("[rendererGpu] a PowerVR GPU through ANGLE: images come with their mip levels")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L718-L736` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L745-L746) · [Before (L718-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L718-L736)

```diff
-     function qZ(ZZ) {
-       const fZ = null !== KZ && KZ.key === IZ(ZZ.pos) ? KZ.type : null;
-       if (null === fZ) return ZZ;
-       let QZ = null;
-       if ("Iron" === fZ) {
-         const {
-           cachedPasskey: fZ,
-           ...aZ
-         } = zZ(ZZ.pos);
-         QZ = {
-           ty: null !== fZ && void 0 !== fZ ? fZ : [0, 0, 0, 0],
-           ...aZ
-         }
-       }
-       return {
-         ...ZZ,
- ... (3 more removed lines; see GitHub link above)
+     function dk(kk, ek) {
+       return "transferControlToOffscreen" in ek ? "webgl" === kk ? ek.getContext("webgl2") : ek.getContext("webgl") : ek.getContext("webgl2")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L845` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L749) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L845)

```diff
-   44513: (ZZ, fZ, QZ) => {
+   40038: (kk, ek, Ck) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L849` → after: `L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L753) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L849)

```diff
-       g: () => gZ
+       h: () => dk
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L851-L859` → after: `L755-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L755-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L755-L759) · [Before (L851-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L851-L859)

```diff
-     var aZ = QZ(44456),
-       sZ = QZ(8367),
-       GZ = QZ(42445);
- 
-     function pZ() {
-       var ZZ;
-       const fZ = null === (ZZ = (0, GZ.h)()) || void 0 === ZZ ? void 0 : ZZ.api.localId;
-       return void 0 === fZ || fZ === aZ.Uc ? null : String(fZ)
-     }
+     var Xk = Ck(946),
+       Sk = Ck(6524),
+       Tk = Ck(116),
+       wk = Ck(778),
+       ik = Ck(1062);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L864-L872` → after: `L763-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L763-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L763-L769) · [Before (L864-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L864-L872)

```diff
-       const ZZ = (0, GZ.h)();
-       if (null === ZZ) return;
-       let fZ = null;
-       for (const aZ of yZ) try {
-         aZ.follow(ZZ)
-       } catch (QZ) {
-         fZ ??= {
-           error: QZ
-         }
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gk;
+       if (ik.f) return;
+       const ek = (0, Tk.pageOperatingSystem)();
+       if ("android" !== ek && "windows" !== ek) return;
+       if ("windows" === ek) {
+         if ((0, ik.d)("webgl_default")) return;
+         return kk => "qualcomm" === (0, Tk.normaliseGpuVendor)((0, wk.e)(kk).vendor)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L874-L1161` → after: `L771-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L771-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L771-L781) · [Before (L874-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L874-L1161)

```diff
-       if (null !== fZ) throw fZ.error
-     }
- 
-     function gZ(ZZ) {
-       let fZ = null,
-         QZ = null,
-         aZ = !1;
-       const pZ = {
-         follow(sZ) {
-           if (aZ || sZ === fZ) return;
-           const GZ = QZ;
-           if (fZ = sZ, QZ = null, null === GZ || void 0 === GZ || GZ(), aZ) return;
-           const pZ = ZZ(sZ);
-           aZ ? pZ() : QZ = pZ
-         }
-       };
- ... (272 more removed lines; see GitHub link above)
+       const Ck = (0, Xk.x)();
+       return null !== Ck && kk.has(Ck) ? kk => (0, Xk.u)((0, wk.e)(kk).vendor, Ck) : "compat" === (0, Sk.d)() ? function(kk) {
+         if (null !== kk && Sk.c.has(kk)) return;
+         return ek => {
+           const {
+             vendor: Ck,
+             architecture: ik
+           } = (0, wk.e)(ek);
+           return null !== kk ? function(kk, ek) {
+             return (0, Xk.u)(kk, ek) || (0, Xk.k)(kk, "") === ek
+           }(Ck, kk) : !Yk.has((0, Tk.normaliseGpuVendor)(Ck)) && !Sk.c.has((0, Xk.k)(Ck, ik))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1163-L1225` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L783) · [Before (L1163-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L1163-L1225)

```diff
-       },
-       SZ = {
-         enchantingOffer: uZ.c.queries.enchantingOffer
-       }
-   },
-   44472: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => NZ,
-       i: () => rZ,
-       l: () => yZ
-     });
-     var aZ = QZ(1573),
-       sZ = QZ(44456);
-     const GZ = new TextDecoder,
-       pZ = new TextEncoder;
- 
- ... (47 more removed lines; see GitHub link above)
+       }(Ck) : void 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1229-L1230` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L788) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L1229-L1230)

```diff
-       if (pZ(ZZ)) throw ZZ;
-       console.error(fZ, ZZ)
+       return "override" === kk ? () => !0 : ek()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1232-L1295` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L790) · [Before (L1232-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L1232-L1295)

```diff
- 
-     function rZ(ZZ, fZ, QZ, sZ, GZ) {
-       if (fZ % sZ !== 0 || fZ + QZ > ZZ.byteLength) throw new aZ(`${GZ}: ${QZ} bytes at ${fZ}, ${sZ}-aligned, outside ${ZZ.byteLength} bytes of memory`)
-     }
- 
-     function NZ(ZZ, fZ, QZ, aZ, sZ) {
-       return 0 === QZ ? null : (rZ(fZ, QZ, aZ * ZZ.BYTES_PER_ELEMENT, ZZ.BYTES_PER_ELEMENT, sZ), new ZZ(fZ, QZ, aZ))
-     }
- 
-     function gZ(ZZ, fZ, QZ, aZ, sZ) {
-       return 0 === fZ ? null : (rZ(ZZ, fZ, QZ, aZ, sZ), new DataView(ZZ, fZ, QZ))
-     }
-   },
-   42445: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => aZ,
- ... (48 more removed lines; see GitHub link above)
+     async function uk() {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1297-L1298` → after: `L792-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L792-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L792-L799) · [Before (L1297-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L1297-L1298)

```diff
-         const QZ = await CZ(ZZ);
-         await QZ.loadClientGame(fZ)
+         const kk = Vk(),
+           ek = navigator.gpu;
+         if (void 0 === kk || void 0 === ek) return !1;
+         const Ck = await (0, wk.l)(ek, {
+           seed: !1,
+           compatibility: kk
+         });
+         return "string" !== typeof Ck && Ck.compatibility && !(0, wk.h)(Ck.adapter)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L1300` → after: `L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/123.js#L801) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/123.js#L1300)

```diff
-         throw new aZ(QZ)
+         return console.error("WebGPU compatibility-mode adapter request failed.", kk), !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L4)

```diff
-   42628: (ZZ, fZ, QZ) => {
+   8612: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L6-L378` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L6-L7) · [Before (L6-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L6-L378)

```diff
-       c: () => gZ,
-       f: () => yZ,
-       h: () => NZ,
-       i: () => rZ,
-       j: () => oZ
-     });
-     var aZ = QZ(475),
-       sZ = QZ(2341),
-       GZ = QZ(8385);
-     class pZ {
-       constructor(ZZ, fZ) {
-         this.width = ZZ, this.capacity = fZ, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ZZ * fZ)
-       }
-       push(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         const QZ = this.data,
- ... (357 more removed lines; see GitHub link above)
+       B: () => qk,
+       Bb: () => Kk,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L385` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L13) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L385)

```diff
-       H: () => yf,
+       Fc: () => sk,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L388-L392` → after: `L16-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L16-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L16-L21) · [Before (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L388-L392)

```diff
-       Ib: () => TZ,
-       Kb: () => OZ,
-       Kc: () => sZ,
-       L: () => vZ,
-       Nb: () => RZ,
+       I: () => ck,
+       J: () => xk,
+       Jc: () => Se,
+       Lb: () => jk,
+       Lc: () => Fk,
+       M: () => rk,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L396-L399` → after: `L27-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L27-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L27-L33) · [Before (L396-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L396-L399)

```diff
-       R: () => pf,
-       Sb: () => Qf,
-       U: () => qZ,
-       W: () => HZ,
+       Sc: () => Dk,
+       T: () => Qk,
+       Tc: () => Ek,
+       Ub: () => nk,
+       Uc: () => Te,
+       V: () => hk,
+       Vc: () => Sk,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L401` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L35) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L401)

```diff
-       Y: () => iZ,
+       Wc: () => Ve,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L404-L408` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L39-L43) · [Before (L404-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L404-L408)

```diff
-       bb: () => aZ,
-       d: () => AZ,
-       dc: () => lZ,
-       e: () => bZ,
-       f: () => JZ,
+       ab: () => zk,
+       ac: () => vk,
+       c: () => pk,
+       cb: () => Lk,
+       ec: () => Wk,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L413-L415` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L48-L49) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L413-L415)

```diff
-       hb: () => EZ,
-       ic: () => eZ,
-       kc: () => DZ,
+       jb: () => ik,
+       jc: () => oe,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L417` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L51) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L417)

```diff
-       lb: () => gf,
+       lc: () => Xe,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L425` → after: `L57-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L57-L58) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L425)

```diff
-       rb: () => gZ,
+       qc: () => Ok,
+       rc: () => Bk,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L427-L429` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L60) · [Before (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L427-L429)

```diff
-       sc: () => af,
-       t: () => MZ,
-       uc: () => jZ,
+       u: () => Jk,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L432-L435` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L63-L65) · [Before (L432-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L432-L435)

```diff
-       w: () => rf,
-       wb: () => NZ,
-       yc: () => ff,
-       z: () => hZ
+       x: () => bk,
+       xb: () => uk,
+       xc: () => Zk
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L437` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L67) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L437)

```diff
-     const aZ = 38,
+     const Xk = 42,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L477` → after: `L107-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L107-L111) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L477)

```diff
-         RenderEmitUs: 37
+         RenderEmitUs: 37,
+         UploadBytes: 38,
+         UploadImageBytes: 39,
+         UploadLargestImage: 40,
+         GrowthCopyBytes: 41
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L516` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L150-L151) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L516)

```diff
-         JoinPreload: 64
+         JoinPreload: 64,
+         ProgramsAlone: 4096
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L518` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L153) · [Before (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L518)

```diff
-       CZ = 20,
+       uk = 22,
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L539` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/124.js#L174-L176) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/124.js#L539)

```diff
-         OldestRequestMs: 19
+         OldestRequestMs: 19,
+         ChunksWanted: 20,
+         JobsQueued: 21
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/125.js#L4)

```diff
-   44601: (ZZ, fZ, QZ) => {
+   42797: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L7` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L10) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L7)

```diff
-       d: () => GZ,
-       e: () => pZ
+       e: () => Yk,
+       g: () => ik,
+       j: () => Vk,
+       m: () => Gk,
+       q: () => Ak
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L9-L10` → after: `L12-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L12-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/125.js#L12-L355) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/125.js#L9-L10)

```diff
-     var aZ = QZ(23);
-     let sZ = !1;
+     var Xk = Ck(438),
+       Sk = Ck(2504),
+       Tk = Ck(8612);
+     class wk {
+       constructor(kk, ek) {
+         this.width = kk, this.capacity = ek, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(kk * ek)
+       }
+       push(kk) {
+         let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const Ck = this.data,
+           Xk = this.next * this.width;
+         for (let Sk = 0; Sk < this.width; Sk++) Ck[Xk + Sk] = kk[ek + Sk];
+         this.next = (this.next + 1) % this.capacity, this.size = Math.min(this.size + 1, this.capacity)
+       }
+       rows() {
+         let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+ ... (328 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L13-L17` → after: `L358-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L358-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/125.js#L358-L371) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/125.js#L13-L17)

```diff
-       return sZ
-     }
- 
-     function pZ(ZZ) {
-       sZ !== ZZ && (sZ = ZZ, aZ.l.jI("replayViewer|videoExportChanged"))
+       var kk;
+       null === (kk = Pk) || void 0 === kk || kk.endTake()
+     }
+     async function Ak(kk) {
+       var ek;
+       null === (ek = Pk) || void 0 === ek || ek.takeRecords();
+       const {
+         clientHintsRead: Xk,
+         debugDeviceLines: Sk
+       } = await Ck.e(38).then((() => Ck(14312)));
+       await Xk, Vk.q.save({
+         ...kk,
+         device: Sk()
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L20` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/125.js#L374) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/125.js#L20)

```diff
-   44638: (ZZ, fZ, QZ) => {
+   8612: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L22` → after: `L376-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L376-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/125.js#L376-L435) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/125.js#L22)

```diff
-       b: () => sZ
+       B: () => qk,
+       Bb: () => Kk,
+       Bc: () => ak,
+       Cb: () => dk,
+       Dc: () => Ik,
+       Eb: () => Yk,
+       F: () => Ge,
+       Fc: () => sk,
+       Hb: () => Gk,
+       Hc: () => Nk,
+       I: () => ck,
+       J: () => xk,
+       Jc: () => Se,
+       Lb: () => jk,
+       Lc: () => Fk,
+       M: () => rk,
+ ... (44 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L24-L293` → after: `L437-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L437-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/125.js#L437-L1061) · [Before (L24-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/125.js#L24-L293)

```diff
-     let aZ = null;
- 
-     function sZ() {
-       return aZ ??= QZ.e(77).then((() => QZ(55992))).then((ZZ => {
-         let {
-           TEXTURE_NAMES: fZ
-         } = ZZ;
-         return fZ
-       }), (ZZ => {
-         throw aZ = null, ZZ
-       })), aZ
-     }
-   },
-   10698: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => yZ,
- ... (254 more removed lines; see GitHub link above)
+     const Xk = 42,
+       Sk = 33.333333333333336,
+       Tk = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (609 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4-L93` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L4) · [Before (L4-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L4-L93)

```diff
-   39872: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => NZ,
-       f: () => rZ,
-       i: () => yZ
-     });
-     var aZ = QZ(155);
-     const sZ = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let GZ = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       pZ = sZ;
-     new Map, new Map, new Map;
- 
-     function yZ(ZZ) {
-       var fZ;
-       return null !== (fZ = (0, aZ.e)(GZ, ZZ)) && void 0 !== fZ ? fZ : null
-     }
- ... (74 more removed lines; see GitHub link above)
+   44795: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L126-L155` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L9-L10) · [Before (L126-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L126-L155)

```diff
-     var aZ = QZ(20);
- 
-     function sZ(ZZ, fZ) {
-       return ZZ && !fZ
-     }
- 
-     function GZ() {
-       return sZ(aZ.e.get("isTouchScreen"), aZ.e.get("clientEscMenuOptions").touchActionButtons)
-     }
-   },
-   13345: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => yZ,
-       i: () => gZ,
-       m: () => pZ,
-       q: () => rZ,
- ... (14 more removed lines; see GitHub link above)
+     var Xk = Ck(26);
+     let Sk = !1;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L158-L192` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L13) · [Before (L158-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L158-L192)

```diff
-       var ZZ;
-       return null !== (null !== (ZZ = sZ.c.get("_spectatorHud")) && void 0 !== ZZ ? ZZ : null)
-     }
- 
-     function rZ(ZZ) {
-       return function() {
-         pZ() || ZZ(...arguments)
-       }
-     }
- 
-     function NZ(ZZ) {
-       const fZ = rZ(ZZ),
-         QZ = [(0, aZ.p)("yourAttackHit", fZ), (0, aZ.p)("damagedByOtherPlayer", fZ), (0, aZ.p)("localGunHitmarker", ZZ)];
-       return () => {
-         for (const ZZ of QZ) ZZ()
-       }
- ... (19 more removed lines; see GitHub link above)
+       return Sk
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L196` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L17) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L196)

```diff
-       return ZZ.toFixed(1)
+       Sk !== kk && (Sk = kk, Xk.k.Xd("replayViewer|videoExportChanged"))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L203` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L20) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L203)

```diff
-   13464: (ZZ, fZ, QZ) => {
+   44837: (kk, ek, Ck) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L205-L218` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L22) · [Before (L205-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L205-L218)

```diff
-       B: () => MZ,
-       D: () => KZ,
-       e: () => qZ,
-       f: () => uZ,
-       g: () => nZ,
-       i: () => PZ,
-       j: () => zZ,
-       n: () => tZ,
-       o: () => HZ,
-       p: () => AZ,
-       q: () => hZ,
-       t: () => oZ,
-       v: () => vZ,
-       z: () => EZ
+       c: () => Sk
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L327-L467` → after: `L27-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L27-L34) · [Before (L327-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L327-L467)

```diff
-       var ZZ;
-       const fZ = LZ;
-       if (null === fZ) return;
-       LZ = null, null !== fZ.timer && clearTimeout(fZ.timer);
-       const {
-         longestMs: QZ,
-         frames: aZ
-       } = bZ;
-       bZ.watching = !1;
-       const sZ = performance.now(),
-         rZ = null !== (ZZ = fZ.closedMs) && void 0 !== ZZ ? ZZ : sZ,
-         NZ = `to ${Math.round(sZ-rZ)} ms after its close ${Math.round(rZ-fZ.openedMs)} ms in`,
-         gZ = 0 === aZ ? "no drawn frames counted" : `longest frame ${(0,GZ.c)(QZ)} ms of ${aZ}`;
-       eZ++, (0, pZ.i)("frame", `${fZ.text}; ${gZ} ${NZ}${eZ===yZ?" (last of these lines)":""}`)
-     }
- 
- ... (125 more removed lines; see GitHub link above)
+       return Xk ??= Ck.e(78).then((() => Ck(56242))).then((kk => {
+         let {
+           TEXTURE_NAMES: ek
+         } = kk;
+         return ek
+       }), (kk => {
+         throw Xk = null, kk
+       })), Xk
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L470` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L37) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L470)

```diff
-   42858: (ZZ, fZ, QZ) => {
+   11027: (kk, ek, Ck) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L472-L477` → after: `L39-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L39-L41) · [Before (L472-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L472-L477)

```diff
-       b: () => pZ,
-       f: () => uZ,
-       j: () => sZ,
-       k: () => yZ,
-       o: () => NZ,
-       q: () => CZ
+       e: () => ik,
+       h: () => Tk,
+       k: () => Sk
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L479-L487` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L43) · [Before (L479-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L479-L487)

```diff
-     var aZ = QZ(42863);
-     const sZ = "data-camera-fade",
-       GZ = "data-catches-game-presses",
-       pZ = "data-camera-fade-layer";
- 
-     function yZ(ZZ) {
-       return ZZ instanceof Element && ZZ.hasAttribute(GZ)
-     }
-     let rZ = null;
+     let Xk = "/";
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L494-L524` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L50) · [Before (L494-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L494-L524)

```diff
-       const ZZ = document.createElement("div"),
-         {
-           style: fZ
-         } = ZZ;
-       return fZ.position = "absolute", fZ.left = "0", fZ.right = "0", fZ.pointerEvents = "none", ZZ
-     }
- 
-     function IZ(ZZ) {
-       const fZ = gZ();
-       return fZ.style[ZZ] = "0", fZ.style.height = 100 * aZ.e + "%", fZ.style.background = "#000000", fZ.style.pointerEvents = "auto", CZ(fZ), fZ
-     }
- 
-     function CZ(ZZ) {
-       ZZ.setAttribute(GZ, "");
-       const fZ = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       ZZ.addEventListener("mousedown", vZ), ZZ.addEventListener("contextmenu", KZ);
- ... (15 more removed lines; see GitHub link above)
+       return Xk
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L526-L583` → after: `L52-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L52-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L52-L73) · [Before (L526-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L526-L583)

```diff
-     class uZ {
-       constructor(ZZ) {
-         this.getContainer = ZZ, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(ZZ, fZ) {
-         var QZ;
-         if (!this.elements && fZ <= 0) return;
-         const {
-           fade: aZ
-         } = this.getElements(), sZ = null !== (QZ = rZ) && void 0 !== QZ ? QZ : this.getContainer();
-         aZ.parentElement !== sZ && sZ.appendChild(aZ);
-         const GZ = this.markHost(fZ > 0 ? rZ : null, fZ >= 1);
-         (ZZ !== this.colour || fZ !== this.alpha || GZ) && (ZZ !== this.colour && (aZ.style.background = ZZ), aZ.style.opacity = String(fZ), aZ.style.display = fZ > 0 ? "" : "none", this.fadeKeeperHosts(fZ), this.colour = ZZ, this.alpha = fZ)
-       }
-       fadeKeeperHosts(ZZ) {
-         var fZ;
- ... (42 more removed lines; see GitHub link above)
+     let wk = !1;
+     async function ik(kk, ek) {
+       if (!wk) {
+         wk = !0;
+         try {
+           const [{
+             reloadBloxd: Xk
+           }, {
+             NotificationProvider: Sk
+           }] = await Promise.all([Promise.resolve().then((() => Ck(2501))), Promise.resolve().then((() => Ck(1874)))]);
+           if (!kk || !0 === await Sk.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               tone: "destructive",
+               cancelText: "Cancel",
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L587` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L77) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L587)

```diff
-   42924: (ZZ, fZ, QZ) => {
+   42911: (kk, ek, Ck) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L650` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L80-L81) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L650)

```diff
-       i: () => IZ,
+       f: () => Yk,
+       h: () => Kk,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L653-L658` → after: `L84-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L84-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L84-L94) · [Before (L653-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L653-L658)

```diff
-     var aZ = QZ(42924);
-     const sZ = -10 * Math.PI / 180,
-       GZ = 80 * Math.PI / 180,
-       pZ = 10 * Math.PI / 180;
-     let yZ = 0,
-       rZ = 0;
+     var Xk = Ck(156),
+       Sk = Ck(1148),
+       Tk = Ck(1236),
+       wk = Ck(34);
+     const ik = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       Gk = "playSessionGameNameWithVariation",
+       Vk = "wasMatchmakePlayer";
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L660-L662` → after: `L96-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L96-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L96-L98) · [Before (L660-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L660-L662)

```diff
-     function NZ(ZZ, fZ, QZ) {
-       const sZ = QZ * aZ.d;
-       yZ += ZZ * sZ, rZ += fZ * sZ
+     function Yk() {
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
+       (0, Tk.f)(kk, ik)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L665-L666` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L101-L102) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L665-L666)

```diff
-     function gZ(ZZ) {
-       ZZ.dragHeading = yZ, ZZ.dragPitch = rZ, yZ = 0, rZ = 0
+     function dk() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).setItem(Vk, !0)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L670-L715` → after: `L106-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L106-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L106-L130) · [Before (L670-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L670-L715)

```diff
-       yZ = 0, rZ = 0
-     }
-     class CZ {
-       constructor() {
-         this.yaw = 0, this.pitch = 0, this.framePitch = 0
-       }
-       update(ZZ) {
-         var fZ, QZ;
-         const sZ = null !== (fZ = ZZ.dragHeading) && void 0 !== fZ ? fZ : 0,
-           GZ = null !== (QZ = ZZ.dragPitch) && void 0 !== QZ ? QZ : 0;
-         if (this.framePitch = 0, !Number.isFinite(sZ) || !Number.isFinite(GZ) || 0 === sZ && 0 === GZ) return;
-         this.yaw = (0, aZ.x)(0, this.yaw + sZ);
-         const pZ = Math.max(-Math.PI, Math.min(Math.PI, this.pitch + GZ));
-         this.framePitch = pZ - this.pitch, this.pitch = pZ
-       }
-       get turned() {
- ... (30 more removed lines; see GitHub link above)
+       let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
+       return (0, Tk.c)(kk, ik)
+     }
+ 
+     function Kk(kk) {
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.g;
+       const Ck = (0, Tk.c)(ek, ik),
+         Yk = function(kk) {
+           const ek = kk.getItem(Gk);
+           return "string" !== typeof ek ? null : ek
+         }(ek),
+         dk = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).getItem(Vk)
+         }(ek);
+       let uk;
+       return uk = null !== Ck && null !== Yk && (0, Tk.e)(ek, ik) && function(kk, ek, Ck) {
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L718` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L133) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L718)

```diff
-   43224: (ZZ, fZ, QZ) => {
+   44899: (kk, ek, Ck) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L721` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L136) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L721)

```diff
-       f: () => sZ,
+       g: () => ik,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L725-L726` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L140) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L725-L726)

```diff
-       s: () => IZ,
-       u: () => rZ
+       r: () => dk
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L728-L746` → after: `L142-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L142-L144) · [Before (L728-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L728-L746)

```diff
-     const aZ = [0, 0, 1, 1],
-       sZ = [.42, 0, 1, 1],
-       GZ = [0, 0, .58, 1],
-       pZ = [.42, 0, .58, 1];
- 
-     function yZ(ZZ) {
-       return Math.min(1, Math.max(0, ZZ))
-     }
- 
-     function rZ(ZZ, fZ, QZ) {
-       const aZ = 1 - QZ,
-         sZ = QZ * QZ;
-       return 3 * (aZ * aZ) * QZ * ZZ + 3 * aZ * sZ * fZ + sZ * QZ
-     }
- 
-     function NZ(ZZ, fZ, QZ) {
- ... (3 more removed lines; see GitHub link above)
+     var Xk = Ck(6506);
+     let Sk = null,
+       Tk = null;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L749-L766` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L147-L148) · [Before (L749-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L749-L766)

```diff
-       const QZ = yZ(ZZ);
-       if (0 === QZ || 1 === QZ) return QZ;
-       const aZ = yZ(fZ[0]),
-         sZ = fZ[1],
-         GZ = yZ(fZ[2]),
-         pZ = fZ[3];
-       if (aZ === sZ && GZ === pZ) return QZ;
-       let gZ = QZ,
-         IZ = !1;
-       for (let CZ = 0; CZ < 8; CZ++) {
-         const ZZ = rZ(aZ, GZ, gZ) - QZ;
-         if (Math.abs(ZZ) < 1e-6) {
-           IZ = !0;
-           break
-         }
-         const fZ = NZ(aZ, GZ, gZ);
- ... (2 more removed lines; see GitHub link above)
+       return Sk = kk, Tk = null, Gk(ek), () => {
+         Sk === kk && (Sk = null, Tk = null)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L820-L842` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L153-L154) · [Before (L820-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L820-L842)

```diff
-       return aZ
-     }
-   },
-   43005: (ZZ, fZ, QZ) => {
-     function aZ(ZZ, fZ) {
-       return ZZ.size === fZ.size && [...ZZ].every((ZZ => fZ.has(ZZ)))
-     }
-     QZ.d(fZ, {
-       c: () => aZ
-     })
-   },
-   42928: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => GZ,
-       c: () => yZ,
-       d: () => pZ
- ... (7 more removed lines; see GitHub link above)
+       return null === Tk ? null : {
+         ...Tk
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L846-L855` → after: `L158-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L158-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L158-L162) · [Before (L846-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L846-L855)

```diff
-     function pZ() {
-       return null !== sZ
-     }
- 
-     function yZ(ZZ, fZ, QZ, GZ) {
-       const pZ = function(ZZ, fZ) {
-         return "randomCannon" === ZZ || "randomFirecracker" === ZZ ? "explosion" : ZZ.startsWith("gun") ? /_shot_|^headshot/.test(fZ) ? "combat" : null : ZZ.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(fZ) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
-       }(ZZ, fZ);
-       if (null === pZ || !sZ) return;
-       QZ * QZ + GZ * GZ >= aZ && sZ(pZ, Math.PI / 2 - Math.atan2(GZ, QZ))
+     function Gk(kk) {
+       var ek;
+       null !== (ek = Sk) && void 0 !== ek && ek(kk) && (Tk = {
+         ...kk
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L857-L867` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L164) · [Before (L857-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L857-L867)

```diff
-   },
-   13539: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ,
-       g: () => pZ,
-       h: () => yZ,
-       l: () => rZ
-     });
-     var aZ = QZ(23);
-     const sZ = "touchSprintChanged";
-     let GZ = !0;
+     const Vk = 1;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L870` → after: `L167-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L167-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L167-L174) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L870)

```diff
-       return GZ
+       return function(kk, ek) {
+         return null === kk ? ek : null === ek ? kk : Math.min(kk, ek)
+       }("undefined" === typeof location ? null : function(kk) {
+         const ek = new URLSearchParams(kk).get("renderDistanceMax");
+         if (null === ek || !/^\d{1,2}$/.test(ek)) return null;
+         const Ck = Number(ek);
+         return Ck >= 1 && Ck <= 64 ? Ck : null
+       }(location.search), (0, Xk.h)() ? Vk : null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L873-L874` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L177-L181) · [Before (L873-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L873-L874)

```diff
-     function yZ(ZZ) {
-       ZZ !== GZ && (GZ = ZZ, aZ.l.jI(sZ, ZZ))
+     function dk(kk, ek) {
+       return null === ek ? kk : {
+         horizontal: Math.min(kk.horizontal, ek),
+         vertical: kk.vertical
+       }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L878` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L185-L188) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L878)

```diff
-       return null !== ZZ && null !== fZ && ZZ > fZ
+       return null === ek ? kk : dk(null !== kk && void 0 !== kk ? kk : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, ek)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L881` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L191) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L881)

```diff
-   8389: (ZZ, fZ, QZ) => {
+   8620: (kk, ek, Ck) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L883-L885` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L193-L195) · [Before (L883-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L883-L885)

```diff
-       b: () => rZ,
-       d: () => GZ,
-       h: () => yZ
+       e: () => Gk,
+       f: () => Tk,
+       g: () => ik
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L887-L888` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L197-L198) · [Before (L887-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L887-L888)

```diff
-     var aZ = QZ(4543),
-       sZ = QZ(8393);
+     var Xk = Ck(4728),
+       Sk = Ck(8623);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L895` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L205) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L895)

```diff
-       return "mid-fire" === fZ && 0 !== (QZ & aZ.e.AltLeftClick)
+       return "mid-fire" === ek && 0 !== (Ck & Xk.b.AltLeftClick)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L906` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L216) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L906)

```diff
-       const fZ = sZ.d[255 & ZZ];
+       const ek = Sk.e[255 & kk];
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L911` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L221) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L911)

```diff
-           down: 0 !== (QZ & aZ.e.Down),
+           down: 0 !== (Ck & Xk.b.Down),
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L918` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L228) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L918)

```diff
-   42878: (ZZ, fZ, QZ) => {
+   44922: (kk, ek, Ck) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L920-L924` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L230-L231) · [Before (L920-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L920-L924)

```diff
-       e: () => KZ,
-       i: () => CZ,
-       j: () => uZ,
-       n: () => nZ,
-       p: () => IZ
+       d: () => Sk,
+       h: () => Tk
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L926-L933` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L233) · [Before (L926-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L926-L933)

```diff
-     var aZ = QZ(20),
-       sZ = QZ(4543),
-       GZ = QZ(4548),
-       pZ = QZ(4556),
-       yZ = QZ(4719),
-       rZ = QZ(23);
-     let NZ = !1;
-     const gZ = [0, 0];
+     let Xk = null;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L936-L942` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L236-L239) · [Before (L936-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L936-L942)

```diff
-       if (NZ = 0 !== ZZ || 0 !== fZ, (0, pZ.e)() && NZ) return !1;
-       const QZ = (0, GZ.s)(sZ.l.Joystick, 0, ZZ, fZ, 0);
-       return QZ && (gZ[0] = ZZ, gZ[1] = fZ), QZ
-     }
- 
-     function CZ() {
-       return NZ
+       Xk = {
+         conn: kk,
+         reason: ek
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L955` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L243-L245) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L955)

```diff
-       return ZZ.classList.contains("TouchKeyHit") && qZ() ? null : ZZ.firstElementChild
+       var ek;
+       const Ck = (null === (ek = Xk) || void 0 === ek ? void 0 : ek.conn) === kk ? Xk.reason : null;
+       return Xk = null, Ck
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L958-L965` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L260-L261) · [Before (L958-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L958-L965)

```diff
-     function uZ(ZZ) {
-       return ZZ.classList.contains("TouchKeyHit") && !ZZ.classList.contains("CanvasZone") ? {
-         whole: !qZ(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: zZ(vZ(ZZ))
-       }
+     function ik() {
+       return Sk
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L969` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L265) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L969)

```diff
-       return document.documentElement.classList.contains(yZ.n)
+       return Tk
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L973-L981` → after: `L269-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L269-L270) · [Before (L973-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L973-L981)

```diff
-       return !(ZZ instanceof HTMLElement) || ZZ.offsetWidth <= 0 || ZZ.offsetHeight <= 0 ? null : {
-         width: ZZ.offsetWidth,
-         height: ZZ.offsetHeight
-       }
-     }
- 
-     function hZ(ZZ, fZ) {
-       const QZ = ZZ => Math.min(65535, Math.round(4 * ZZ));
-       return (QZ(ZZ) | QZ(fZ) << 16) >>> 0
+       Sk = kk, Tk++, (0, Xk.c)();
+       for (const ek of wk) ek()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L985-L989` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L274) · [Before (L985-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L985-L989)

```diff
-       return {
-         x: ZZ.left + ZZ.width / 2,
-         y: ZZ.top + ZZ.height / 2,
-         radius: Math.min(ZZ.width, ZZ.height) / 2
-       }
+       wk.add(kk)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1057` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L277) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L1057)

```diff
-   39803: (ZZ, fZ, QZ) => {
+   45047: (kk, ek, Ck) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1059-L1062` → after: `L279-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L279-L280) · [Before (L1059-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L1059-L1062)

```diff
-       e: () => IZ,
-       g: () => pZ,
-       h: () => NZ,
-       l: () => rZ
+       b: () => Tk,
+       d: () => Sk
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1064-L1197` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L282-L284) · [Before (L1064-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L1064-L1197)

```diff
-     var aZ = QZ(167);
-     const sZ = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       GZ = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (118 more removed lines; see GitHub link above)
+     let Xk = {
+       fire: () => {},
+       close: () => {}
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1201-L1236` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L288) · [Before (L1201-L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L1201-L1236)

```diff
-       return sZ.includes(ZZ)
-     }
- 
-     function NZ(ZZ) {
-       var fZ;
-       return !0 === (null === ZZ || void 0 === ZZ || null === (fZ = ZZ.customAttributes) || void 0 === fZ ? void 0 : fZ.cannotEnchant)
-     }
- 
-     function gZ(ZZ) {
-       const fZ = Math.sin(ZZ / 80),
-         QZ = ZZ => {
-           if (ZZ <= 0) return 0;
-           if (ZZ > 1) return 1;
-           let fZ = 0;
-           const QZ = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let aZ = 0; aZ < QZ.length; aZ++) {
- ... (20 more removed lines; see GitHub link above)
+       Xk = kk
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1239-L1247` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/126.js#L291-L292) · [Before (L1239-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/126.js#L1239-L1247)

```diff
-     function IZ(ZZ, fZ) {
-       const {
-         min: QZ,
-         max: sZ
-       } = yZ[ZZ][fZ], GZ = aZ.d.sampleUniformIntDistribution(QZ, sZ, "includeMax");
-       return {
-         ...gZ(GZ),
-         level: GZ
-       }
+     function Tk() {
+       return Xk
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (vulf6.a745cd61 → gzjsf9.ce86c1f8)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (126 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L4)

```diff
-   10207: (ZZ, fZ, QZ) => {
+   40164: (kk, ek, Ck) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L6)

```diff
-       d: () => CZ
+       d: () => Vk,
+       h: () => Gk,
+       i: () => ik
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L8-L16` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L10-L14) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L8-L16)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(1509),
-       GZ = QZ(1923),
-       pZ = QZ(1791),
-       yZ = QZ(1909),
-       rZ = QZ(8533),
-       NZ = QZ(1422),
-       gZ = QZ(7784),
-       IZ = QZ(1395);
+     var Xk = Ck(145);
+     const Sk = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let Tk = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       wk = Sk;
+     new Map, new Map, new Map;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L19-L118` → after: `L17-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L17-L18) · [Before (L19-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L19-L118)

```diff
-       let {
-         close: fZ,
-         mode: QZ
-       } = ZZ;
-       const {
-         t: CZ,
-         selectedLanguage: KZ
-       } = (0, sZ.J)(), {
-         userContext: vZ
-       } = (0, NZ.d)(), [uZ, qZ] = (0, aZ.useState)(null), [zZ, hZ] = (0, aZ.useState)(0), [oZ, nZ] = (0, aZ.useState)(null), [JZ, cZ] = (0, aZ.useState)(!1), [bZ, AZ] = (0, aZ.useState)(null), WZ = "ok" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) ? uZ.agreement.versi … [truncated]
-         nZ(WZ)
-       }), [WZ]), MZ = () => {
-         hZ((ZZ => ZZ + 1))
-       }, XZ = "refused" === (null === bZ || void 0 === bZ ? void 0 : bZ.kind) ? "ok" === (null === uZ || void 0 === uZ ? void 0 : uZ.outcome) && (uZ.agreement.version === bZ.version ? "creatorMonetise:acceptFailed" : "creatorMonetise:agreementReplaced") : bZ && "creatorMonetise:a … [truncated]
-       (0, aZ.useEffect)((() => {
-         let ZZ = !0;
- ... (84 more removed lines; see GitHub link above)
+       var ek;
+       return null !== (ek = (0, Xk.e)(Tk, kk)) && void 0 !== ek ? ek : null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L130-L135` → after: `L21-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L21-L33) · [Before (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L130-L135)

```diff
-     function pZ(ZZ, fZ, QZ) {
-       return "deletionPending" === QZ.reason ? ZZ("creatorMonetise:heldDeletionPending") : null === QZ.until ? ZZ("creatorMonetise:heldBanned") : ZZ("creatorMonetise:heldBannedUntil", {
-         date: (0, aZ.i)(fZ, "creatorMonetise:heldBannedUntil", QZ.until, {
-           dateStyle: "medium"
-         })
-       })
+     function Gk(kk) {
+       var ek;
+       return null !== (ek = (0, Xk.e)(wk, kk)) && void 0 !== ek ? ek : null
+     }
+ 
+     function Vk(kk, ek) {
+       const Ck = kk[ek];
+       return void 0 === Ck || null === ("pet" === ek ? ik(Ck) : Gk(Ck)) ? null : Ck
+     }
+   },
+   43080: (kk, ek, Ck) => {
+     function Xk(kk, ek, Ck, Xk) {
+       return !(Ck && !kk.aimable) && (!ek || kk.gun && "head" !== Xk)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L139-L154` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L37) · [Before (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L139-L154)

```diff
-       let {
-         status: fZ
-       } = ZZ;
-       const {
-         t: QZ,
-         selectedLanguage: yZ
-       } = (0, aZ.J)();
-       return null === fZ.revokedAt && null !== fZ.hold ? (0, GZ.jsx)("div", {
-         className: "StudioPageMessage",
-         children: pZ(QZ, yZ.code, fZ.hold)
-       }) : (null === fZ.revokedAt && console.warn("Monetise tab off with neither a revoke nor a hold", fZ.dbId), (0, GZ.jsx)("div", {
-         className: "StudioPageMessage",
-         children: (0, GZ.jsx)(sZ.b, {
-           translationKey: "creatorMonetise:revokedLine"
-         })
-       }))
+       return Math.max(.1 * kk, 1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L157` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L49) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L157)

```diff
-   10429: (ZZ, fZ, QZ) => {
+   43088: (kk, ek, Ck) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L159` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L51-L52) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L159)

```diff
-       c: () => rZ
+       c: () => ik,
+       g: () => wk
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L161-L196` → after: `L54-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L54-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L54-L91) · [Before (L161-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L161-L196)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(10249),
-       GZ = QZ(1829),
-       pZ = QZ(2835),
-       yZ = QZ(1395);
-     const rZ = (0, aZ.memo)((function(ZZ) {
-       var fZ;
-       let {
-         name: QZ,
-         assets: rZ
-       } = ZZ;
-       const NZ = (0, sZ.m)(QZ),
-         gZ = NZ ? null : null !== (fZ = null === rZ || void 0 === rZ ? void 0 : rZ.getItemIconUrl(QZ)) && void 0 !== fZ ? fZ : null,
-         IZ = (0, sZ.i)(QZ),
-         [CZ, KZ] = (0, aZ.useState)(null),
-         vZ = null !== gZ && gZ !== CZ ? gZ : null,
- ... (20 more removed lines; see GitHub link above)
+     let Xk = null;
+     const Sk = {
+         crosshairAccuracy: [],
+         turnDamageIndicators: [],
+         turnSoundCues: []
+       },
+       Tk = {
+         crosshairAccuracy: kk => {
+           const ek = Sk.crosshairAccuracy.at(-1);
+           ek ? ek.hook(kk) : Xk = kk
+         },
+         turnDamageIndicators: kk => {
+           var ek;
+           null === (ek = Sk.turnDamageIndicators.at(-1)) || void 0 === ek || ek.hook(kk)
+         },
+         turnSoundCues: kk => {
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L198` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L93) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L198)

```diff
-   10415: (ZZ, fZ, QZ) => {
+   40073: (kk, ek, Ck) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L200-L201` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L95-L99) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L200-L201)

```diff
-       b: () => GZ,
-       e: () => pZ
+       e: () => Tk,
+       f: () => wk,
+       g: () => Gk,
+       i: () => Vk,
+       k: () => ik
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L203-L204` → after: `L101-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L101-L104) · [Before (L203-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L203-L204)

```diff
-     var aZ = QZ(4513),
-       sZ = QZ(1395);
+     var Xk = Ck(116),
+       Sk = Ck(2504);
+     const Tk = ".bloxdreplay",
+       wk = "application/octet-stream";
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L206-L210` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L106-L111) · [Before (L206-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L206-L210)

```diff
-     function GZ(ZZ) {
-       let {
-         kind: fZ
-       } = ZZ;
-       return "product" === fZ ? (0, sZ.jsx)(aZ.g, {}) : (0, sZ.jsx)(aZ.e, {})
+     function ik() {
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${Tk}`
+     }
+ 
+     function Gk() {
+       return !(0, Xk.isMobileApp)()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L214-L223` → after: `L115-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L115-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L115-L118) · [Before (L214-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L214-L223)

```diff
-       let {
-         kind: fZ,
-         price: QZ
-       } = ZZ;
-       return (0, sZ.jsxs)("span", {
-         className: "CreatorProductPrice",
-         children: [(0, sZ.jsx)(GZ, {
-           kind: fZ
-         }), QZ.toLocaleString()]
-       })
+       let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ik();
+       return (0, Sk.c)(new Blob([kk], {
+         type: wk
+       }), ek), ek
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L226` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L121) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L226)

```diff
-   10411: (ZZ, fZ, QZ) => {
+   40043: (kk, ek, Ck) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L228` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L123-L124) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L228)

```diff
-       c: () => xZ
+       e: () => Tk,
+       g: () => Sk
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L230-L249` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L126) · [Before (L230-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L230-L249)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(74),
-       pZ = QZ(10230),
-       yZ = QZ(1509),
-       rZ = QZ(1829),
-       NZ = QZ(1581),
-       gZ = QZ(1909),
-       IZ = QZ(1422),
-       CZ = QZ(167),
-       KZ = QZ(1937),
-       vZ = QZ(1923),
-       uZ = QZ(1791),
-       qZ = QZ(5969),
-       zZ = QZ(8533),
-       hZ = QZ(10009),
- ... (4 more removed lines; see GitHub link above)
+     var Xk = Ck(21);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L252-L255` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L129) · [Before (L252-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L252-L255)

```diff
-       const QZ = Math.floor((Date.now() - fZ) / CZ.e);
-       return QZ < 1 ? ZZ("creatorMonetise:memberJoinedToday") : ZZ(1 === QZ ? "creatorMonetise:memberForDays_one" : "creatorMonetise:memberForDays_other", {
-         count: QZ
-       })
+       return kk && !ek
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L294-L340` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L132-L133) · [Before (L294-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L294-L340)

```diff
-     function WZ(ZZ) {
-       let {
-         close: fZ,
-         membershipName: QZ,
-         isOwn: aZ,
-         firstLoad: sZ,
-         load: pZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, yZ.J)(), [NZ, IZ] = (0, GZ.useState)(0), CZ = (0, hZ.h)((() => 0 === NZ ? sZ : pZ()), [NZ], !0, "Failed to load a membership's members"), KZ = "loaded" === CZ.status && CZ.data.length > 0 ? CZ.data : null;
-       return (0, cZ.jsxs)(uZ.f, {
-         close: fZ,
-         className: "CreatorMembersPopup",
-         title: "creatorMonetise:membersTitle",
-         textOpts: {
- ... (31 more removed lines; see GitHub link above)
+     function Tk() {
+       return Sk(Xk.b.get("isTouchScreen"), Xk.b.get("clientEscMenuOptions").touchActionButtons)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L343` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L148) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L343)

```diff
-     function SZ(ZZ) {
+     function Tk() {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L345-L424` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L150-L151) · [Before (L345-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L345-L424)

```diff
-       let {
-         product: aZ,
-         label: sZ,
-         isOwn: pZ
-       } = ZZ;
-       const {
-         userContext: yZ
-       } = (0, IZ.d)(), [rZ, NZ] = (0, GZ.useState)(null), {
-         schematicId: gZ,
-         sku: CZ
-       } = aZ, vZ = (0, GZ.useCallback)((() => (0, nZ.g)(yZ, gZ, CZ)), [yZ, gZ, CZ]), uZ = (0, GZ.useCallback)((() => {
-         NZ(null)
-       }), []);
-       return (0, cZ.jsxs)(cZ.Fragment, {
-         children: [(0, cZ.jsx)("button", {
-           type: "button",
- ... (64 more removed lines; see GitHub link above)
+       return null !== (kk = null === (ek = Sk.c.get("_spectatorHud")) || void 0 === ek ? void 0 : ek.watchingId) && void 0 !== kk ? kk : null
+     }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L426` → after: `L153-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L153-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L153-L157) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L426)

```diff
-     function EZ(ZZ) {
+     function wk() {
+       return null !== Tk()
+     }
+ 
+     function ik() {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L428-L507` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L159) · [Before (L428-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L428-L507)

```diff
-       let {
-         schematicId: QZ,
-         sku: aZ,
-         name: sZ,
-         isOwn: NZ,
-         close: CZ
-       } = ZZ;
-       const {
-         t: KZ
-       } = (0, yZ.J)(), {
-         userContext: qZ,
-         isUserContextUpdating: zZ
-       } = (0, IZ.d)(), [oZ, JZ] = (0, GZ.useState)(0), [bZ, AZ] = (0, hZ.k)((async () => await (0, nZ.k)(qZ, QZ, aZ, null)), [qZ, QZ, aZ, oZ], !zZ, "Failed to load a creator product's sales"), [WZ, SZ] = (0, GZ.useState)(!1), [LZ, eZ] = (0, GZ.useState)(!1), MZ = "loaded" === bZ. … [truncated]
-       return (0, cZ.jsx)(uZ.f, {
-         close: CZ,
-         className: "CreatorSkuSalesPopup",
- ... (64 more removed lines; see GitHub link above)
+       return null !== (null !== (kk = Sk.c.get("_spectatorHud")) && void 0 !== kk ? kk : null)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L511-L543` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L163-L165) · [Before (L511-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L511-L543)

```diff
-       let {
-         schematicId: fZ,
-         sku: QZ,
-         name: aZ,
-         count: sZ,
-         isOwn: pZ
-       } = ZZ;
-       const {
-         t: rZ
-       } = (0, yZ.J)(), [NZ, gZ] = (0, GZ.useState)(!1);
-       return (0, cZ.jsxs)(cZ.Fragment, {
-         children: [null !== sZ && (0, cZ.jsx)("button", {
-           type: "button",
-           className: "CreatorProductRowCount StudioMonetiseLink",
-           ...(0, KZ.getAnalyticsClickAttributes)({
-             id: "studio_monetise.product_sales"
- ... (17 more removed lines; see GitHub link above)
+       return function() {
+         wk() || kk(...arguments)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L550-L575` → after: `L169-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7...build/preprod.bloxd.io/gzjsf9.ce86c1f8#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/gzjsf9.ce86c1f8/bundles/preprod.bloxd.io/chunks/js/127.js#L169-L173) · [Before (L550-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/264c4512ff8d9a0092ec1e2ce750b1851e73cbc7/bundles/preprod.bloxd.io/chunks/js/127.js#L550-L575)

```diff
-       let {
-         product: fZ,
-         write: QZ
-       } = ZZ;
-       const {
-         t: aZ
-       } = (0, yZ.J)(), {
-         userContext: sZ
-       } = (0, IZ.d)(), {
-         busy: GZ,
-         asking: pZ,
-         act: NZ,
-         ask: CZ
-       } = QZ;
-       return (0, cZ.jsxs)(gZ.P, {
-         disabled: GZ || pZ,
- ... (10 more removed lines; see GitHub link above)
+       const ek = Gk(kk),
+         Ck = [(0, Xk.l)("yourAttackHit", ek), (0, Xk.l)("damagedByOtherPlayer", ek), (0, Xk.l)("localGunHitmarker", kk)];
+       return () => {
+         for (const kk of Ck) kk()
+       }
```
